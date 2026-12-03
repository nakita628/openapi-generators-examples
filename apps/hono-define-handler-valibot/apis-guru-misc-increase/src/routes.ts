import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountSchema = v.pipe(
  v.object({
    balances: v.pipe(
      v.object({
        available_balance: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The Account's available balance, representing the current balance less any open Pending Transactions on the Account.",
          ),
        ),
        current_balance: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The Account's current balance, representing the sum of all posted Transactions on the Account.",
          ),
        ),
      }),
      v.description(
        "The Account's balances in the minor unit of its currency. For dollars, for example, these values will represent cents.",
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account was created.',
      ),
    ),
    currency: v.pipe(
      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
      v.description(
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Account currency.',
      ),
    ),
    entity_id: v.pipe(
      v.nullable(v.string()),
      v.description('The identifier for the Entity the Account belongs to.'),
    ),
    id: v.pipe(v.string(), v.description('The Account identifier.')),
    informational_entity_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The identifier of an Entity that, while not owning the Account, is associated with its activity.',
      ),
    ),
    interest_accrued: v.pipe(
      v.string(),
      v.description(
        'The interest accrued but not yet paid, expressed as a string containing a floating-point value.',
      ),
    ),
    interest_accrued_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'The latest [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which interest was accrued.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The name you choose for the Account.')),
    status: v.pipe(v.picklist(['open', 'closed']), v.description('The status of the Account.')),
    type: v.pipe(
      v.literal('account'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `account`.",
      ),
    ),
  }),
  v.description(
    'Accounts are your bank accounts with Increase. They store money, receive transfers, and send payments. They earn interest and have depository insurance.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(AccountSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Account objects'),
  v.metadata({
    examples: [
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
  }),
)

export type AccountList = v.InferOutput<typeof AccountListSchema>

export const AccountNumberSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier for the account this Account Number belongs to.'),
    ),
    account_number: v.pipe(v.string(), v.description('The account number.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Number was created.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The Account Number identifier.')),
    name: v.pipe(v.string(), v.description('The name you choose for the Account Number.')),
    routing_number: v.pipe(
      v.string(),
      v.description("The American Bankers' Association (ABA) Routing Transit Number (RTN)."),
    ),
    status: v.pipe(
      v.picklist(['active', 'disabled', 'canceled']),
      v.description('This indicates if payments can be made to the Account Number.'),
    ),
    type: v.pipe(
      v.literal('account_number'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `account_number`.",
      ),
    ),
  }),
  v.description(
    'Each account can have multiple account and routing numbers. We recommend that you use a set per vendor. This is similar to how you use different passwords for different websites. Account numbers can also be used to seamlessly reconcile inbound payments. Generating a unique account number per vendor ensures you always know the originator of an incoming payment.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type AccountNumber = v.InferOutput<typeof AccountNumberSchema>

export const AccountNumberListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(AccountNumberSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Account Number objects'),
  v.metadata({
    examples: [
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
  }),
)

export type AccountNumberList = v.InferOutput<typeof AccountNumberListSchema>

export const AccountStatementSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier for the Account this Account Statement belongs to.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Statement was created.',
      ),
    ),
    ending_balance: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The Account's balance at the start of its statement period."),
    ),
    file_id: v.pipe(
      v.string(),
      v.description('The identifier of the File containing a PDF of the statement.'),
    ),
    id: v.pipe(v.string(), v.description('The Account Statement identifier.')),
    starting_balance: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The Account's balance at the start of its statement period."),
    ),
    statement_period_end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the end of the period the Account Statement covers.',
      ),
    ),
    statement_period_start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the start of the period the Account Statement covers.',
      ),
    ),
    type: v.pipe(
      v.literal('account_statement'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `account_statement`.",
      ),
    ),
  }),
  v.description(
    "Account Statements are generated monthly for every active Account. You can access the statement's data via the API or retrieve a PDF with its details via its associated File.",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type AccountStatement = v.InferOutput<typeof AccountStatementSchema>

export const AccountStatementListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(AccountStatementSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Account Statement objects'),
  v.metadata({
    examples: [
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
  }),
)

export type AccountStatementList = v.InferOutput<typeof AccountStatementListSchema>

export const AccountTransferSchema = v.pipe(
  v.object({
    account_id: v.pipe(v.string(), v.description('The Account to which the transfer belongs.')),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The transfer amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
      ),
    ),
    approval: v.pipe(
      v.nullable(
        v.object({
          approved_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
            ),
          ),
        }),
      ),
      v.description(
        'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
      ),
      v.metadata({ examples: [{ approved_at: '2020-01-31T23:59:59Z' }] }),
    ),
    cancellation: v.pipe(
      v.nullable(
        v.object({
          canceled_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
            ),
          ),
        }),
      ),
      v.description(
        'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
      ),
      v.metadata({ examples: [{ canceled_at: '2020-01-31T23:59:59Z' }] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      ),
    ),
    currency: v.pipe(
      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
      v.description(
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description that will show on the transactions.'),
    ),
    destination_account_id: v.pipe(
      v.string(),
      v.description("The destination account's identifier."),
    ),
    destination_transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID for the transaction receiving the transfer.'),
    ),
    id: v.pipe(v.string(), v.description("The account transfer's identifier.")),
    network: v.pipe(v.literal('account'), v.description("The transfer's network.")),
    status: v.pipe(
      v.picklist([
        'pending_submission',
        'pending_approval',
        'canceled',
        'requires_attention',
        'flagged_by_operator',
        'complete',
      ]),
      v.description('The lifecycle status of the transfer.'),
    ),
    template_id: v.pipe(
      v.nullable(v.string()),
      v.description("If the transfer was created from a template, this will be the template's ID."),
    ),
    transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID for the transaction funding the transfer.'),
    ),
    type: v.pipe(
      v.literal('account_transfer'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `account_transfer`.",
      ),
    ),
  }),
  v.description('Account transfers move funds between your own accounts at Increase.'),
  v.metadata({
    examples: [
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
  }),
)

export type AccountTransfer = v.InferOutput<typeof AccountTransferSchema>

export const AccountTransferListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(AccountTransferSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Account Transfer objects'),
  v.metadata({
    examples: [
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
  }),
)

export type AccountTransferList = v.InferOutput<typeof AccountTransferListSchema>

export const AchPrenotificationSchema = v.pipe(
  v.object({
    account_number: v.pipe(v.string(), v.description('The destination account number.')),
    addendum: v.pipe(
      v.nullable(v.string()),
      v.description('Additional information for the recipient.'),
    ),
    company_descriptive_date: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the date of the notification.'),
    ),
    company_discretionary_data: v.pipe(
      v.nullable(v.string()),
      v.description('Optional data associated with the notification.'),
    ),
    company_entry_description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the notification.'),
    ),
    company_name: v.pipe(
      v.nullable(v.string()),
      v.description('The name by which you know the company.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the prenotification was created.',
      ),
    ),
    credit_debit_indicator: v.pipe(
      v.nullable(v.picklist(['credit', 'debit'])),
      v.description('If the notification is for a future credit or debit.'),
    ),
    effective_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
    id: v.pipe(v.string(), v.description("The ACH Prenotification's identifier.")),
    prenotification_return: v.pipe(
      v.nullable(
        v.object({
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Prenotification was returned.',
            ),
          ),
          return_reason_code: v.pipe(
            v.string(),
            v.description('Why the Prenotification was returned.'),
          ),
        }),
      ),
      v.description(
        'If your prenotification is returned, this will contain details of the return.',
      ),
      v.metadata({
        examples: [
          {
            created_at: '2020-01-31T23:59:59Z',
            return_reason_code: 'corporate_customer_advised_not_authorized',
          },
        ],
      }),
    ),
    routing_number: v.pipe(
      v.string(),
      v.description("The American Bankers' Association (ABA) Routing Transit Number (RTN)."),
    ),
    status: v.pipe(
      v.picklist(['pending_submitting', 'requires_attention', 'returned', 'submitted']),
      v.description('The lifecycle status of the ACH Prenotification.'),
    ),
    type: v.pipe(
      v.literal('ach_prenotification'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `ach_prenotification`.",
      ),
    ),
  }),
  v.description(
    'ACH Prenotifications are one way you can verify account and routing numbers by Automated Clearing House (ACH).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type AchPrenotification = v.InferOutput<typeof AchPrenotificationSchema>

export const AchPrenotificationListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(AchPrenotificationSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of ACH Prenotification objects'),
  v.metadata({
    examples: [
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
  }),
)

export type AchPrenotificationList = v.InferOutput<typeof AchPrenotificationListSchema>

export const AchTransferSchema = v.pipe(
  v.object({
    account_id: v.pipe(v.string(), v.description('The Account to which the transfer belongs.')),
    account_number: v.pipe(v.string(), v.description('The destination account number.')),
    addendum: v.pipe(
      v.nullable(v.string()),
      v.description('Additional information that will be sent to the recipient.'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The transfer amount in USD cents. A positive amount indicates a credit transfer pushing funds to the receiving account. A negative amount indicates a debit transfer pulling funds from the receiving account.',
      ),
    ),
    approval: v.pipe(
      v.nullable(
        v.object({
          approved_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
            ),
          ),
        }),
      ),
      v.description(
        'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
      ),
      v.metadata({ examples: [{ approved_at: '2020-01-31T23:59:59Z' }] }),
    ),
    cancellation: v.pipe(
      v.nullable(
        v.object({
          canceled_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
            ),
          ),
        }),
      ),
      v.description(
        'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
      ),
      v.metadata({ examples: [{ canceled_at: '2020-01-31T23:59:59Z' }] }),
    ),
    company_descriptive_date: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the date of the transfer.'),
    ),
    company_discretionary_data: v.pipe(
      v.nullable(v.string()),
      v.description('The data you chose to associate with the transfer.'),
    ),
    company_entry_description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the transfer you set to be shown to the recipient.'),
    ),
    company_name: v.pipe(
      v.nullable(v.string()),
      v.description('The name by which the recipient knows you.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      ),
    ),
    currency: v.pipe(
      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
      v.description(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For ACH transfers this is always equal to `usd`.",
      ),
    ),
    external_account_id: v.pipe(
      v.nullable(v.string()),
      v.description('The identifier of the External Account the transfer was made to, if any.'),
    ),
    funding: v.pipe(
      v.picklist(['checking', 'savings']),
      v.description('The type of the account to which the transfer will be sent.'),
    ),
    id: v.pipe(v.string(), v.description("The ACH transfer's identifier.")),
    individual_id: v.pipe(
      v.nullable(v.string()),
      v.description('Your identifer for the transfer recipient.'),
    ),
    individual_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
      ),
    ),
    network: v.pipe(v.literal('ach'), v.description("The transfer's network.")),
    notification_of_change: v.pipe(
      v.nullable(
        v.object({
          change_code: v.pipe(v.string(), v.description('The type of change that occurred.')),
          corrected_data: v.pipe(v.string(), v.description('The corrected data.')),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the notification occurred.',
            ),
          ),
        }),
      ),
      v.description(
        'If the receiving bank accepts the transfer but notifies that future transfers should use different details, this will contain those details.',
      ),
      v.metadata({
        examples: [
          {
            change_code: 'incorrect_transaction_code',
            corrected_data: '32',
            created_at: '2020-01-31T23:59:59Z',
          },
        ],
      }),
    ),
    return: v.pipe(
      v.nullable(
        v.object({
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
            ),
          ),
          return_reason_code: v.pipe(
            v.picklist([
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
            ]),
            v.description('Why the ACH Transfer was returned.'),
          ),
          transaction_id: v.pipe(
            v.string(),
            v.description('The identifier of the Tranasaction associated with this return.'),
          ),
          transfer_id: v.pipe(
            v.string(),
            v.description('The identifier of the ACH Transfer associated with this return.'),
          ),
        }),
      ),
      v.description('If your transfer is returned, this will contain details of the return.'),
      v.metadata({
        examples: [
          {
            created_at: '2020-01-31T23:59:59Z',
            return_reason_code: 'insufficient_fund',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
          },
        ],
      }),
    ),
    routing_number: v.pipe(
      v.string(),
      v.description("The American Bankers' Association (ABA) Routing Transit Number (RTN)."),
    ),
    standard_entry_class_code: v.pipe(
      v.picklist([
        'corporate_credit_or_debit',
        'prearranged_payments_and_deposit',
        'internet_initiated',
      ]),
      v.description('The Standard Entry Class (SEC) code to use for the transfer.'),
    ),
    statement_descriptor: v.pipe(
      v.string(),
      v.description("The descriptor that will show on the recipient's bank statement."),
    ),
    status: v.pipe(
      v.picklist([
        'pending_approval',
        'canceled',
        'pending_submission',
        'submitted',
        'returned',
        'requires_attention',
        'rejected',
      ]),
      v.description('The lifecycle status of the transfer.'),
    ),
    submission: v.pipe(
      v.nullable(
        v.object({
          submitted_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the ACH transfer was sent to FedACH.'),
          ),
          trace_number: v.pipe(v.string(), v.description('The trace number for the submission.')),
        }),
      ),
      v.description(
        'After the transfer is submitted to FedACH, this will contain supplemental details.',
      ),
      v.metadata({
        examples: [{ submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' }],
      }),
    ),
    template_id: v.pipe(
      v.nullable(v.string()),
      v.description("If the transfer was created from a template, this will be the template's ID."),
    ),
    transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID for the transaction funding the transfer.'),
    ),
    type: v.pipe(
      v.literal('ach_transfer'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `ach_transfer`.",
      ),
    ),
  }),
  v.description(
    'ACH transfers move funds between your Increase account and any other account accessible by the Automated Clearing House (ACH).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type AchTransfer = v.InferOutput<typeof AchTransferSchema>

export const AchTransferListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(AchTransferSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of ACH Transfer objects'),
  v.metadata({
    examples: [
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
  }),
)

export type AchTransferList = v.InferOutput<typeof AchTransferListSchema>

export const ActionARealTimeDecisionParametersSchema = v.pipe(
  v.partial(
    v.object({
      card_authorization: v.pipe(
        v.object({
          decision: v.pipe(
            v.picklist(['approve', 'decline']),
            v.description('Whether the card authorization should be approved or declined.'),
          ),
        }),
        v.description(
          'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
        ),
      ),
      digital_wallet_authentication: v.pipe(
        v.object({
          result: v.pipe(
            v.picklist(['success', 'failure']),
            v.description('Whether your application was able to deliver the one-time passcode.'),
          ),
        }),
        v.description(
          'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
        ),
      ),
      digital_wallet_token: v.pipe(
        v.partial(
          v.object({
            approval: v.pipe(
              v.object({
                card_profile_id: v.pipe(
                  v.string(),
                  v.description(
                    'The identifier of the Card Profile to assign to the Digital Wallet token.',
                  ),
                ),
                email: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                    v.description(
                      'An email address that can be used to verify the cardholder via one-time passcode.',
                    ),
                  ),
                ),
                phone: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                    v.description(
                      'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
                    ),
                  ),
                ),
              }),
              v.description(
                'If your application approves the provisioning attempt, this contains metadata about the digital wallet token that will be generated.',
              ),
            ),
            decline: v.pipe(
              v.partial(
                v.object({
                  reason: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                    v.description(
                      'Why the tokenization attempt was declined. This is for logging purposes only and is not displayed to the end-user.',
                    ),
                  ),
                }),
              ),
              v.description(
                'If your application declines the provisioning attempt, this contains details about the decline.',
              ),
            ),
          }),
        ),
        v.description(
          'If the Real-Time Decision relates to a digital wallet token provisioning attempt, this object contains your response to the attempt.',
        ),
      ),
    }),
  ),
  v.metadata({ examples: [{ card_authorization: { decision: 'approve' } }] }),
)

export type ActionARealTimeDecisionParameters = v.InferOutput<
  typeof ActionARealTimeDecisionParametersSchema
>

export const CardSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier for the account this card belongs to.'),
    ),
    billing_address: v.pipe(
      v.object({
        city: v.pipe(v.nullable(v.string()), v.description('The city of the billing address.')),
        line1: v.pipe(
          v.nullable(v.string()),
          v.description('The first line of the billing address.'),
        ),
        line2: v.pipe(
          v.nullable(v.string()),
          v.description('The second line of the billing address.'),
        ),
        postal_code: v.pipe(
          v.nullable(v.string()),
          v.description('The postal code of the billing address.'),
        ),
        state: v.pipe(
          v.nullable(v.string()),
          v.description('The US state of the billing address.'),
        ),
      }),
      v.description("The Card's billing address."),
      v.metadata({
        examples: [
          {
            city: 'New York',
            line1: '33 Liberty Street',
            line2: null,
            postal_code: '10045',
            state: 'NY',
          },
        ],
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description("The card's description for display purposes."),
    ),
    digital_wallet: v.pipe(
      v.nullable(
        v.object({
          card_profile_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
            ),
          ),
          email: v.pipe(
            v.nullable(v.string()),
            v.description(
              'An email address that can be used to verify the cardholder via one-time passcode over email.',
            ),
          ),
          phone: v.pipe(
            v.nullable(v.string()),
            v.description(
              'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
            ),
          ),
        }),
      ),
      v.description(
        'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
      ),
    ),
    expiration_month: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The month the card expires in M format (e.g., August is 8).'),
    ),
    expiration_year: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The year the card expires in YYYY format (e.g., 2025).'),
    ),
    id: v.pipe(v.string(), v.description('The card identifier.')),
    last4: v.pipe(
      v.string(),
      v.description("The last 4 digits of the Card's Primary Account Number."),
    ),
    status: v.pipe(
      v.picklist(['active', 'disabled', 'canceled']),
      v.description('This indicates if payments can be made with the card.'),
    ),
    type: v.pipe(
      v.literal('card'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `card`.",
      ),
    ),
  }),
  v.description(
    "Cards are commercial credit cards. They'll immediately work for online purchases after you create them. All cards maintain a credit limit of 100% of the Account’s available balance at the time of transaction. Funds are deducted from the Account upon transaction settlement.",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const CardDetailsSchema = v.pipe(
  v.object({
    card_id: v.pipe(
      v.string(),
      v.description('The identifier for the Card for which sensitive details have been returned.'),
    ),
    expiration_month: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The month the card expires in M format (e.g., August is 8).'),
    ),
    expiration_year: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The year the card expires in YYYY format (e.g., 2025).'),
    ),
    primary_account_number: v.pipe(v.string(), v.description('The card number.')),
    type: v.pipe(
      v.literal('card_details'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `card_details`.",
      ),
    ),
    verification_code: v.pipe(
      v.string(),
      v.description(
        "The three-digit verification code for the card. It's also known as the Card Verification Code (CVC), the Card Verification Value (CVV), or the Card Identification (CID).",
      ),
    ),
  }),
  v.description('An object containing the sensitive details (card number, cvc, etc) for a Card.'),
  v.metadata({
    examples: [
      {
        card_id: 'card_oubs0hwk5rn6knuecxg2',
        expiration_month: 7,
        expiration_year: 2025,
        primary_account_number: '4242424242424242',
        type: 'card_details',
        verification_code: '123',
      },
    ],
  }),
)

export type CardDetails = v.InferOutput<typeof CardDetailsSchema>

export const CardDisputeSchema = v.pipe(
  v.object({
    acceptance: v.pipe(
      v.nullable(
        v.object({
          accepted_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
            ),
          ),
          card_dispute_id: v.pipe(
            v.string(),
            v.description('The identifier of the Card Dispute that was accepted.'),
          ),
          transaction_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier of the Transaction that was created to return the disputed funds to your account.',
            ),
          ),
        }),
      ),
      v.description(
        "If the Card Dispute's status is `accepted`, this will contain details of the successful dispute.",
      ),
      v.metadata({
        examples: [
          {
            accepted_at: '2020-01-31T23:59:59Z',
            card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          },
        ],
      }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
      ),
    ),
    disputed_transaction_id: v.pipe(
      v.string(),
      v.description('The identifier of the Transaction that was disputed.'),
    ),
    explanation: v.pipe(v.string(), v.description('Why you disputed the Transaction in question.')),
    id: v.pipe(v.string(), v.description('The Card Dispute identifier.')),
    rejection: v.pipe(
      v.nullable(
        v.object({
          card_dispute_id: v.pipe(
            v.string(),
            v.description('The identifier of the Card Dispute that was rejected.'),
          ),
          explanation: v.pipe(v.string(), v.description('Why the Card Dispute was rejected.')),
          rejected_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was rejected.',
            ),
          ),
        }),
      ),
      v.description(
        "If the Card Dispute's status is `rejected`, this will contain details of the unsuccessful dispute.",
      ),
      v.metadata({
        examples: [
          {
            card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
            explanation: 'Acquirer provided evidence that the transaction was authorized.',
            rejected_at: '2020-01-31T23:59:59Z',
          },
        ],
      }),
    ),
    status: v.pipe(
      v.picklist(['pending_reviewing', 'accepted', 'rejected']),
      v.description('The results of the Dispute investigation.'),
    ),
    type: v.pipe(
      v.literal('card_dispute'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `card_dispute`.",
      ),
    ),
  }),
  v.description(
    "If unauthorized activity occurs on a card, you can create a Card Dispute and we'll return the funds if appropriate.",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type CardDispute = v.InferOutput<typeof CardDisputeSchema>

export const CardDisputeListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(CardDisputeSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Card Dispute objects'),
  v.metadata({
    examples: [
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
  }),
)

export type CardDisputeList = v.InferOutput<typeof CardDisputeListSchema>

export const CardListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(CardSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Card objects'),
  v.metadata({
    examples: [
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
  }),
)

export type CardList = v.InferOutput<typeof CardListSchema>

export const CardProfileSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('A description you can use to identify the Card Profile.'),
    ),
    digital_wallets: v.pipe(
      v.object({
        app_icon_file_id: v.pipe(
          v.string(),
          v.description("The identifier of the File containing the card's icon image."),
        ),
        background_image_file_id: v.pipe(
          v.string(),
          v.description("The identifier of the File containing the card's front image."),
        ),
        card_description: v.pipe(
          v.string(),
          v.description('A user-facing description for the card itself.'),
        ),
        contact_email: v.pipe(
          v.nullable(v.string()),
          v.description('An email address the user can contact to receive support for their card.'),
        ),
        contact_phone: v.pipe(
          v.nullable(v.string()),
          v.description('A phone number the user can contact to receive support for their card.'),
        ),
        contact_website: v.pipe(
          v.nullable(v.string()),
          v.description('A website the user can visit to view and receive support for their card.'),
        ),
        issuer_name: v.pipe(
          v.string(),
          v.description('A user-facing description for whoever is issuing the card.'),
        ),
        text_color: v.pipe(
          v.object({
            blue: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The value of the blue channel in the RGB color.'),
            ),
            green: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The value of the green channel in the RGB color.'),
            ),
            red: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The value of the red channel in the RGB color.'),
            ),
          }),
          v.description("The Card's text color, specified as an RGB triple."),
        ),
      }),
      v.description(
        'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The Card Profile identifier.')),
    status: v.pipe(
      v.picklist(['pending', 'rejected', 'active', 'archived']),
      v.description('The status of the Card Profile.'),
    ),
    type: v.pipe(
      v.literal('card_profile'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `card_profile`.",
      ),
    ),
  }),
  v.description(
    "This contains artwork and metadata relating to a Card's appearance in digital wallet apps like Apple Pay and Google Pay. For more information, see our guide on [digital card artwork](https://increase.com/documentation/card-art)",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type CardProfile = v.InferOutput<typeof CardProfileSchema>

export const CardProfileListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(CardProfileSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Card Profile objects'),
  v.metadata({
    examples: [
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
  }),
)

export type CardProfileList = v.InferOutput<typeof CardProfileListSchema>

export const CheckDepositSchema = v.pipe(
  v.object({
    account_id: v.pipe(v.string(), v.description('The Account the check was deposited into.')),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The deposited amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
      ),
    ),
    back_image_file_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID for the File containing the image of the back of the check.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      ),
    ),
    currency: v.pipe(
      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
      v.description('The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the deposit.'),
    ),
    deposit_acceptance: v.pipe(
      v.nullable(
        v.object({
          account_number: v.pipe(
            v.string(),
            v.description('The account number printed on the check.'),
          ),
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
          ),
          auxiliary_on_us: v.pipe(
            v.nullable(v.string()),
            v.description(
              'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
            ),
          ),
          check_deposit_id: v.pipe(
            v.string(),
            v.description('The ID of the Check Deposit that was accepted.'),
          ),
          currency: v.pipe(
            v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
            v.description(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
          ),
          routing_number: v.pipe(
            v.string(),
            v.description('The routing number printed on the check.'),
          ),
          serial_number: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
            ),
          ),
        }),
      ),
      v.description(
        'If your deposit is successfully parsed and accepted by Increase, this will contain details of the parsed check.',
      ),
      v.metadata({
        examples: [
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
    ),
    deposit_rejection: v.pipe(
      v.nullable(
        v.object({
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The rejected amount in the minor unit of check's currency. For dollars, for example, this is cents.",
            ),
          ),
          currency: v.pipe(
            v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
            v.description(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
            ),
          ),
          reason: v.pipe(
            v.picklist([
              'incomplete_image',
              'duplicate',
              'poor_image_quality',
              'incorrect_amount',
              'incorrect_recipient',
              'not_eligible_for_mobile_deposit',
              'unknown',
            ]),
            v.description('Why the check deposit was rejected.'),
          ),
          rejected_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was rejected.',
            ),
          ),
        }),
      ),
      v.description(
        'If your deposit is rejected by Increase, this will contain details as to why it was rejected.',
      ),
      v.metadata({
        examples: [
          {
            amount: 1750,
            currency: 'USD',
            reason: 'incomplete_image',
            rejected_at: '2020-01-31T23:59:59Z',
          },
        ],
      }),
    ),
    deposit_return: v.pipe(
      v.nullable(
        v.object({
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
          ),
          check_deposit_id: v.pipe(
            v.string(),
            v.description('The identifier of the Check Deposit that was returned.'),
          ),
          currency: v.pipe(
            v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
            v.description(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
          ),
          return_reason: v.pipe(
            v.picklist([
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
            ]),
            v.description(''),
          ),
          returned_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
            ),
          ),
          transaction_id: v.pipe(
            v.string(),
            v.description(
              'The identifier of the transaction that reversed the original check deposit transaction.',
            ),
          ),
        }),
      ),
      v.description(
        'If your deposit is returned, this will contain details as to why it was returned.',
      ),
      v.metadata({
        examples: [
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
    ),
    front_image_file_id: v.pipe(
      v.string(),
      v.description('The ID for the File containing the image of the front of the check.'),
    ),
    id: v.pipe(v.string(), v.description("The deposit's identifier.")),
    status: v.pipe(
      v.picklist(['pending', 'submitted', 'rejected', 'returned']),
      v.description('The status of the Check Deposit.'),
    ),
    transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID for the Transaction created by the deposit.'),
    ),
    type: v.pipe(
      v.literal('check_deposit'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `check_deposit`.",
      ),
    ),
  }),
  v.description('Check Deposits allow you to deposit images of paper checks into your account.'),
  v.metadata({
    examples: [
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
  }),
)

export type CheckDeposit = v.InferOutput<typeof CheckDepositSchema>

export const CheckDepositListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(CheckDepositSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Check Deposit objects'),
  v.metadata({
    examples: [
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
  }),
)

export type CheckDepositList = v.InferOutput<typeof CheckDepositListSchema>

export const CheckTransferSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account from which funds will be transferred.'),
    ),
    address_city: v.pipe(v.string(), v.description("The city of the check's destination.")),
    address_line1: v.pipe(
      v.string(),
      v.description("The street address of the check's destination."),
    ),
    address_line2: v.pipe(
      v.nullable(v.string()),
      v.description("The second line of the address of the check's destination."),
    ),
    address_state: v.pipe(v.string(), v.description("The state of the check's destination.")),
    address_zip: v.pipe(v.string(), v.description("The postal code of the check's destination.")),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The transfer amount in USD cents.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      ),
    ),
    currency: v.pipe(
      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
      v.description(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
      ),
    ),
    deposit: v.pipe(
      v.nullable(
        v.object({
          back_image_file_id: v.pipe(
            v.nullable(v.string()),
            v.description('The ID for the File containing the image of the rear of the check.'),
          ),
          front_image_file_id: v.pipe(
            v.nullable(v.string()),
            v.description('The ID for the File containing the image of the front of the check.'),
          ),
          type: v.pipe(
            v.literal('check_transfer_deposit'),
            v.description(
              "A constant representing the object's type. For this resource it will always be `check_transfer_deposit`.",
            ),
          ),
        }),
      ),
      v.description('After a check transfer is deposited, this will contain supplemental details.'),
      v.metadata({
        examples: [
          {
            back_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
            front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
            type: 'check_transfer_deposit',
          },
        ],
      }),
    ),
    id: v.pipe(v.string(), v.description("The Check transfer's identifier.")),
    mailed_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was mailed.',
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description('The descriptor that will be printed on the memo field on the check.'),
    ),
    note: v.pipe(
      v.nullable(v.string()),
      v.description('The descriptor that will be printed on the letter included with the check.'),
    ),
    recipient_name: v.pipe(
      v.string(),
      v.description('The name that will be printed on the check.'),
    ),
    return_address: v.pipe(
      v.nullable(
        v.object({
          city: v.pipe(v.nullable(v.string()), v.description('The city of the address.')),
          line1: v.pipe(v.nullable(v.string()), v.description('The first line of the address.')),
          line2: v.pipe(v.nullable(v.string()), v.description('The second line of the address.')),
          name: v.pipe(v.nullable(v.string()), v.description('The name of the address.')),
          state: v.pipe(v.nullable(v.string()), v.description('The US state of the address.')),
          zip: v.pipe(v.nullable(v.string()), v.description('The postal code of the address.')),
        }),
      ),
      v.description('The return address to be printed on the check.'),
    ),
    status: v.pipe(
      v.picklist([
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
      ]),
      v.description('The lifecycle status of the transfer.'),
    ),
    stop_payment_request: v.pipe(
      v.nullable(
        v.object({
          requested_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time the stop-payment was requested.'),
          ),
          transaction_id: v.pipe(
            v.string(),
            v.description('The transaction ID of the corresponding credit transaction.'),
          ),
          transfer_id: v.pipe(
            v.string(),
            v.description('The ID of the check transfer that was stopped.'),
          ),
          type: v.pipe(
            v.literal('check_transfer_stop_payment_request'),
            v.description(
              "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
            ),
          ),
        }),
      ),
      v.description(
        'After a stop-payment is requested on the check, this will contain supplemental details.',
      ),
      v.metadata({
        examples: [
          {
            requested_at: '2020-01-31T23:59:59Z',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
            type: 'check_transfer_stop_payment_request',
          },
        ],
      }),
    ),
    submission: v.pipe(
      v.nullable(
        v.object({
          check_number: v.pipe(v.string(), v.description('The identitying number of the check.')),
        }),
      ),
      v.description('After the transfer is submitted, this will contain supplemental details.'),
      v.metadata({ examples: [{ check_number: '130670' }] }),
    ),
    submitted_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was submitted.',
      ),
    ),
    template_id: v.pipe(
      v.nullable(v.string()),
      v.description("If the transfer was created from a template, this will be the template's ID."),
    ),
    transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID for the transaction caused by the transfer.'),
    ),
    type: v.pipe(
      v.literal('check_transfer'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `check_transfer`.",
      ),
    ),
  }),
  v.description(
    'Check Transfers move funds from your Increase account by mailing a physical check.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type CheckTransfer = v.InferOutput<typeof CheckTransferSchema>

export const CheckTransferListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(CheckTransferSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Check Transfer objects'),
  v.metadata({
    examples: [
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
  }),
)

export type CheckTransferList = v.InferOutput<typeof CheckTransferListSchema>

export const CreateACardDisputeParametersSchema = v.pipe(
  v.object({
    disputed_transaction_id: v.pipe(
      v.string(),
      v.description(
        'The Transaction you wish to dispute. This Transaction must have a `source_type` of `card_settlement`.',
      ),
    ),
    explanation: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('Why you are disputing this Transaction.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
        explanation: 'Unauthorized recurring transaction.',
      },
    ],
  }),
)

export type CreateACardDisputeParameters = v.InferOutput<typeof CreateACardDisputeParametersSchema>

export const CreateACardParametersSchema = v.pipe(
  v.object({
    account_id: v.pipe(v.string(), v.description('The Account the card should belong to.')),
    billing_address: v.optional(
      v.pipe(
        v.object({
          city: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The city of the billing address.'),
          ),
          line1: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The first line of the billing address.'),
          ),
          line2: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description('The second line of the billing address.'),
            ),
          ),
          postal_code: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The postal code of the billing address.'),
          ),
          state: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The US state of the billing address.'),
          ),
        }),
        v.description("The card's billing address."),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The description you choose to give the card.'),
      ),
    ),
    digital_wallet: v.optional(
      v.pipe(
        v.partial(
          v.object({
            card_profile_id: v.pipe(
              v.string(),
              v.description(
                'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
              ),
            ),
            email: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description(
                'An email address that can be used to verify the cardholder via one-time passcode over email.',
              ),
            ),
            phone: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description(
                'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
              ),
            ),
          }),
        ),
        v.description(
          'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [{ account_id: 'account_in71c4amph0vgo2qllky', description: 'Card for Ian Crease' }],
  }),
)

export type CreateACardParameters = v.InferOutput<typeof CreateACardParametersSchema>

export const CreateACardProfileParametersSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('A description you can use to identify the Card Profile.'),
    ),
    digital_wallets: v.pipe(
      v.object({
        app_icon_file_id: v.pipe(
          v.string(),
          v.description("The identifier of the File containing the card's icon image."),
        ),
        background_image_file_id: v.pipe(
          v.string(),
          v.description("The identifier of the File containing the card's front image."),
        ),
        card_description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('A user-facing description for the card itself.'),
        ),
        contact_email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description(
              'An email address the user can contact to receive support for their card.',
            ),
          ),
        ),
        contact_phone: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description('A phone number the user can contact to receive support for their card.'),
          ),
        ),
        contact_website: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A website the user can visit to view and receive support for their card.',
            ),
          ),
        ),
        issuer_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('A user-facing description for whoever is issuing the card.'),
        ),
        text_color: v.optional(
          v.pipe(
            v.object({
              blue: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
                v.description('The value of the blue channel in the RGB color.'),
              ),
              green: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
                v.description('The value of the green channel in the RGB color.'),
              ),
              red: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
                v.description('The value of the red channel in the RGB color.'),
              ),
            }),
            v.description(
              "The Card's text color, specified as an RGB triple. The default is white.",
            ),
          ),
        ),
      }),
      v.description(
        'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
      ),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type CreateACardProfileParameters = v.InferOutput<typeof CreateACardProfileParametersSchema>

export const CreateACheckDepositParametersSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier for the Account to deposit the check in.'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'The deposit amount in the minor unit of the account currency. For dollars, for example, this is cents.',
      ),
    ),
    back_image_file_id: v.pipe(
      v.string(),
      v.description("The File containing the check's back image."),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('The currency to use for the deposit.'),
    ),
    front_image_file_id: v.pipe(
      v.string(),
      v.description("The File containing the check's front image."),
    ),
  }),
  v.metadata({
    examples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 1000,
        back_image_file_id: 'file_26khfk98mzfz90a11oqx',
        currency: 'USD',
        front_image_file_id: 'file_hkv175ovmc2tb2v2zbrm',
      },
    ],
  }),
)

export type CreateACheckDepositParameters = v.InferOutput<
  typeof CreateACheckDepositParametersSchema
>

export const CreateACheckTransferParametersSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier for the account that will send the transfer.'),
    ),
    address_city: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description("The city of the check's destination."),
    ),
    address_line1: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description("The street address of the check's destination."),
    ),
    address_line2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
        v.description("The second line of the address of the check's destination."),
      ),
    ),
    address_state: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description("The state of the check's destination."),
    ),
    address_zip: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description("The postal code of the check's destination."),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The transfer amount in cents.'),
    ),
    message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(73)),
      v.description('The descriptor that will be printed on the memo field on the check.'),
    ),
    note: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The descriptor that will be printed on the letter included with the check.'),
      ),
    ),
    recipient_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description('The name that will be printed on the check.'),
    ),
    require_approval: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the transfer requires explicit approval via the dashboard or API.'),
      ),
    ),
    return_address: v.optional(
      v.pipe(
        v.object({
          city: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The city of the return address.'),
          ),
          line1: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The first line of the return address.'),
          ),
          line2: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description('The second line of the return address.'),
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The name of the return address.'),
          ),
          state: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The US state of the return address.'),
          ),
          zip: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The postal code of the return address.'),
          ),
        }),
        v.description(
          'The return address to be printed on the check. If omitted this will default to the address of the Entity of the Account used to make the Check Transfer.',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type CreateACheckTransferParameters = v.InferOutput<
  typeof CreateACheckTransferParametersSchema
>

export const CreateAFileParametersSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The description you choose to give the File.'),
      ),
    ),
    file: v.pipe(
      v.file(),
      v.description(
        'The file contents. This should follow the specifications of [RFC 7578](https://datatracker.ietf.org/doc/html/rfc7578) which defines file transfers for the multipart/form-data protocol.',
      ),
    ),
    purpose: v.pipe(
      v.picklist([
        'check_image_front',
        'check_image_back',
        'form_ss_4',
        'identity_document',
        'other',
        'trust_formation_document',
        'digital_wallet_artwork',
        'digital_wallet_app_icon',
        'entity_supplemental_document',
      ]),
      v.description("What the File will be used for in Increase's systems."),
    ),
  }),
  v.metadata({ examples: [{ file: '"@tax_form.pdf"', purpose: 'check_image_front' }] }),
)

export type CreateAFileParameters = v.InferOutput<typeof CreateAFileParametersSchema>

export const CreateALimitParametersSchema = v.pipe(
  v.object({
    interval: v.optional(
      v.pipe(
        v.picklist(['transaction', 'day', 'week', 'month', 'year', 'all_time']),
        v.description('The interval for the metric. Required if `metric` is `count` or `volume`.'),
      ),
    ),
    metric: v.pipe(v.picklist(['count', 'volume']), v.description('The metric for the limit.')),
    model_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description(
        'The identifier of the Account or Account Number you wish to associate the limit with.',
      ),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The value to test the limit against.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        interval: 'month',
        metric: 'volume',
        model_id: 'account_in71c4amph0vgo2qllky',
        value: 1234,
      },
    ],
  }),
)

export type CreateALimitParameters = v.InferOutput<typeof CreateALimitParametersSchema>

export const CreateASupplementalDocumentForAnEntityParametersSchema = v.pipe(
  v.object({
    file_id: v.pipe(
      v.string(),
      v.description('The identifier of the File containing the document.'),
    ),
  }),
  v.metadata({ examples: [{ file_id: 'file_makxrc67oh9l6sg7w9yc' }] }),
)

export type CreateASupplementalDocumentForAnEntityParameters = v.InferOutput<
  typeof CreateASupplementalDocumentForAnEntityParametersSchema
>

export const CreateAWireDrawdownRequestParametersSchema = v.pipe(
  v.object({
    account_number_id: v.pipe(
      v.string(),
      v.description('The Account Number to which the recipient should send funds.'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The amount requested from the recipient, in cents.'),
    ),
    message_to_recipient: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
      v.description('A message the recipient will see as part of the request.'),
    ),
    recipient_account_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description("The drawdown request's recipient's account number."),
    ),
    recipient_address_line1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("Line 1 of the drawdown request's recipient's address."),
      ),
    ),
    recipient_address_line2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("Line 2 of the drawdown request's recipient's address."),
      ),
    ),
    recipient_address_line3: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("Line 3 of the drawdown request's recipient's address."),
      ),
    ),
    recipient_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description("The drawdown request's recipient's name."),
    ),
    recipient_routing_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description("The drawdown request's recipient's routing number."),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type CreateAWireDrawdownRequestParameters = v.InferOutput<
  typeof CreateAWireDrawdownRequestParametersSchema
>

export const CreateAWireTransferParametersSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier for the account that will send the transfer.'),
    ),
    account_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The account number for the destination account.'),
      ),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The transfer amount in cents.'),
    ),
    beneficiary_address_line1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description("The beneficiary's address line 1."),
      ),
    ),
    beneficiary_address_line2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description("The beneficiary's address line 2."),
      ),
    ),
    beneficiary_address_line3: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description("The beneficiary's address line 3."),
      ),
    ),
    beneficiary_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description("The beneficiary's name."),
    ),
    external_account_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number` and `routing_number` must be absent.',
        ),
      ),
    ),
    message_to_recipient: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description("The message that will show on the recipient's bank statement."),
    ),
    require_approval: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the transfer requires explicit approval via the dashboard or API.'),
      ),
    ),
    routing_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(9)),
        v.description(
          "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type CreateAWireTransferParameters = v.InferOutput<
  typeof CreateAWireTransferParametersSchema
>

export const CreateAnAccountNumberParametersSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The Account the Account Number should belong to.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('The name you choose for the Account Number.'),
    ),
  }),
  v.metadata({ examples: [{ account_id: 'account_in71c4amph0vgo2qllky', name: 'Rent payments' }] }),
)

export type CreateAnAccountNumberParameters = v.InferOutput<
  typeof CreateAnAccountNumberParametersSchema
>

export const CreateAnAccountParametersSchema = v.pipe(
  v.object({
    entity_id: v.optional(
      v.pipe(v.string(), v.description('The identifier for the Entity that will own the Account.')),
    ),
    informational_entity_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identifier of an Entity that, while not owning the Account, is associated with its activity. Its relationship to your group must be `informational`.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('The name you choose for the Account.'),
    ),
  }),
  v.metadata({ examples: [{ name: 'New Account!' }] }),
)

export type CreateAnAccountParameters = v.InferOutput<typeof CreateAnAccountParametersSchema>

export const CreateAnAccountTransferParametersSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier for the account that will send the transfer.'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'The transfer amount in the minor unit of the account currency. For dollars, for example, this is cents.',
      ),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('The description you choose to give the transfer.'),
    ),
    destination_account_id: v.pipe(
      v.string(),
      v.description('The identifier for the account that will receive the transfer.'),
    ),
    require_approval: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the transfer requires explicit approval via the dashboard or API.'),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        description: 'Creating liquidity',
        destination_account_id: 'account_uf16sut2ct5bevmq3eh',
      },
    ],
  }),
)

export type CreateAnAccountTransferParameters = v.InferOutput<
  typeof CreateAnAccountTransferParametersSchema
>

export const CreateAnAchPrenotificationParametersSchema = v.pipe(
  v.object({
    account_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('The account number for the destination account.'),
    ),
    addendum: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
        v.description('Additional information that will be sent to the recipient.'),
      ),
    ),
    company_descriptive_date: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6)),
        v.description('The description of the date of the transfer.'),
      ),
    ),
    company_discretionary_data: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description('The data you choose to associate with the transfer.'),
      ),
    ),
    company_entry_description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
        v.description('The description of the transfer you wish to be shown to the recipient.'),
      ),
    ),
    company_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('The name by which the recipient knows you.'),
      ),
    ),
    credit_debit_indicator: v.optional(
      v.pipe(
        v.picklist(['credit', 'debit']),
        v.description('Whether the Prenotification is for a future debit or credit.'),
      ),
    ),
    effective_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        ),
      ),
    ),
    individual_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(22)),
        v.description('Your identifer for the transfer recipient.'),
      ),
    ),
    individual_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(22)),
        v.description(
          "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
        ),
      ),
    ),
    routing_number: v.pipe(
      v.pipe(v.string(), v.codePoints(9)),
      v.description(
        "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
      ),
    ),
    standard_entry_class_code: v.optional(
      v.pipe(
        v.picklist([
          'corporate_credit_or_debit',
          'prearranged_payments_and_deposit',
          'internet_initiated',
        ]),
        v.description('The Standard Entry Class (SEC) code to use for the ACH Prenotification.'),
      ),
    ),
  }),
  v.metadata({ examples: [{ account_number: '987654321', routing_number: '101050001' }] }),
)

export type CreateAnAchPrenotificationParameters = v.InferOutput<
  typeof CreateAnAchPrenotificationParametersSchema
>

export const CreateAnAchReturnParametersSchema = v.pipe(
  v.object({
    reason: v.pipe(
      v.picklist([
        'authorization_revoked_by_customer',
        'payment_stopped',
        'customer_advised_unauthorized_improper_ineligible_or_incomplete',
        'representative_payee_deceased_or_unable_to_continue_in_that_capacity',
        'beneficiary_or_account_holder_deceased',
        'credit_entry_refused_by_receiver',
        'duplicate_entry',
        'corporate_customer_advised_not_authorized',
      ]),
      v.description(
        'The reason why this transfer will be returned. The most usual return codes are `payment_stopped` for debits and `credit_entry_refused_by_receiver` for credits.',
      ),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description(
        'The transaction identifier of the Inbound ACH Transfer to return to the originating financial institution.',
      ),
    ),
  }),
  v.metadata({
    examples: [{ reason: 'payment_stopped', transaction_id: 'transaction_uyrp7fld2ium70oa7oi' }],
  }),
)

export type CreateAnAchReturnParameters = v.InferOutput<typeof CreateAnAchReturnParametersSchema>

export const CreateAnAchTransferParametersSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The Increase identifier for the account that will send the transfer.'),
    ),
    account_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(17)),
        v.description('The account number for the destination account.'),
      ),
    ),
    addendum: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
        v.description(
          'Additional information that will be sent to the recipient. This is included in the transfer data sent to the receiving bank.',
        ),
      ),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
      ),
    ),
    company_descriptive_date: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6)),
        v.description(
          'The description of the date of the transfer, usually in the format `YYYYMMDD`. This is included in the transfer data sent to the receiving bank.',
        ),
      ),
    ),
    company_discretionary_data: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description(
          'The data you choose to associate with the transfer. This is included in the transfer data sent to the receiving bank.',
        ),
      ),
    ),
    company_entry_description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
        v.description(
          'A description of the transfer. This is included in the transfer data sent to the receiving bank.',
        ),
      ),
    ),
    company_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description(
          'The name by which the recipient knows you. This is included in the transfer data sent to the receiving bank.',
        ),
      ),
    ),
    effective_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        ),
      ),
    ),
    external_account_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number`, `routing_number`, and `funding` must be absent.',
        ),
      ),
    ),
    funding: v.optional(
      v.pipe(
        v.picklist(['checking', 'savings']),
        v.description('The type of the account to which the transfer will be sent.'),
      ),
    ),
    individual_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(15)),
        v.description('Your identifer for the transfer recipient.'),
      ),
    ),
    individual_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(22)),
        v.description(
          "The name of the transfer recipient. This value is informational and not verified by the recipient's bank.",
        ),
      ),
    ),
    require_approval: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the transfer requires explicit approval via the dashboard or API.'),
      ),
    ),
    routing_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(9)),
        v.description(
          "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
        ),
      ),
    ),
    standard_entry_class_code: v.optional(
      v.pipe(
        v.picklist([
          'corporate_credit_or_debit',
          'prearranged_payments_and_deposit',
          'internet_initiated',
        ]),
        v.description('The Standard Entry Class (SEC) code to use for the transfer.'),
      ),
    ),
    statement_descriptor: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description(
        'A description you choose to give the transfer. This will be saved with the transfer details, displayed in the dashboard, and returned by the API. If `individual_name` and `company_name` are not explicitly set by this API, the `statement_descriptor` will be sent in those fields to the receiving bank to help the customer recognize the transfer. You are highly encouraged to pass `individual_name` and `company_name` instead of relying on this fallback.',
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        account_number: '987654321',
        amount: 100,
        routing_number: '101050001',
        statement_descriptor: 'New ACH transfer',
      },
    ],
  }),
)

export type CreateAnAchTransferParameters = v.InferOutput<
  typeof CreateAnAchTransferParametersSchema
>

export const CreateAnEntityParametersSchema = v.pipe(
  v.object({
    corporation: v.optional(
      v.pipe(
        v.object({
          address: v.pipe(
            v.object({
              city: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The city of the address.'),
              ),
              line1: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description(
                  'The first line of the address. This is usually the street number and street.',
                ),
              ),
              line2: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description(
                    'The second line of the address. This might be the floor or room number.',
                  ),
                ),
              ),
              state: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description(
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                ),
              ),
              zip: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The ZIP code of the address.'),
              ),
            }),
            v.description("The corporation's address."),
          ),
          beneficial_owners: v.pipe(
            v.array(
              v.object({
                company_title: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                    v.description("This person's role or title within the entity."),
                  ),
                ),
                individual: v.pipe(
                  v.object({
                    address: v.pipe(
                      v.object({
                        city: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                          v.description('The city of the address.'),
                        ),
                        line1: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                          v.description(
                            'The first line of the address. This is usually the street number and street.',
                          ),
                        ),
                        line2: v.optional(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description(
                              'The second line of the address. This might be the floor or room number.',
                            ),
                          ),
                        ),
                        state: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                          v.description(
                            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                          ),
                        ),
                        zip: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                          v.description('The ZIP code of the address.'),
                        ),
                      }),
                      v.description("The individual's address."),
                    ),
                    confirmed_no_us_tax_id: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                        ),
                      ),
                    ),
                    date_of_birth: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description("The person's date of birth in YYYY-MM-DD format."),
                    ),
                    identification: v.pipe(
                      v.object({
                        drivers_license: v.optional(
                          v.pipe(
                            v.object({
                              expiration_date: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  "The driver's license's expiration date in YYYY-MM-DD format.",
                                ),
                              ),
                              file_id: v.pipe(
                                v.string(),
                                v.description(
                                  "The identifier of the File containing the driver's license.",
                                ),
                              ),
                              state: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                v.description(
                                  "The state that issued the provided driver's license.",
                                ),
                              ),
                            }),
                            v.description(
                              "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                            ),
                          ),
                        ),
                        method: v.pipe(
                          v.picklist([
                            'social_security_number',
                            'individual_taxpayer_identification_number',
                            'passport',
                            'drivers_license',
                            'other',
                          ]),
                          v.description(
                            "A method that can be used to verify the individual's identity.",
                          ),
                        ),
                        number: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(200)),
                          v.description(
                            "An identification number that can be used to verify the individual's identity, such as a social security number.",
                          ),
                        ),
                        other: v.optional(
                          v.pipe(
                            v.object({
                              country: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                v.description(
                                  'The two-character ISO 3166-1 code representing the country that issued the document.',
                                ),
                              ),
                              description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                v.description('A description of the document submitted.'),
                              ),
                              expiration_date: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                    ),
                                  ),
                                  v.description(
                                    "The document's expiration date in YYYY-MM-DD format.",
                                  ),
                                ),
                              ),
                              file_id: v.pipe(
                                v.string(),
                                v.description(
                                  'The identifier of the File containing the document.',
                                ),
                              ),
                            }),
                            v.description(
                              'Information about the identification document provided. Required if `method` is equal to `other`.',
                            ),
                          ),
                        ),
                        passport: v.optional(
                          v.pipe(
                            v.object({
                              country: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                v.description('The country that issued the passport.'),
                              ),
                              expiration_date: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  "The passport's expiration date in YYYY-MM-DD format.",
                                ),
                              ),
                              file_id: v.pipe(
                                v.string(),
                                v.description(
                                  'The identifier of the File containing the passport.',
                                ),
                              ),
                            }),
                            v.description(
                              'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                            ),
                          ),
                        ),
                      }),
                      v.description("A means of verifying the person's identity."),
                    ),
                    name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description("The person's legal name."),
                    ),
                  }),
                  v.description('Personal details for the beneficial owner.'),
                ),
                prong: v.pipe(
                  v.picklist(['ownership', 'control']),
                  v.description('Why this person is considered a beneficial owner of the entity.'),
                ),
              }),
            ),
            v.description(
              'The identifying details of anyone controlling or owning 25% or more of the corporation.',
            ),
          ),
          incorporation_state: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description(
                "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
              ),
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The legal name of the corporation.'),
          ),
          tax_identifier: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The Employer Identification Number (EIN) for the corporation.'),
          ),
          website: v.optional(v.pipe(v.string(), v.description('The website of the corporation.'))),
        }),
        v.description(
          'Details of the corporation entity to create. Required if `structure` is equal to `corporation`.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The description you choose to give the entity.'),
      ),
    ),
    joint: v.optional(
      v.pipe(
        v.object({
          individuals: v.pipe(
            v.array(
              v.object({
                address: v.pipe(
                  v.object({
                    city: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description('The city of the address.'),
                    ),
                    line1: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description(
                        'The first line of the address. This is usually the street number and street.',
                      ),
                    ),
                    line2: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                        v.description(
                          'The second line of the address. This might be the floor or room number.',
                        ),
                      ),
                    ),
                    state: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description(
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                      ),
                    ),
                    zip: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description('The ZIP code of the address.'),
                    ),
                  }),
                  v.description("The individual's address."),
                ),
                confirmed_no_us_tax_id: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                    ),
                  ),
                ),
                date_of_birth: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description("The person's date of birth in YYYY-MM-DD format."),
                ),
                identification: v.pipe(
                  v.object({
                    drivers_license: v.optional(
                      v.pipe(
                        v.object({
                          expiration_date: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description(
                              "The driver's license's expiration date in YYYY-MM-DD format.",
                            ),
                          ),
                          file_id: v.pipe(
                            v.string(),
                            v.description(
                              "The identifier of the File containing the driver's license.",
                            ),
                          ),
                          state: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description("The state that issued the provided driver's license."),
                          ),
                        }),
                        v.description(
                          "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                        ),
                      ),
                    ),
                    method: v.pipe(
                      v.picklist([
                        'social_security_number',
                        'individual_taxpayer_identification_number',
                        'passport',
                        'drivers_license',
                        'other',
                      ]),
                      v.description(
                        "A method that can be used to verify the individual's identity.",
                      ),
                    ),
                    number: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(200)),
                      v.description(
                        "An identification number that can be used to verify the individual's identity, such as a social security number.",
                      ),
                    ),
                    other: v.optional(
                      v.pipe(
                        v.object({
                          country: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description(
                              'The two-character ISO 3166-1 code representing the country that issued the document.',
                            ),
                          ),
                          description: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description('A description of the document submitted.'),
                          ),
                          expiration_date: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description("The document's expiration date in YYYY-MM-DD format."),
                            ),
                          ),
                          file_id: v.pipe(
                            v.string(),
                            v.description('The identifier of the File containing the document.'),
                          ),
                        }),
                        v.description(
                          'Information about the identification document provided. Required if `method` is equal to `other`.',
                        ),
                      ),
                    ),
                    passport: v.optional(
                      v.pipe(
                        v.object({
                          country: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description('The country that issued the passport.'),
                          ),
                          expiration_date: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description("The passport's expiration date in YYYY-MM-DD format."),
                          ),
                          file_id: v.pipe(
                            v.string(),
                            v.description('The identifier of the File containing the passport.'),
                          ),
                        }),
                        v.description(
                          'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                        ),
                      ),
                    ),
                  }),
                  v.description("A means of verifying the person's identity."),
                ),
                name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description("The person's legal name."),
                ),
              }),
            ),
            v.description('The two individuals that share control of the entity.'),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description('The name of the joint entity.'),
            ),
          ),
        }),
        v.description(
          'Details of the joint entity to create. Required if `structure` is equal to `joint`.',
        ),
      ),
    ),
    natural_person: v.optional(
      v.pipe(
        v.object({
          address: v.pipe(
            v.object({
              city: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The city of the address.'),
              ),
              line1: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description(
                  'The first line of the address. This is usually the street number and street.',
                ),
              ),
              line2: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description(
                    'The second line of the address. This might be the floor or room number.',
                  ),
                ),
              ),
              state: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description(
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                ),
              ),
              zip: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The ZIP code of the address.'),
              ),
            }),
            v.description("The individual's address."),
          ),
          confirmed_no_us_tax_id: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
              ),
            ),
          ),
          date_of_birth: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The person's date of birth in YYYY-MM-DD format."),
          ),
          identification: v.pipe(
            v.object({
              drivers_license: v.optional(
                v.pipe(
                  v.object({
                    expiration_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description("The driver's license's expiration date in YYYY-MM-DD format."),
                    ),
                    file_id: v.pipe(
                      v.string(),
                      v.description("The identifier of the File containing the driver's license."),
                    ),
                    state: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description("The state that issued the provided driver's license."),
                    ),
                  }),
                  v.description(
                    "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                  ),
                ),
              ),
              method: v.pipe(
                v.picklist([
                  'social_security_number',
                  'individual_taxpayer_identification_number',
                  'passport',
                  'drivers_license',
                  'other',
                ]),
                v.description("A method that can be used to verify the individual's identity."),
              ),
              number: v.pipe(
                v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(200)),
                v.description(
                  "An identification number that can be used to verify the individual's identity, such as a social security number.",
                ),
              ),
              other: v.optional(
                v.pipe(
                  v.object({
                    country: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description(
                        'The two-character ISO 3166-1 code representing the country that issued the document.',
                      ),
                    ),
                    description: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description('A description of the document submitted.'),
                    ),
                    expiration_date: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description("The document's expiration date in YYYY-MM-DD format."),
                      ),
                    ),
                    file_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the File containing the document.'),
                    ),
                  }),
                  v.description(
                    'Information about the identification document provided. Required if `method` is equal to `other`.',
                  ),
                ),
              ),
              passport: v.optional(
                v.pipe(
                  v.object({
                    country: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description('The country that issued the passport.'),
                    ),
                    expiration_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description("The passport's expiration date in YYYY-MM-DD format."),
                    ),
                    file_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the File containing the passport.'),
                    ),
                  }),
                  v.description(
                    'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                  ),
                ),
              ),
            }),
            v.description("A means of verifying the person's identity."),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description("The person's legal name."),
          ),
        }),
        v.description(
          'Details of the natural person entity to create. Required if `structure` is equal to `natural_person`. Natural people entities should be submitted with `social_security_number` or `individual_taxpayer_identification_number` identification methods.',
        ),
      ),
    ),
    relationship: v.pipe(
      v.picklist(['affiliated', 'informational', 'unaffiliated']),
      v.description('The relationship between your group and the entity.'),
    ),
    structure: v.pipe(
      v.picklist(['corporation', 'natural_person', 'joint', 'trust']),
      v.description('The type of Entity to create.'),
    ),
    supplemental_documents: v.optional(
      v.pipe(
        v.array(
          v.object({
            file_id: v.pipe(
              v.string(),
              v.description('The identifier of the File containing the document.'),
            ),
          }),
        ),
        v.description('Additional documentation associated with the entity.'),
      ),
    ),
    trust: v.optional(
      v.pipe(
        v.object({
          address: v.pipe(
            v.object({
              city: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The city of the address.'),
              ),
              line1: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description(
                  'The first line of the address. This is usually the street number and street.',
                ),
              ),
              line2: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description(
                    'The second line of the address. This might be the floor or room number.',
                  ),
                ),
              ),
              state: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description(
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                ),
              ),
              zip: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                v.description('The ZIP code of the address.'),
              ),
            }),
            v.description("The trust's address."),
          ),
          category: v.pipe(
            v.picklist(['revocable', 'irrevocable']),
            v.description(
              'Whether the trust is `revocable` or `irrevocable`. Irrevocable trusts require their own Employer Identification Number. Revocable trusts require information about the individual `grantor` who created the trust.',
            ),
          ),
          formation_document_file_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The identifier of the File containing the formation document of the trust.',
              ),
            ),
          ),
          formation_state: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description(
                'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
              ),
            ),
          ),
          grantor: v.optional(
            v.pipe(
              v.object({
                address: v.pipe(
                  v.object({
                    city: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description('The city of the address.'),
                    ),
                    line1: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description(
                        'The first line of the address. This is usually the street number and street.',
                      ),
                    ),
                    line2: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                        v.description(
                          'The second line of the address. This might be the floor or room number.',
                        ),
                      ),
                    ),
                    state: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description(
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                      ),
                    ),
                    zip: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description('The ZIP code of the address.'),
                    ),
                  }),
                  v.description("The individual's address."),
                ),
                confirmed_no_us_tax_id: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                    ),
                  ),
                ),
                date_of_birth: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description("The person's date of birth in YYYY-MM-DD format."),
                ),
                identification: v.pipe(
                  v.object({
                    drivers_license: v.optional(
                      v.pipe(
                        v.object({
                          expiration_date: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description(
                              "The driver's license's expiration date in YYYY-MM-DD format.",
                            ),
                          ),
                          file_id: v.pipe(
                            v.string(),
                            v.description(
                              "The identifier of the File containing the driver's license.",
                            ),
                          ),
                          state: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description("The state that issued the provided driver's license."),
                          ),
                        }),
                        v.description(
                          "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                        ),
                      ),
                    ),
                    method: v.pipe(
                      v.picklist([
                        'social_security_number',
                        'individual_taxpayer_identification_number',
                        'passport',
                        'drivers_license',
                        'other',
                      ]),
                      v.description(
                        "A method that can be used to verify the individual's identity.",
                      ),
                    ),
                    number: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(200)),
                      v.description(
                        "An identification number that can be used to verify the individual's identity, such as a social security number.",
                      ),
                    ),
                    other: v.optional(
                      v.pipe(
                        v.object({
                          country: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description(
                              'The two-character ISO 3166-1 code representing the country that issued the document.',
                            ),
                          ),
                          description: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description('A description of the document submitted.'),
                          ),
                          expiration_date: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description("The document's expiration date in YYYY-MM-DD format."),
                            ),
                          ),
                          file_id: v.pipe(
                            v.string(),
                            v.description('The identifier of the File containing the document.'),
                          ),
                        }),
                        v.description(
                          'Information about the identification document provided. Required if `method` is equal to `other`.',
                        ),
                      ),
                    ),
                    passport: v.optional(
                      v.pipe(
                        v.object({
                          country: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description('The country that issued the passport.'),
                          ),
                          expiration_date: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description("The passport's expiration date in YYYY-MM-DD format."),
                          ),
                          file_id: v.pipe(
                            v.string(),
                            v.description('The identifier of the File containing the passport.'),
                          ),
                        }),
                        v.description(
                          'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                        ),
                      ),
                    ),
                  }),
                  v.description("A means of verifying the person's identity."),
                ),
                name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  v.description("The person's legal name."),
                ),
              }),
              v.description(
                'The grantor of the trust. Required if `category` is equal to `revocable`.',
              ),
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The legal name of the trust.'),
          ),
          tax_identifier: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description(
                'The Employer Identification Number (EIN) for the trust. Required if `category` is equal to `irrevocable`.',
              ),
            ),
          ),
          trustees: v.pipe(
            v.array(
              v.object({
                individual: v.optional(
                  v.pipe(
                    v.object({
                      address: v.pipe(
                        v.object({
                          city: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description('The city of the address.'),
                          ),
                          line1: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description(
                              'The first line of the address. This is usually the street number and street.',
                            ),
                          ),
                          line2: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                              v.description(
                                'The second line of the address. This might be the floor or room number.',
                              ),
                            ),
                          ),
                          state: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description(
                              'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                            ),
                          ),
                          zip: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                            v.description('The ZIP code of the address.'),
                          ),
                        }),
                        v.description("The individual's address."),
                      ),
                      confirmed_no_us_tax_id: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                          ),
                        ),
                      ),
                      date_of_birth: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description("The person's date of birth in YYYY-MM-DD format."),
                      ),
                      identification: v.pipe(
                        v.object({
                          drivers_license: v.optional(
                            v.pipe(
                              v.object({
                                expiration_date: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                    ),
                                  ),
                                  v.description(
                                    "The driver's license's expiration date in YYYY-MM-DD format.",
                                  ),
                                ),
                                file_id: v.pipe(
                                  v.string(),
                                  v.description(
                                    "The identifier of the File containing the driver's license.",
                                  ),
                                ),
                                state: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                  v.description(
                                    "The state that issued the provided driver's license.",
                                  ),
                                ),
                              }),
                              v.description(
                                "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                              ),
                            ),
                          ),
                          method: v.pipe(
                            v.picklist([
                              'social_security_number',
                              'individual_taxpayer_identification_number',
                              'passport',
                              'drivers_license',
                              'other',
                            ]),
                            v.description(
                              "A method that can be used to verify the individual's identity.",
                            ),
                          ),
                          number: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(200)),
                            v.description(
                              "An identification number that can be used to verify the individual's identity, such as a social security number.",
                            ),
                          ),
                          other: v.optional(
                            v.pipe(
                              v.object({
                                country: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                  v.description(
                                    'The two-character ISO 3166-1 code representing the country that issued the document.',
                                  ),
                                ),
                                description: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                  v.description('A description of the document submitted.'),
                                ),
                                expiration_date: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                      ),
                                    ),
                                    v.description(
                                      "The document's expiration date in YYYY-MM-DD format.",
                                    ),
                                  ),
                                ),
                                file_id: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The identifier of the File containing the document.',
                                  ),
                                ),
                              }),
                              v.description(
                                'Information about the identification document provided. Required if `method` is equal to `other`.',
                              ),
                            ),
                          ),
                          passport: v.optional(
                            v.pipe(
                              v.object({
                                country: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                  v.description('The country that issued the passport.'),
                                ),
                                expiration_date: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                    ),
                                  ),
                                  v.description(
                                    "The passport's expiration date in YYYY-MM-DD format.",
                                  ),
                                ),
                                file_id: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The identifier of the File containing the passport.',
                                  ),
                                ),
                              }),
                              v.description(
                                'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                              ),
                            ),
                          ),
                        }),
                        v.description("A means of verifying the person's identity."),
                      ),
                      name: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                        v.description("The person's legal name."),
                      ),
                    }),
                    v.description(
                      'Details of the individual trustee. Required when the trustee `structure` is equal to `individual`.',
                    ),
                  ),
                ),
                structure: v.pipe(
                  v.literal('individual'),
                  v.description('The structure of the trustee.'),
                ),
              }),
            ),
            v.description('The trustees of the trust.'),
          ),
        }),
        v.description(
          'Details of the trust entity to create. Required if `structure` is equal to `trust`.',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        corporation: {
          address: { city: 'New York', line1: '33 Liberty Street', state: 'NY', zip: '10045' },
          beneficial_owners: [
            {
              company_title: 'CEO',
              individual: {
                address: {
                  city: 'New York',
                  line1: '33 Liberty Street',
                  state: 'NY',
                  zip: '10045',
                },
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
  }),
)

export type CreateAnEntityParameters = v.InferOutput<typeof CreateAnEntityParametersSchema>

export const CreateAnEventSubscriptionParametersSchema = v.pipe(
  v.object({
    selected_event_category: v.optional(
      v.pipe(
        v.picklist([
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
        v.description(
          'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
        ),
      ),
    ),
    shared_secret: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          'The key that will be used to sign webhooks. If no value is passed, a random string will be used as default.',
        ),
      ),
    ),
    url: v.pipe(v.string(), v.description("The URL you'd like us to send webhooks to.")),
  }),
  v.metadata({ examples: [{ url: 'https://website.com/webhooks' }] }),
)

export type CreateAnEventSubscriptionParameters = v.InferOutput<
  typeof CreateAnEventSubscriptionParametersSchema
>

export const CreateAnExternalAccountParametersSchema = v.pipe(
  v.object({
    account_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(17)),
      v.description('The account number for the destination account.'),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('The name you choose for the Account.'),
    ),
    funding: v.optional(
      v.pipe(
        v.picklist(['checking', 'savings', 'other']),
        v.description('The type of the destination account. Defaults to `checking`.'),
      ),
    ),
    routing_number: v.pipe(
      v.pipe(v.string(), v.codePoints(9)),
      v.description(
        "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
      ),
    ),
  }),
  v.metadata({
    examples: [
      { account_number: '987654321', description: 'Landlord', routing_number: '101050001' },
    ],
  }),
)

export type CreateAnExternalAccountParameters = v.InferOutput<
  typeof CreateAnExternalAccountParametersSchema
>

export const DeclinedTransactionSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier for the Account the Declined Transaction belongs to.'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      ),
    ),
    currency: v.pipe(
      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
      v.description(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
      ),
    ),
    description: v.pipe(v.string(), v.description('This is the description the vendor provides.')),
    id: v.pipe(v.string(), v.description('The Declined Transaction identifier.')),
    route_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
      ),
    ),
    route_type: v.pipe(
      v.nullable(v.string()),
      v.description('The type of the route this Declined Transaction came through.'),
    ),
    source: v.pipe(
      v.object({
        ach_decline: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                ),
              ),
              originator_company_descriptive_date: v.pipe(
                v.nullable(v.string()),
                v.description(''),
              ),
              originator_company_discretionary_data: v.pipe(
                v.nullable(v.string()),
                v.description(''),
              ),
              originator_company_id: v.pipe(v.string(), v.description('')),
              originator_company_name: v.pipe(v.string(), v.description('')),
              reason: v.pipe(
                v.picklist([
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
                ]),
                v.description('Why the ACH transfer was declined.'),
              ),
              receiver_id_number: v.pipe(v.nullable(v.string()), v.description('')),
              receiver_name: v.pipe(v.nullable(v.string()), v.description('')),
              trace_number: v.pipe(v.string(), v.description('')),
            }),
          ),
          v.description(
            'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
          ),
          v.metadata({
            examples: [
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
        ),
        card_decline: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                ),
              ),
              digital_wallet_token_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                ),
              ),
              merchant_acceptor_id: v.pipe(
                v.string(),
                v.description(
                  'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                ),
              ),
              merchant_category_code: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                ),
              ),
              merchant_city: v.pipe(
                v.nullable(v.string()),
                v.description('The city the merchant resides in.'),
              ),
              merchant_country: v.pipe(
                v.nullable(v.string()),
                v.description('The country the merchant resides in.'),
              ),
              merchant_descriptor: v.pipe(
                v.string(),
                v.description(
                  'The merchant descriptor of the merchant the card is transacting with.',
                ),
              ),
              merchant_state: v.pipe(
                v.nullable(v.string()),
                v.description('The state the merchant resides in.'),
              ),
              network: v.pipe(
                v.literal('visa'),
                v.description('The payment network used to process this card authorization'),
              ),
              network_details: v.pipe(
                v.object({
                  visa: v.pipe(
                    v.object({
                      electronic_commerce_indicator: v.pipe(
                        v.nullable(
                          v.picklist([
                            'mail_phone_order',
                            'recurring',
                            'installment',
                            'unknown_mail_phone_order',
                            'secure_electronic_commerce',
                            'non_authenticated_security_transaction_at_3ds_capable_merchant',
                            'non_authenticated_security_transaction',
                            'non_secure_transaction',
                          ]),
                        ),
                        v.description(
                          "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                        ),
                      ),
                      point_of_service_entry_mode: v.pipe(
                        v.nullable(
                          v.picklist([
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
                        ),
                        v.description(
                          "The method used to enter the cardholder's primary account number and card expiration date",
                        ),
                      ),
                    }),
                    v.description('Fields specific to the `visa` network'),
                  ),
                }),
                v.description('Fields specific to the `network`'),
              ),
              real_time_decision_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                ),
              ),
              reason: v.pipe(
                v.picklist([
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
                ]),
                v.description('Why the transaction was declined.'),
              ),
            }),
          ),
          v.description(
            'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
          ),
          v.metadata({
            examples: [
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
        ),
        card_route_decline: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                ),
              ),
              merchant_acceptor_id: v.pipe(v.string(), v.description('')),
              merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
              merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
              merchant_country: v.pipe(v.string(), v.description('')),
              merchant_descriptor: v.pipe(v.string(), v.description('')),
              merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
            }),
          ),
          v.description(
            'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
          ),
          v.metadata({
            examples: [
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
        ),
        category: v.pipe(
          v.picklist([
            'ach_decline',
            'card_decline',
            'check_decline',
            'inbound_real_time_payments_transfer_decline',
            'international_ach_decline',
            'card_route_decline',
            'other',
          ]),
          v.description(
            'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          ),
        ),
        check_decline: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                ),
              ),
              auxiliary_on_us: v.pipe(v.nullable(v.string()), v.description('')),
              reason: v.pipe(
                v.picklist([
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
                ]),
                v.description('Why the check was declined.'),
              ),
            }),
          ),
          v.description(
            'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
          ),
          v.metadata({
            examples: [{ amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' }],
          }),
        ),
        inbound_real_time_payments_transfer_decline: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                ),
              ),
              creditor_name: v.pipe(
                v.string(),
                v.description(
                  'The name the sender of the transfer specified as the recipient of the transfer.',
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                ),
              ),
              debtor_account_number: v.pipe(
                v.string(),
                v.description('The account number of the account that sent the transfer.'),
              ),
              debtor_name: v.pipe(
                v.string(),
                v.description('The name provided by the sender of the transfer.'),
              ),
              debtor_routing_number: v.pipe(
                v.string(),
                v.description('The routing number of the account that sent the transfer.'),
              ),
              reason: v.pipe(
                v.picklist([
                  'account_number_canceled',
                  'account_number_disabled',
                  'group_locked',
                  'entity_not_active',
                  'real_time_payments_not_enabled',
                ]),
                v.description('Why the transfer was declined.'),
              ),
              remittance_information: v.pipe(
                v.nullable(v.string()),
                v.description('Additional information included with the transfer.'),
              ),
              transaction_identification: v.pipe(
                v.string(),
                v.description(
                  'The Real Time Payments network identification of the declined transfer.',
                ),
              ),
            }),
          ),
          v.description(
            'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
          ),
          v.metadata({
            examples: [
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
        ),
        international_ach_decline: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                ),
              ),
              destination_country_code: v.pipe(v.string(), v.description('')),
              destination_currency_code: v.pipe(v.string(), v.description('')),
              foreign_exchange_indicator: v.pipe(v.string(), v.description('')),
              foreign_exchange_reference: v.pipe(v.nullable(v.string()), v.description('')),
              foreign_exchange_reference_indicator: v.pipe(v.string(), v.description('')),
              foreign_payment_amount: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              foreign_trace_number: v.pipe(v.nullable(v.string()), v.description('')),
              international_transaction_type_code: v.pipe(v.string(), v.description('')),
              originating_currency_code: v.pipe(v.string(), v.description('')),
              originating_depository_financial_institution_branch_country: v.pipe(
                v.string(),
                v.description(''),
              ),
              originating_depository_financial_institution_id: v.pipe(
                v.string(),
                v.description(''),
              ),
              originating_depository_financial_institution_id_qualifier: v.pipe(
                v.string(),
                v.description(''),
              ),
              originating_depository_financial_institution_name: v.pipe(
                v.string(),
                v.description(''),
              ),
              originator_city: v.pipe(v.string(), v.description('')),
              originator_company_entry_description: v.pipe(v.string(), v.description('')),
              originator_country: v.pipe(v.string(), v.description('')),
              originator_identification: v.pipe(v.string(), v.description('')),
              originator_name: v.pipe(v.string(), v.description('')),
              originator_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
              originator_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
              originator_street_address: v.pipe(v.string(), v.description('')),
              payment_related_information: v.pipe(v.nullable(v.string()), v.description('')),
              payment_related_information2: v.pipe(v.nullable(v.string()), v.description('')),
              receiver_city: v.pipe(v.string(), v.description('')),
              receiver_country: v.pipe(v.string(), v.description('')),
              receiver_identification_number: v.pipe(v.nullable(v.string()), v.description('')),
              receiver_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
              receiver_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
              receiver_street_address: v.pipe(v.string(), v.description('')),
              receiving_company_or_individual_name: v.pipe(v.string(), v.description('')),
              receiving_depository_financial_institution_country: v.pipe(
                v.string(),
                v.description(''),
              ),
              receiving_depository_financial_institution_id: v.pipe(v.string(), v.description('')),
              receiving_depository_financial_institution_id_qualifier: v.pipe(
                v.string(),
                v.description(''),
              ),
              receiving_depository_financial_institution_name: v.pipe(
                v.string(),
                v.description(''),
              ),
              trace_number: v.pipe(v.string(), v.description('')),
            }),
          ),
          v.description(
            'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
          ),
          v.metadata({
            examples: [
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
        ),
      }),
      v.description(
        "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
      ),
      v.metadata({
        examples: [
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
    ),
    type: v.pipe(
      v.literal('declined_transaction'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
      ),
    ),
  }),
  v.description(
    'Declined Transactions are refused additions and removals of money from your bank account. For example, Declined Transactions are caused when your Account has an insufficient balance or your Limits are triggered.',
  ),
  v.metadata({
    examples: [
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
)

export type DeclinedTransaction = v.InferOutput<typeof DeclinedTransactionSchema>

export const DeclinedTransactionListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(DeclinedTransactionSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Declined Transaction objects'),
  v.metadata({
    examples: [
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
  }),
)

export type DeclinedTransactionList = v.InferOutput<typeof DeclinedTransactionListSchema>

export const DigitalWalletTokenSchema = v.pipe(
  v.object({
    card_id: v.pipe(
      v.string(),
      v.description('The identifier for the Card this Digital Wallet Token belongs to.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The Digital Wallet Token identifier.')),
    status: v.pipe(
      v.picklist(['active', 'inactive', 'suspended', 'deactivated']),
      v.description('This indicates if payments can be made with the Digital Wallet Token.'),
    ),
    token_requestor: v.pipe(
      v.picklist(['apple_pay', 'google_pay']),
      v.description('The digital wallet app being used.'),
    ),
    type: v.pipe(
      v.literal('digital_wallet_token'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `digital_wallet_token`.",
      ),
    ),
  }),
  v.description(
    'A Digital Wallet Token is created when a user adds a Card to their Apple Pay or Google Pay app. The Digital Wallet Token can be used for purchases just like a Card.',
  ),
  v.metadata({
    examples: [
      {
        card_id: 'card_oubs0hwk5rn6knuecxg2',
        created_at: '2020-01-31T23:59:59Z',
        id: 'digital_wallet_token_izi62go3h51p369jrie0',
        status: 'active',
        token_requestor: 'apple_pay',
        type: 'digital_wallet_token',
      },
    ],
  }),
)

export type DigitalWalletToken = v.InferOutput<typeof DigitalWalletTokenSchema>

export const DigitalWalletTokenListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(DigitalWalletTokenSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Digital Wallet Token objects'),
  v.metadata({
    examples: [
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
  }),
)

export type DigitalWalletTokenList = v.InferOutput<typeof DigitalWalletTokenListSchema>

export const DocumentSchema = v.pipe(
  v.object({
    category: v.pipe(v.literal('form_1099_int'), v.description('The type of document.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Document was created.',
      ),
    ),
    entity_id: v.pipe(
      v.nullable(v.string()),
      v.description('The identifier of the Entity the document was generated for.'),
    ),
    file_id: v.pipe(
      v.string(),
      v.description("The identifier of the File containing the Document's contents."),
    ),
    id: v.pipe(v.string(), v.description('The Document identifier.')),
    type: v.pipe(
      v.literal('document'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `document`.",
      ),
    ),
  }),
  v.description(
    'Increase generates certain documents / forms automatically for your application; they can be listed here. Currently the only supported document type is IRS Form 1099-INT.',
  ),
  v.metadata({
    examples: [
      {
        category: 'form_1099_int',
        created_at: '2020-01-31T23:59:59Z',
        entity_id: 'entity_n8y8tnk2p9339ti393yi',
        file_id: 'file_makxrc67oh9l6sg7w9yc',
        id: 'document_qjtqc6s4c14ve2q89izm',
        type: 'document',
      },
    ],
  }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(DocumentSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Document objects'),
  v.metadata({
    examples: [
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
  }),
)

export type DocumentList = v.InferOutput<typeof DocumentListSchema>

export const EntitySchema = v.pipe(
  v.object({
    corporation: v.pipe(
      v.nullable(
        v.object({
          address: v.pipe(
            v.object({
              city: v.pipe(v.string(), v.description('The city of the address.')),
              line1: v.pipe(v.string(), v.description('The first line of the address.')),
              line2: v.pipe(
                v.nullable(v.string()),
                v.description('The second line of the address.'),
              ),
              state: v.pipe(
                v.string(),
                v.description(
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                ),
              ),
              zip: v.pipe(v.string(), v.description('The ZIP code of the address.')),
            }),
            v.description("The corporation's address."),
            v.metadata({
              examples: [
                {
                  city: 'New York',
                  line1: '33 Liberty Street',
                  line2: null,
                  state: 'NY',
                  zip: '10045',
                },
              ],
            }),
          ),
          beneficial_owners: v.pipe(
            v.array(
              v.object({
                company_title: v.pipe(
                  v.nullable(v.string()),
                  v.description("This person's role or title within the entity."),
                ),
                individual: v.pipe(
                  v.object({
                    address: v.pipe(
                      v.object({
                        city: v.pipe(v.string(), v.description('The city of the address.')),
                        line1: v.pipe(v.string(), v.description('The first line of the address.')),
                        line2: v.pipe(
                          v.nullable(v.string()),
                          v.description('The second line of the address.'),
                        ),
                        state: v.pipe(
                          v.string(),
                          v.description(
                            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                          ),
                        ),
                        zip: v.pipe(v.string(), v.description('The ZIP code of the address.')),
                      }),
                      v.description("The person's address."),
                      v.metadata({
                        examples: [
                          {
                            city: 'New York',
                            line1: '33 Liberty Street',
                            line2: null,
                            state: 'NY',
                            zip: '10045',
                          },
                        ],
                      }),
                    ),
                    date_of_birth: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description("The person's date of birth in YYYY-MM-DD format."),
                    ),
                    identification: v.pipe(
                      v.object({
                        method: v.pipe(
                          v.picklist([
                            'social_security_number',
                            'individual_taxpayer_identification_number',
                            'passport',
                            'drivers_license',
                            'other',
                          ]),
                          v.description(
                            "A method that can be used to verify the individual's identity.",
                          ),
                        ),
                        number_last4: v.pipe(
                          v.string(),
                          v.description(
                            "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                          ),
                        ),
                      }),
                      v.description("A means of verifying the person's identity."),
                    ),
                    name: v.pipe(v.string(), v.description("The person's legal name.")),
                  }),
                  v.description('Personal details for the beneficial owner.'),
                ),
                prong: v.pipe(
                  v.picklist(['ownership', 'control']),
                  v.description('Why this person is considered a beneficial owner of the entity.'),
                ),
              }),
            ),
            v.description(
              'The identifying details of anyone controlling or owning 25% or more of the corporation.',
            ),
          ),
          incorporation_state: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
            ),
          ),
          name: v.pipe(v.string(), v.description('The legal name of the corporation.')),
          tax_identifier: v.pipe(
            v.nullable(v.string()),
            v.description('The Employer Identification Number (EIN) for the corporation.'),
          ),
          website: v.pipe(v.nullable(v.string()), v.description('The website of the corporation.')),
        }),
      ),
      v.description(
        'Details of the corporation entity. Will be present if `structure` is equal to `corporation`.',
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description("The entity's description for display purposes."),
    ),
    id: v.pipe(v.string(), v.description("The entity's identifier.")),
    joint: v.pipe(
      v.nullable(
        v.object({
          individuals: v.pipe(
            v.array(
              v.object({
                address: v.pipe(
                  v.object({
                    city: v.pipe(v.string(), v.description('The city of the address.')),
                    line1: v.pipe(v.string(), v.description('The first line of the address.')),
                    line2: v.pipe(
                      v.nullable(v.string()),
                      v.description('The second line of the address.'),
                    ),
                    state: v.pipe(
                      v.string(),
                      v.description(
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                      ),
                    ),
                    zip: v.pipe(v.string(), v.description('The ZIP code of the address.')),
                  }),
                  v.description("The person's address."),
                  v.metadata({
                    examples: [
                      {
                        city: 'New York',
                        line1: '33 Liberty Street',
                        line2: null,
                        state: 'NY',
                        zip: '10045',
                      },
                    ],
                  }),
                ),
                date_of_birth: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description("The person's date of birth in YYYY-MM-DD format."),
                ),
                identification: v.pipe(
                  v.object({
                    method: v.pipe(
                      v.picklist([
                        'social_security_number',
                        'individual_taxpayer_identification_number',
                        'passport',
                        'drivers_license',
                        'other',
                      ]),
                      v.description(
                        "A method that can be used to verify the individual's identity.",
                      ),
                    ),
                    number_last4: v.pipe(
                      v.string(),
                      v.description(
                        "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                      ),
                    ),
                  }),
                  v.description("A means of verifying the person's identity."),
                ),
                name: v.pipe(v.string(), v.description("The person's legal name.")),
              }),
            ),
            v.description('The two individuals that share control of the entity.'),
          ),
          name: v.pipe(v.string(), v.description("The entity's name.")),
        }),
      ),
      v.description(
        'Details of the joint entity. Will be present if `structure` is equal to `joint`.',
      ),
    ),
    natural_person: v.pipe(
      v.nullable(
        v.object({
          address: v.pipe(
            v.object({
              city: v.pipe(v.string(), v.description('The city of the address.')),
              line1: v.pipe(v.string(), v.description('The first line of the address.')),
              line2: v.pipe(
                v.nullable(v.string()),
                v.description('The second line of the address.'),
              ),
              state: v.pipe(
                v.string(),
                v.description(
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                ),
              ),
              zip: v.pipe(v.string(), v.description('The ZIP code of the address.')),
            }),
            v.description("The person's address."),
            v.metadata({
              examples: [
                {
                  city: 'New York',
                  line1: '33 Liberty Street',
                  line2: null,
                  state: 'NY',
                  zip: '10045',
                },
              ],
            }),
          ),
          date_of_birth: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description("The person's date of birth in YYYY-MM-DD format."),
          ),
          identification: v.pipe(
            v.object({
              method: v.pipe(
                v.picklist([
                  'social_security_number',
                  'individual_taxpayer_identification_number',
                  'passport',
                  'drivers_license',
                  'other',
                ]),
                v.description("A method that can be used to verify the individual's identity."),
              ),
              number_last4: v.pipe(
                v.string(),
                v.description(
                  "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                ),
              ),
            }),
            v.description("A means of verifying the person's identity."),
          ),
          name: v.pipe(v.string(), v.description("The person's legal name.")),
        }),
      ),
      v.description(
        'Details of the natural person entity. Will be present if `structure` is equal to `natural_person`.',
      ),
    ),
    relationship: v.pipe(
      v.picklist(['affiliated', 'informational', 'unaffiliated']),
      v.description('The relationship between your group and the entity.'),
    ),
    structure: v.pipe(
      v.picklist(['corporation', 'natural_person', 'joint', 'trust']),
      v.description("The entity's legal structure."),
    ),
    supplemental_documents: v.pipe(
      v.array(
        v.object({
          file_id: v.pipe(v.string(), v.description('The File containing the document.')),
        }),
      ),
      v.description('Additional documentation associated with the entity.'),
    ),
    trust: v.pipe(
      v.nullable(
        v.object({
          address: v.pipe(
            v.object({
              city: v.pipe(v.string(), v.description('The city of the address.')),
              line1: v.pipe(v.string(), v.description('The first line of the address.')),
              line2: v.pipe(
                v.nullable(v.string()),
                v.description('The second line of the address.'),
              ),
              state: v.pipe(
                v.string(),
                v.description(
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                ),
              ),
              zip: v.pipe(v.string(), v.description('The ZIP code of the address.')),
            }),
            v.description("The trust's address."),
            v.metadata({
              examples: [
                {
                  city: 'New York',
                  line1: '33 Liberty Street',
                  line2: null,
                  state: 'NY',
                  zip: '10045',
                },
              ],
            }),
          ),
          category: v.pipe(
            v.picklist(['revocable', 'irrevocable']),
            v.description('Whether the trust is `revocable` or `irrevocable`.'),
          ),
          formation_document_file_id: v.pipe(
            v.nullable(v.string()),
            v.description('The ID for the File containing the formation document of the trust.'),
          ),
          formation_state: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
            ),
          ),
          grantor: v.pipe(
            v.nullable(
              v.object({
                address: v.pipe(
                  v.object({
                    city: v.pipe(v.string(), v.description('The city of the address.')),
                    line1: v.pipe(v.string(), v.description('The first line of the address.')),
                    line2: v.pipe(
                      v.nullable(v.string()),
                      v.description('The second line of the address.'),
                    ),
                    state: v.pipe(
                      v.string(),
                      v.description(
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                      ),
                    ),
                    zip: v.pipe(v.string(), v.description('The ZIP code of the address.')),
                  }),
                  v.description("The person's address."),
                  v.metadata({
                    examples: [
                      {
                        city: 'New York',
                        line1: '33 Liberty Street',
                        line2: null,
                        state: 'NY',
                        zip: '10045',
                      },
                    ],
                  }),
                ),
                date_of_birth: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description("The person's date of birth in YYYY-MM-DD format."),
                ),
                identification: v.pipe(
                  v.object({
                    method: v.pipe(
                      v.picklist([
                        'social_security_number',
                        'individual_taxpayer_identification_number',
                        'passport',
                        'drivers_license',
                        'other',
                      ]),
                      v.description(
                        "A method that can be used to verify the individual's identity.",
                      ),
                    ),
                    number_last4: v.pipe(
                      v.string(),
                      v.description(
                        "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                      ),
                    ),
                  }),
                  v.description("A means of verifying the person's identity."),
                ),
                name: v.pipe(v.string(), v.description("The person's legal name.")),
              }),
            ),
            v.description(
              'The grantor of the trust. Will be present if the `category` is `revocable`.',
            ),
          ),
          name: v.pipe(v.string(), v.description("The trust's name")),
          tax_identifier: v.pipe(
            v.nullable(v.string()),
            v.description('The Employer Identification Number (EIN) of the trust itself.'),
          ),
          trustees: v.pipe(
            v.array(
              v.object({
                individual: v.pipe(
                  v.nullable(
                    v.object({
                      address: v.pipe(
                        v.object({
                          city: v.pipe(v.string(), v.description('The city of the address.')),
                          line1: v.pipe(
                            v.string(),
                            v.description('The first line of the address.'),
                          ),
                          line2: v.pipe(
                            v.nullable(v.string()),
                            v.description('The second line of the address.'),
                          ),
                          state: v.pipe(
                            v.string(),
                            v.description(
                              'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                            ),
                          ),
                          zip: v.pipe(v.string(), v.description('The ZIP code of the address.')),
                        }),
                        v.description("The person's address."),
                        v.metadata({
                          examples: [
                            {
                              city: 'New York',
                              line1: '33 Liberty Street',
                              line2: null,
                              state: 'NY',
                              zip: '10045',
                            },
                          ],
                        }),
                      ),
                      date_of_birth: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description("The person's date of birth in YYYY-MM-DD format."),
                      ),
                      identification: v.pipe(
                        v.object({
                          method: v.pipe(
                            v.picklist([
                              'social_security_number',
                              'individual_taxpayer_identification_number',
                              'passport',
                              'drivers_license',
                              'other',
                            ]),
                            v.description(
                              "A method that can be used to verify the individual's identity.",
                            ),
                          ),
                          number_last4: v.pipe(
                            v.string(),
                            v.description(
                              "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                            ),
                          ),
                        }),
                        v.description("A means of verifying the person's identity."),
                      ),
                      name: v.pipe(v.string(), v.description("The person's legal name.")),
                    }),
                  ),
                  v.description(
                    "The individual trustee of the trust. Will be present if the trustee's `structure` is equal to `individual`.",
                  ),
                ),
                structure: v.pipe(
                  v.literal('individual'),
                  v.description(
                    'The structure of the trustee. Will always be equal to `individual`.',
                  ),
                ),
              }),
            ),
            v.description('The trustees of the trust.'),
          ),
        }),
      ),
      v.description(
        'Details of the trust entity. Will be present if `structure` is equal to `trust`.',
      ),
    ),
    type: v.pipe(
      v.literal('entity'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `entity`.",
      ),
    ),
  }),
  v.description(
    'Entities are the legal entities that own accounts. They can be people, corporations, partnerships, or trusts.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const EntityListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(EntitySchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Entity objects'),
  v.metadata({
    examples: [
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
  }),
)

export type EntityList = v.InferOutput<typeof EntityListSchema>

export const ErrorSchema = v.union([
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(404),
    title: v.string(),
    type: v.literal('api_method_not_found_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(403),
    title: v.string(),
    type: v.literal('environment_mismatch_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(409),
    title: v.string(),
    type: v.literal('idempotency_conflict_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(422),
    title: v.string(),
    type: v.literal('idempotency_unprocessable_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(403),
    title: v.string(),
    type: v.literal('insufficient_permissions_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(500),
    title: v.string(),
    type: v.literal('internal_server_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(401),
    title: v.string(),
    type: v.literal('invalid_api_key_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(409),
    title: v.string(),
    type: v.literal('invalid_operation_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    errors: v.optional(
      v.pipe(
        v.array(v.partial(v.object({}))),
        v.description('All errors related to parsing the request parameters.'),
      ),
    ),
    status: v.literal(400),
    title: v.string(),
    type: v.literal('invalid_parameters_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(400),
    title: v.string(),
    type: v.literal('malformed_request_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(404),
    title: v.string(),
    type: v.literal('object_not_found_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    status: v.literal(403),
    title: v.string(),
    type: v.literal('private_feature_error'),
  }),
  v.object({
    detail: v.nullable(v.string()),
    retry_after: v.optional(v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description(''))),
    status: v.literal(429),
    title: v.string(),
    type: v.literal('rate_limited_error'),
  }),
])

export type Error = v.InferOutput<typeof ErrorSchema>

export const EventSchema = v.pipe(
  v.object({
    associated_object_id: v.pipe(
      v.string(),
      v.description('The identifier of the object that generated this Event.'),
    ),
    associated_object_type: v.pipe(
      v.string(),
      v.description('The type of the object that generated this Event.'),
    ),
    category: v.pipe(
      v.picklist([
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
      v.description(
        'The category of the Event. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the Event was created.'),
    ),
    id: v.pipe(v.string(), v.description('The Event identifier.')),
    type: v.pipe(
      v.literal('event'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `event`.",
      ),
    ),
  }),
  v.description(
    'Events are records of things that happened to objects in the API. They also result in webhooks being generated.',
  ),
  v.metadata({
    examples: [
      {
        associated_object_id: 'account_in71c4amph0vgo2qllky',
        associated_object_type: 'account',
        category: 'account.created',
        created_at: '2020-01-31T23:59:59Z',
        id: 'event_001dzz0r20rzr4zrhrr1364hy80',
        type: 'event',
      },
    ],
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(EventSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Event objects'),
  v.metadata({
    examples: [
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
  }),
)

export type EventList = v.InferOutput<typeof EventListSchema>

export const EventSubscriptionSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the event subscription was created.'),
    ),
    id: v.pipe(v.string(), v.description('The event subscription identifier.')),
    selected_event_category: v.pipe(
      v.nullable(
        v.picklist([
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
      v.description(
        'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
      ),
    ),
    shared_secret: v.pipe(v.string(), v.description('The key that will be used to sign webhooks.')),
    status: v.pipe(
      v.picklist(['active', 'disabled', 'deleted', 'requires_attention']),
      v.description("This indicates if we'll send notifications to this subscription."),
    ),
    type: v.pipe(
      v.literal('event_subscription'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `event_subscription`.",
      ),
    ),
    url: v.pipe(v.string(), v.description("The webhook url where we'll send notifications.")),
  }),
  v.description(
    'Webhooks are event notifications we send to you by HTTPS POST requests. Event Subscriptions are how you configure your application to listen for them. You can create an Event Subscription through your [developer dashboard](https://dashboard.increase.com/developers/webhooks) or the API. For more information, see our [webhooks guide](https://increase.com/documentation/webhooks).',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type EventSubscription = v.InferOutput<typeof EventSubscriptionSchema>

export const EventSubscriptionListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(EventSubscriptionSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Event Subscription objects'),
  v.metadata({
    examples: [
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
  }),
)

export type EventSubscriptionList = v.InferOutput<typeof EventSubscriptionListSchema>

export const ExternalAccountSchema = v.pipe(
  v.object({
    account_number: v.pipe(v.string(), v.description('The destination account number.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the External Account was created.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description("The External Account's description for display purposes."),
    ),
    funding: v.pipe(
      v.picklist(['checking', 'savings', 'other']),
      v.description('The type of the account to which the transfer will be sent.'),
    ),
    id: v.pipe(v.string(), v.description("The External Account's identifier.")),
    routing_number: v.pipe(
      v.string(),
      v.description("The American Bankers' Association (ABA) Routing Transit Number (RTN)."),
    ),
    status: v.pipe(
      v.picklist(['active', 'archived']),
      v.description("The External Account's status."),
    ),
    type: v.pipe(
      v.literal('external_account'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `external_account`.",
      ),
    ),
    verification_status: v.pipe(
      v.picklist(['unverified', 'pending', 'verified']),
      v.description('If you have verified ownership of the External Account.'),
    ),
  }),
  v.description(
    'External Accounts represent accounts at financial institutions other than Increase. You can use this API to store their details for reuse.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type ExternalAccount = v.InferOutput<typeof ExternalAccountSchema>

export const ExternalAccountListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(ExternalAccountSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of External Account objects'),
  v.metadata({
    examples: [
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
  }),
)

export type ExternalAccountList = v.InferOutput<typeof ExternalAccountListSchema>

export const FileSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the File was created.'),
    ),
    description: v.pipe(v.nullable(v.string()), v.description('A description of the File.')),
    direction: v.pipe(
      v.picklist(['to_increase', 'from_increase']),
      v.description('Whether the File was generated by Increase or by you and sent to Increase.'),
    ),
    download_url: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A URL from where the File can be downloaded at this point in time. The location of this URL may change over time.',
      ),
    ),
    filename: v.pipe(
      v.nullable(v.string()),
      v.description('The filename that was provided upon upload or generated by Increase.'),
    ),
    id: v.pipe(v.string(), v.description("The File's identifier.")),
    purpose: v.pipe(
      v.picklist([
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
      v.description(
        'What the File will be used for. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
      ),
    ),
    type: v.pipe(
      v.literal('file'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `file`.",
      ),
    ),
  }),
  v.description(
    "Files are objects that represent a file hosted on Increase's servers. The file may have been uploaded by you (for example, when uploading a check image) or it may have been created by Increase (for example, an autogenerated statement PDF).",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type File = v.InferOutput<typeof FileSchema>

export const FileListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(FileSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of File objects'),
  v.metadata({
    examples: [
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
  }),
)

export type FileList = v.InferOutput<typeof FileListSchema>

export const GroupSchema = v.pipe(
  v.object({
    ach_debit_status: v.pipe(
      v.picklist(['disabled', 'enabled']),
      v.description('If the Group is allowed to create ACH debits.'),
    ),
    activation_status: v.pipe(
      v.picklist(['unactivated', 'activated']),
      v.description('If the Group is activated or not.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Group was created.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The Group identifier.')),
    type: v.pipe(
      v.literal('group'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `group`.",
      ),
    ),
  }),
  v.description(
    'Groups represent organizations using Increase. You can retrieve information about your own organization via the API, or (more commonly) OAuth platforms can retrieve information about the organizations that have granted them access.',
  ),
  v.metadata({
    examples: [
      {
        ach_debit_status: 'disabled',
        activation_status: 'activated',
        created_at: '2020-01-31T23:59:59Z',
        id: 'group_1g4mhziu6kvrs3vz35um',
        type: 'group',
      },
    ],
  }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const InboundAchTransferReturnSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the Inbound ACH Transfer Return.')),
    inbound_ach_transfer_transaction_id: v.pipe(
      v.string(),
      v.description('The ID for the Transaction that is being returned.'),
    ),
    reason: v.pipe(
      v.picklist([
        'authorization_revoked_by_customer',
        'payment_stopped',
        'customer_advised_unauthorized_improper_ineligible_or_incomplete',
        'representative_payee_deceased_or_unable_to_continue_in_that_capacity',
        'beneficiary_or_account_holder_deceased',
        'credit_entry_refused_by_receiver',
        'duplicate_entry',
        'corporate_customer_advised_not_authorized',
      ]),
      v.description(
        'The reason why this transfer will be returned. This is sent to the initiating bank.',
      ),
    ),
    status: v.pipe(
      v.picklist(['pending_submitting', 'submitted']),
      v.description('The lifecycle status of the transfer.'),
    ),
    submission: v.pipe(
      v.nullable(
        v.object({
          submitted_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the ACH transfer return was sent to FedACH.'),
          ),
          trace_number: v.pipe(v.string(), v.description('The trace number for the submission.')),
        }),
      ),
      v.description(
        'After the return is submitted to FedACH, this will contain supplemental details.',
      ),
      v.metadata({
        examples: [{ submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' }],
      }),
    ),
    transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID for the transaction refunding the transfer.'),
    ),
    type: v.pipe(
      v.literal('inbound_ach_transfer_return'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_return`.",
      ),
    ),
  }),
  v.description(
    "If unauthorized activity occurs via ACH, you can create an Inbound ACH Transfer Return and we'll reverse the transaction. You can create an Inbound ACH Transfer return the first two days after receiving an Inbound ACH Transfer.",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type InboundAchTransferReturn = v.InferOutput<typeof InboundAchTransferReturnSchema>

export const InboundAchTransferReturnListSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(InboundAchTransferReturnSchema),
      v.description('The contents of the list.'),
    ),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Inbound ACH Transfer Return objects'),
  v.metadata({
    examples: [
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
  }),
)

export type InboundAchTransferReturnList = v.InferOutput<typeof InboundAchTransferReturnListSchema>

export const InboundAchTransferSimulationResultSchema = v.pipe(
  v.object({
    declined_transaction: v.pipe(
      v.nullable(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.description('The identifier for the Account the Declined Transaction belongs to.'),
          ),
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
            ),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
            ),
          ),
          currency: v.pipe(
            v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
            v.description(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description('This is the description the vendor provides.'),
          ),
          id: v.pipe(v.string(), v.description('The Declined Transaction identifier.')),
          route_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
            ),
          ),
          route_type: v.pipe(
            v.nullable(v.string()),
            v.description('The type of the route this Declined Transaction came through.'),
          ),
          source: v.pipe(
            v.object({
              ach_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    originator_company_descriptive_date: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_company_discretionary_data: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_company_id: v.pipe(v.string(), v.description('')),
                    originator_company_name: v.pipe(v.string(), v.description('')),
                    reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the ACH transfer was declined.'),
                    ),
                    receiver_id_number: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_name: v.pipe(v.nullable(v.string()), v.description('')),
                    trace_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      ),
                    ),
                    digital_wallet_token_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(
                      v.string(),
                      v.description(
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_category_code: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_city: v.pipe(
                      v.nullable(v.string()),
                      v.description('The city the merchant resides in.'),
                    ),
                    merchant_country: v.pipe(
                      v.nullable(v.string()),
                      v.description('The country the merchant resides in.'),
                    ),
                    merchant_descriptor: v.pipe(
                      v.string(),
                      v.description(
                        'The merchant descriptor of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_state: v.pipe(
                      v.nullable(v.string()),
                      v.description('The state the merchant resides in.'),
                    ),
                    network: v.pipe(
                      v.literal('visa'),
                      v.description('The payment network used to process this card authorization'),
                    ),
                    network_details: v.pipe(
                      v.object({
                        visa: v.pipe(
                          v.object({
                            electronic_commerce_indicator: v.pipe(
                              v.nullable(
                                v.picklist([
                                  'mail_phone_order',
                                  'recurring',
                                  'installment',
                                  'unknown_mail_phone_order',
                                  'secure_electronic_commerce',
                                  'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  'non_authenticated_security_transaction',
                                  'non_secure_transaction',
                                ]),
                              ),
                              v.description(
                                "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                              ),
                            ),
                            point_of_service_entry_mode: v.pipe(
                              v.nullable(
                                v.picklist([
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
                              ),
                              v.description(
                                "The method used to enter the cardholder's primary account number and card expiration date",
                              ),
                            ),
                          }),
                          v.description('Fields specific to the `visa` network'),
                        ),
                      }),
                      v.description('Fields specific to the `network`'),
                    ),
                    real_time_decision_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      ),
                    ),
                    reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the transaction was declined.'),
                    ),
                  }),
                ),
                v.description(
                  'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_route_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(v.string(), v.description('')),
                    merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_country: v.pipe(v.string(), v.description('')),
                    merchant_descriptor: v.pipe(v.string(), v.description('')),
                    merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                  }),
                ),
                v.description(
                  'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              category: v.pipe(
                v.picklist([
                  'ach_decline',
                  'card_decline',
                  'check_decline',
                  'inbound_real_time_payments_transfer_decline',
                  'international_ach_decline',
                  'card_route_decline',
                  'other',
                ]),
                v.description(
                  'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                ),
              ),
              check_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    auxiliary_on_us: v.pipe(v.nullable(v.string()), v.description('')),
                    reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the check was declined.'),
                    ),
                  }),
                ),
                v.description(
                  'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                ),
                v.metadata({
                  examples: [
                    { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
                  ],
                }),
              ),
              inbound_real_time_payments_transfer_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    creditor_name: v.pipe(
                      v.string(),
                      v.description(
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      ),
                    ),
                    debtor_account_number: v.pipe(
                      v.string(),
                      v.description('The account number of the account that sent the transfer.'),
                    ),
                    debtor_name: v.pipe(
                      v.string(),
                      v.description('The name provided by the sender of the transfer.'),
                    ),
                    debtor_routing_number: v.pipe(
                      v.string(),
                      v.description('The routing number of the account that sent the transfer.'),
                    ),
                    reason: v.pipe(
                      v.picklist([
                        'account_number_canceled',
                        'account_number_disabled',
                        'group_locked',
                        'entity_not_active',
                        'real_time_payments_not_enabled',
                      ]),
                      v.description('Why the transfer was declined.'),
                    ),
                    remittance_information: v.pipe(
                      v.nullable(v.string()),
                      v.description('Additional information included with the transfer.'),
                    ),
                    transaction_identification: v.pipe(
                      v.string(),
                      v.description(
                        'The Real Time Payments network identification of the declined transfer.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              international_ach_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    destination_country_code: v.pipe(v.string(), v.description('')),
                    destination_currency_code: v.pipe(v.string(), v.description('')),
                    foreign_exchange_indicator: v.pipe(v.string(), v.description('')),
                    foreign_exchange_reference: v.pipe(v.nullable(v.string()), v.description('')),
                    foreign_exchange_reference_indicator: v.pipe(v.string(), v.description('')),
                    foreign_payment_amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                    ),
                    foreign_trace_number: v.pipe(v.nullable(v.string()), v.description('')),
                    international_transaction_type_code: v.pipe(v.string(), v.description('')),
                    originating_currency_code: v.pipe(v.string(), v.description('')),
                    originating_depository_financial_institution_branch_country: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_id: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_id_qualifier: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_name: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originator_city: v.pipe(v.string(), v.description('')),
                    originator_company_entry_description: v.pipe(v.string(), v.description('')),
                    originator_country: v.pipe(v.string(), v.description('')),
                    originator_identification: v.pipe(v.string(), v.description('')),
                    originator_name: v.pipe(v.string(), v.description('')),
                    originator_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_street_address: v.pipe(v.string(), v.description('')),
                    payment_related_information: v.pipe(v.nullable(v.string()), v.description('')),
                    payment_related_information2: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_city: v.pipe(v.string(), v.description('')),
                    receiver_country: v.pipe(v.string(), v.description('')),
                    receiver_identification_number: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    receiver_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_street_address: v.pipe(v.string(), v.description('')),
                    receiving_company_or_individual_name: v.pipe(v.string(), v.description('')),
                    receiving_depository_financial_institution_country: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_id: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_id_qualifier: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_name: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    trace_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
            }),
            v.description(
              "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
            ),
            v.metadata({
              examples: [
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
          ),
          type: v.pipe(
            v.literal('declined_transaction'),
            v.description(
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
            ),
          ),
        }),
      ),
      v.description(
        "If the ACH Transfer attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: inbound_ach_transfer`.",
      ),
      v.metadata({
        examples: [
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
    ),
    transaction: v.pipe(
      v.nullable(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.description('The identifier for the Account the Transaction belongs to.'),
          ),
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
            ),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
            ),
          ),
          currency: v.pipe(
            v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
            v.description(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
            ),
          ),
          id: v.pipe(v.string(), v.description('The Transaction identifier.')),
          route_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
            ),
          ),
          route_type: v.pipe(
            v.nullable(v.string()),
            v.description('The type of the route this Transaction came through.'),
          ),
          source: v.pipe(
            v.object({
              account_transfer_intention: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      ),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.description('The description you chose to give the transfer.'),
                    ),
                    destination_account_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Account to where the Account Transfer was sent.',
                      ),
                    ),
                    source_account_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Account from where the Account Transfer was sent.',
                      ),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Account Transfer that led to this Pending Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              ach_check_conversion: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    file_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the File containing an image of the returned check.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                ),
                v.metadata({ examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }] }),
              ),
              ach_check_conversion_return: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    return_reason_code: v.pipe(
                      v.string(),
                      v.description('Why the transfer was returned.'),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                ),
                v.metadata({ examples: [{ amount: 100, return_reason_code: '' }] }),
              ),
              ach_transfer_intention: v.pipe(
                v.nullable(
                  v.object({
                    account_number: v.pipe(v.string(), v.description('')),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    routing_number: v.pipe(v.string(), v.description('')),
                    statement_descriptor: v.pipe(v.string(), v.description('')),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the ACH Transfer that led to this Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
                ),
                v.metadata({
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      routing_number: '101050001',
                      statement_descriptor: 'Frederick S. Holmes',
                      transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                    },
                  ],
                }),
              ),
              ach_transfer_rejection: v.pipe(
                v.nullable(
                  v.object({
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the ACH Transfer that led to this Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                ),
                v.metadata({
                  examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
                }),
              ),
              ach_transfer_return: v.pipe(
                v.nullable(
                  v.object({
                    created_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                      ),
                    ),
                    return_reason_code: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the ACH Transfer was returned.'),
                    ),
                    transaction_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Tranasaction associated with this return.',
                      ),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the ACH Transfer associated with this return.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
                ),
                v.metadata({
                  examples: [
                    {
                      created_at: '2020-01-31T23:59:59Z',
                      return_reason_code: 'insufficient_fund',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                    },
                  ],
                }),
              ),
              card_dispute_acceptance: v.pipe(
                v.nullable(
                  v.object({
                    accepted_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                      ),
                    ),
                    card_dispute_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the Card Dispute that was accepted.'),
                    ),
                    transaction_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier of the Transaction that was created to return the disputed funds to your account.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                ),
                v.metadata({
                  examples: [
                    {
                      accepted_at: '2020-01-31T23:59:59Z',
                      card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                  ],
                }),
              ),
              card_refund: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    card_settlement_transaction_id: v.pipe(
                      v.nullable(v.string()),
                      v.description('The identifier for the Transaction this refunds, if any.'),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    type: v.pipe(
                      v.literal('card_refund'),
                      v.description(
                        "A constant representing the object's type. For this resource it will always be `card_refund`.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
                ),
                v.metadata({
                  examples: [
                    {
                      amount: 100,
                      card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      currency: 'USD',
                      type: 'card_refund',
                    },
                  ],
                }),
              ),
              card_route_refund: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(v.string(), v.description('')),
                    merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_country: v.pipe(v.string(), v.description('')),
                    merchant_descriptor: v.pipe(v.string(), v.description('')),
                    merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                  }),
                ),
                v.description(
                  'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_route_settlement: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(v.string(), v.description('')),
                    merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_country: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_descriptor: v.pipe(v.string(), v.description('')),
                    merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                  }),
                ),
                v.description(
                  'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_settlement: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                      ),
                    ),
                    merchant_category_code: v.pipe(v.string(), v.description('')),
                    merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_country: v.pipe(v.string(), v.description('')),
                    merchant_name: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                    pending_transaction_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier of the Pending Transaction associated with this Transaction.',
                      ),
                    ),
                    presentment_amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's presentment currency.",
                      ),
                    ),
                    presentment_currency: v.pipe(
                      v.string(),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                      ),
                    ),
                    type: v.pipe(
                      v.literal('card_settlement'),
                      v.description(
                        "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              category: v.pipe(
                v.picklist([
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
                v.description(
                  'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                ),
              ),
              check_deposit_acceptance: v.pipe(
                v.nullable(
                  v.object({
                    account_number: v.pipe(
                      v.string(),
                      v.description('The account number printed on the check.'),
                    ),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    auxiliary_on_us: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                      ),
                    ),
                    check_deposit_id: v.pipe(
                      v.string(),
                      v.description('The ID of the Check Deposit that was accepted.'),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    routing_number: v.pipe(
                      v.string(),
                      v.description('The routing number printed on the check.'),
                    ),
                    serial_number: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              check_deposit_return: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    check_deposit_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the Check Deposit that was returned.'),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    return_reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description(''),
                    ),
                    returned_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                      ),
                    ),
                    transaction_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the transaction that reversed the original check deposit transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              check_transfer_intention: v.pipe(
                v.nullable(
                  v.object({
                    address_city: v.pipe(
                      v.string(),
                      v.description("The city of the check's destination."),
                    ),
                    address_line1: v.pipe(
                      v.string(),
                      v.description("The street address of the check's destination."),
                    ),
                    address_line2: v.pipe(
                      v.nullable(v.string()),
                      v.description("The second line of the address of the check's destination."),
                    ),
                    address_state: v.pipe(
                      v.string(),
                      v.description("The state of the check's destination."),
                    ),
                    address_zip: v.pipe(
                      v.string(),
                      v.description("The postal code of the check's destination."),
                    ),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The transfer amount in USD cents.'),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                      ),
                    ),
                    recipient_name: v.pipe(
                      v.string(),
                      v.description('The name that will be printed on the check.'),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Check Transfer with which this is associated.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              check_transfer_rejection: v.pipe(
                v.nullable(
                  v.object({
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Check Transfer that led to this Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                ),
                v.metadata({ examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }] }),
              ),
              check_transfer_return: v.pipe(
                v.nullable(
                  v.object({
                    file_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'If available, a document with additional information about the return.',
                      ),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the returned Check Transfer.'),
                    ),
                  }),
                ),
                v.description(
                  'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                ),
                v.metadata({
                  examples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
                }),
              ),
              check_transfer_stop_payment_request: v.pipe(
                v.nullable(
                  v.object({
                    requested_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The time the stop-payment was requested.'),
                    ),
                    transaction_id: v.pipe(
                      v.string(),
                      v.description('The transaction ID of the corresponding credit transaction.'),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description('The ID of the check transfer that was stopped.'),
                    ),
                    type: v.pipe(
                      v.literal('check_transfer_stop_payment_request'),
                      v.description(
                        "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
                ),
                v.metadata({
                  examples: [
                    {
                      requested_at: '2020-01-31T23:59:59Z',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                      type: 'check_transfer_stop_payment_request',
                    },
                  ],
                }),
              ),
              dispute_resolution: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    disputed_transaction_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the Transaction that was disputed.'),
                    ),
                  }),
                ),
                v.description(
                  'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                ),
                v.metadata({
                  examples: [
                    {
                      amount: 100,
                      currency: 'USD',
                      disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                  ],
                }),
              ),
              empyreal_cash_deposit: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    bag_id: v.pipe(v.string(), v.description('')),
                    deposit_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(''),
                    ),
                  }),
                ),
                v.description(
                  'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                ),
                v.metadata({
                  examples: [
                    { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
                  ],
                }),
              ),
              inbound_ach_transfer: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    originator_company_descriptive_date: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_company_discretionary_data: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_company_entry_description: v.pipe(v.string(), v.description('')),
                    originator_company_id: v.pipe(v.string(), v.description('')),
                    originator_company_name: v.pipe(v.string(), v.description('')),
                    receiver_id_number: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_name: v.pipe(v.nullable(v.string()), v.description('')),
                    trace_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_check: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    check_front_image_file_id: v.pipe(v.nullable(v.string()), v.description('')),
                    check_number: v.pipe(v.nullable(v.string()), v.description('')),
                    check_rear_image_file_id: v.pipe(v.nullable(v.string()), v.description('')),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
                ),
                v.metadata({
                  examples: [
                    {
                      amount: 100,
                      check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      check_number: '       00000123',
                      check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      currency: 'USD',
                    },
                  ],
                }),
              ),
              inbound_international_ach_transfer: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    destination_country_code: v.pipe(v.string(), v.description('')),
                    destination_currency_code: v.pipe(v.string(), v.description('')),
                    foreign_exchange_indicator: v.pipe(v.string(), v.description('')),
                    foreign_exchange_reference: v.pipe(v.nullable(v.string()), v.description('')),
                    foreign_exchange_reference_indicator: v.pipe(v.string(), v.description('')),
                    foreign_payment_amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                    ),
                    foreign_trace_number: v.pipe(v.nullable(v.string()), v.description('')),
                    international_transaction_type_code: v.pipe(v.string(), v.description('')),
                    originating_currency_code: v.pipe(v.string(), v.description('')),
                    originating_depository_financial_institution_branch_country: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_id: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_id_qualifier: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_name: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originator_city: v.pipe(v.string(), v.description('')),
                    originator_company_entry_description: v.pipe(v.string(), v.description('')),
                    originator_country: v.pipe(v.string(), v.description('')),
                    originator_identification: v.pipe(v.string(), v.description('')),
                    originator_name: v.pipe(v.string(), v.description('')),
                    originator_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_street_address: v.pipe(v.string(), v.description('')),
                    payment_related_information: v.pipe(v.nullable(v.string()), v.description('')),
                    payment_related_information2: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_city: v.pipe(v.string(), v.description('')),
                    receiver_country: v.pipe(v.string(), v.description('')),
                    receiver_identification_number: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    receiver_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_street_address: v.pipe(v.string(), v.description('')),
                    receiving_company_or_individual_name: v.pipe(v.string(), v.description('')),
                    receiving_depository_financial_institution_country: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_id: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_id_qualifier: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_name: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    trace_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_real_time_payments_transfer_confirmation: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    creditor_name: v.pipe(
                      v.string(),
                      v.description(
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      ),
                    ),
                    debtor_account_number: v.pipe(
                      v.string(),
                      v.description('The account number of the account that sent the transfer.'),
                    ),
                    debtor_name: v.pipe(
                      v.string(),
                      v.description('The name provided by the sender of the transfer.'),
                    ),
                    debtor_routing_number: v.pipe(
                      v.string(),
                      v.description('The routing number of the account that sent the transfer.'),
                    ),
                    remittance_information: v.pipe(
                      v.nullable(v.string()),
                      v.description('Additional information included with the transfer.'),
                    ),
                    transaction_identification: v.pipe(
                      v.string(),
                      v.description(
                        'The Real Time Payments network identification of the transfer',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_wire_drawdown_payment: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    beneficiary_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_name: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_reference: v.pipe(v.nullable(v.string()), v.description('')),
                    description: v.pipe(v.string(), v.description('')),
                    input_message_accountability_data: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_name: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_to_beneficiary_information: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_wire_drawdown_payment_reversal: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The amount that was reversed.'),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.description('The description on the reversal message from Fedwire.'),
                    ),
                    input_cycle_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description('The Fedwire cycle date for the wire reversal.'),
                    ),
                    input_message_accountability_data: v.pipe(
                      v.string(),
                      v.description('The Fedwire transaction identifier.'),
                    ),
                    input_sequence_number: v.pipe(
                      v.string(),
                      v.description('The Fedwire sequence number.'),
                    ),
                    input_source: v.pipe(
                      v.string(),
                      v.description('The Fedwire input source identifier.'),
                    ),
                    previous_message_input_cycle_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description(
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_message_accountability_data: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_sequence_number: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_source: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_wire_reversal: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The amount that was reversed.'),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.description('The description on the reversal message from Fedwire.'),
                    ),
                    financial_institution_to_financial_institution_information: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Additional financial institution information included in the wire reversal.',
                      ),
                    ),
                    input_cycle_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description('The Fedwire cycle date for the wire reversal.'),
                    ),
                    input_message_accountability_data: v.pipe(
                      v.string(),
                      v.description('The Fedwire transaction identifier.'),
                    ),
                    input_sequence_number: v.pipe(
                      v.string(),
                      v.description('The Fedwire sequence number.'),
                    ),
                    input_source: v.pipe(
                      v.string(),
                      v.description('The Fedwire input source identifier.'),
                    ),
                    previous_message_input_cycle_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description(
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_message_accountability_data: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_sequence_number: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_source: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                      ),
                    ),
                    receiver_financial_institution_information: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Information included in the wire reversal for the receiving financial institution.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_wire_transfer: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    beneficiary_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_name: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_reference: v.pipe(v.nullable(v.string()), v.description('')),
                    description: v.pipe(v.string(), v.description('')),
                    input_message_accountability_data: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_name: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_to_beneficiary_information: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_to_beneficiary_information_line1: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_to_beneficiary_information_line2: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_to_beneficiary_information_line3: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_to_beneficiary_information_line4: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              interest_payment: v.pipe(
                v.nullable(
                  v.object({
                    accrued_on_account_id: v.pipe(
                      v.nullable(v.string()),
                      v.description('The account on which the interest was accrued.'),
                    ),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      ),
                    ),
                    period_end: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The end of the period for which this transaction paid interest.',
                      ),
                    ),
                    period_start: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The start of the period for which this transaction paid interest.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
                ),
                v.metadata({
                  examples: [
                    {
                      accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                      amount: 100,
                      currency: 'USD',
                      period_end: '2023-03-31T23:59:59Z',
                      period_start: '2023-03-01T00:00:00Z',
                    },
                  ],
                }),
              ),
              internal_source: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      ),
                    ),
                    reason: v.pipe(
                      v.picklist([
                        'bank_migration',
                        'cashback',
                        'empyreal_adjustment',
                        'error',
                        'error_correction',
                        'fees',
                        'interest',
                        'sample_funds',
                        'sample_funds_return',
                      ]),
                      v.description(''),
                    ),
                  }),
                ),
                v.description(
                  'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                ),
                v.metadata({
                  examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
                }),
              ),
              sample_funds: v.pipe(
                v.nullable(
                  v.object({
                    originator: v.pipe(
                      v.string(),
                      v.description('Where the sample funds came from.'),
                    ),
                  }),
                ),
                v.description(
                  'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                ),
                v.metadata({ examples: [{ originator: 'dashboard' }] }),
              ),
              wire_drawdown_payment_intention: v.pipe(
                v.nullable(
                  v.object({
                    account_number: v.pipe(v.string(), v.description('')),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The transfer amount in USD cents.'),
                    ),
                    message_to_recipient: v.pipe(v.string(), v.description('')),
                    routing_number: v.pipe(v.string(), v.description('')),
                    transfer_id: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
                ),
                v.metadata({
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                  ],
                }),
              ),
              wire_drawdown_payment_rejection: v.pipe(
                v.nullable(v.object({ transfer_id: v.pipe(v.string(), v.description('')) })),
                v.description(
                  'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                ),
                v.metadata({ examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }] }),
              ),
              wire_transfer_intention: v.pipe(
                v.nullable(
                  v.object({
                    account_number: v.pipe(
                      v.string(),
                      v.description('The destination account number.'),
                    ),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The transfer amount in USD cents.'),
                    ),
                    message_to_recipient: v.pipe(
                      v.string(),
                      v.description(
                        "The message that will show on the recipient's bank statement.",
                      ),
                    ),
                    routing_number: v.pipe(
                      v.string(),
                      v.description(
                        "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                      ),
                    ),
                    transfer_id: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
                ),
                v.metadata({
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                  ],
                }),
              ),
              wire_transfer_rejection: v.pipe(
                v.nullable(v.object({ transfer_id: v.pipe(v.string(), v.description('')) })),
                v.description(
                  'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                ),
                v.metadata({ examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }] }),
              ),
            }),
            v.description(
              'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
            ),
            v.metadata({
              examples: [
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
          ),
          type: v.pipe(
            v.literal('transaction'),
            v.description(
              "A constant representing the object's type. For this resource it will always be `transaction`.",
            ),
          ),
        }),
      ),
      v.description(
        "If the ACH Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_ach_transfer`.",
      ),
      v.metadata({
        examples: [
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
    ),
    type: v.pipe(
      v.literal('inbound_ach_transfer_simulation_result'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_simulation_result`.",
      ),
    ),
  }),
  v.description('The results of an inbound ACH Transfer simulation.'),
  v.metadata({
    examples: [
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
  }),
)

export type InboundAchTransferSimulationResult = v.InferOutput<
  typeof InboundAchTransferSimulationResultSchema
>

export const InboundCardAuthorizationSimulationResultSchema = v.pipe(
  v.object({
    declined_transaction: v.pipe(
      v.nullable(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.description('The identifier for the Account the Declined Transaction belongs to.'),
          ),
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
            ),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
            ),
          ),
          currency: v.pipe(
            v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
            v.description(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description('This is the description the vendor provides.'),
          ),
          id: v.pipe(v.string(), v.description('The Declined Transaction identifier.')),
          route_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
            ),
          ),
          route_type: v.pipe(
            v.nullable(v.string()),
            v.description('The type of the route this Declined Transaction came through.'),
          ),
          source: v.pipe(
            v.object({
              ach_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    originator_company_descriptive_date: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_company_discretionary_data: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_company_id: v.pipe(v.string(), v.description('')),
                    originator_company_name: v.pipe(v.string(), v.description('')),
                    reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the ACH transfer was declined.'),
                    ),
                    receiver_id_number: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_name: v.pipe(v.nullable(v.string()), v.description('')),
                    trace_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      ),
                    ),
                    digital_wallet_token_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(
                      v.string(),
                      v.description(
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_category_code: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_city: v.pipe(
                      v.nullable(v.string()),
                      v.description('The city the merchant resides in.'),
                    ),
                    merchant_country: v.pipe(
                      v.nullable(v.string()),
                      v.description('The country the merchant resides in.'),
                    ),
                    merchant_descriptor: v.pipe(
                      v.string(),
                      v.description(
                        'The merchant descriptor of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_state: v.pipe(
                      v.nullable(v.string()),
                      v.description('The state the merchant resides in.'),
                    ),
                    network: v.pipe(
                      v.literal('visa'),
                      v.description('The payment network used to process this card authorization'),
                    ),
                    network_details: v.pipe(
                      v.object({
                        visa: v.pipe(
                          v.object({
                            electronic_commerce_indicator: v.pipe(
                              v.nullable(
                                v.picklist([
                                  'mail_phone_order',
                                  'recurring',
                                  'installment',
                                  'unknown_mail_phone_order',
                                  'secure_electronic_commerce',
                                  'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  'non_authenticated_security_transaction',
                                  'non_secure_transaction',
                                ]),
                              ),
                              v.description(
                                "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                              ),
                            ),
                            point_of_service_entry_mode: v.pipe(
                              v.nullable(
                                v.picklist([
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
                              ),
                              v.description(
                                "The method used to enter the cardholder's primary account number and card expiration date",
                              ),
                            ),
                          }),
                          v.description('Fields specific to the `visa` network'),
                        ),
                      }),
                      v.description('Fields specific to the `network`'),
                    ),
                    real_time_decision_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      ),
                    ),
                    reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the transaction was declined.'),
                    ),
                  }),
                ),
                v.description(
                  'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_route_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(v.string(), v.description('')),
                    merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_country: v.pipe(v.string(), v.description('')),
                    merchant_descriptor: v.pipe(v.string(), v.description('')),
                    merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                  }),
                ),
                v.description(
                  'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              category: v.pipe(
                v.picklist([
                  'ach_decline',
                  'card_decline',
                  'check_decline',
                  'inbound_real_time_payments_transfer_decline',
                  'international_ach_decline',
                  'card_route_decline',
                  'other',
                ]),
                v.description(
                  'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                ),
              ),
              check_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    auxiliary_on_us: v.pipe(v.nullable(v.string()), v.description('')),
                    reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the check was declined.'),
                    ),
                  }),
                ),
                v.description(
                  'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                ),
                v.metadata({
                  examples: [
                    { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
                  ],
                }),
              ),
              inbound_real_time_payments_transfer_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    creditor_name: v.pipe(
                      v.string(),
                      v.description(
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      ),
                    ),
                    debtor_account_number: v.pipe(
                      v.string(),
                      v.description('The account number of the account that sent the transfer.'),
                    ),
                    debtor_name: v.pipe(
                      v.string(),
                      v.description('The name provided by the sender of the transfer.'),
                    ),
                    debtor_routing_number: v.pipe(
                      v.string(),
                      v.description('The routing number of the account that sent the transfer.'),
                    ),
                    reason: v.pipe(
                      v.picklist([
                        'account_number_canceled',
                        'account_number_disabled',
                        'group_locked',
                        'entity_not_active',
                        'real_time_payments_not_enabled',
                      ]),
                      v.description('Why the transfer was declined.'),
                    ),
                    remittance_information: v.pipe(
                      v.nullable(v.string()),
                      v.description('Additional information included with the transfer.'),
                    ),
                    transaction_identification: v.pipe(
                      v.string(),
                      v.description(
                        'The Real Time Payments network identification of the declined transfer.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              international_ach_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    destination_country_code: v.pipe(v.string(), v.description('')),
                    destination_currency_code: v.pipe(v.string(), v.description('')),
                    foreign_exchange_indicator: v.pipe(v.string(), v.description('')),
                    foreign_exchange_reference: v.pipe(v.nullable(v.string()), v.description('')),
                    foreign_exchange_reference_indicator: v.pipe(v.string(), v.description('')),
                    foreign_payment_amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                    ),
                    foreign_trace_number: v.pipe(v.nullable(v.string()), v.description('')),
                    international_transaction_type_code: v.pipe(v.string(), v.description('')),
                    originating_currency_code: v.pipe(v.string(), v.description('')),
                    originating_depository_financial_institution_branch_country: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_id: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_id_qualifier: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_name: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originator_city: v.pipe(v.string(), v.description('')),
                    originator_company_entry_description: v.pipe(v.string(), v.description('')),
                    originator_country: v.pipe(v.string(), v.description('')),
                    originator_identification: v.pipe(v.string(), v.description('')),
                    originator_name: v.pipe(v.string(), v.description('')),
                    originator_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_street_address: v.pipe(v.string(), v.description('')),
                    payment_related_information: v.pipe(v.nullable(v.string()), v.description('')),
                    payment_related_information2: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_city: v.pipe(v.string(), v.description('')),
                    receiver_country: v.pipe(v.string(), v.description('')),
                    receiver_identification_number: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    receiver_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_street_address: v.pipe(v.string(), v.description('')),
                    receiving_company_or_individual_name: v.pipe(v.string(), v.description('')),
                    receiving_depository_financial_institution_country: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_id: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_id_qualifier: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_name: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    trace_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
            }),
            v.description(
              "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
            ),
            v.metadata({
              examples: [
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
          ),
          type: v.pipe(
            v.literal('declined_transaction'),
            v.description(
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
            ),
          ),
        }),
      ),
      v.description(
        "If the authorization attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: card_decline`.",
      ),
      v.metadata({
        examples: [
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
    ),
    pending_transaction: v.pipe(
      v.nullable(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.description('The identifier for the account this Pending Transaction belongs to.'),
          ),
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
            ),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
            ),
          ),
          currency: v.pipe(
            v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
            v.description(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
            ),
          ),
          id: v.pipe(v.string(), v.description('The Pending Transaction identifier.')),
          route_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
            ),
          ),
          route_type: v.pipe(
            v.nullable(v.string()),
            v.description('The type of the route this Pending Transaction came through.'),
          ),
          source: v.pipe(
            v.object({
              account_transfer_instruction: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      ),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Account Transfer that led to this Pending Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
                ),
                v.metadata({
                  examples: [
                    {
                      amount: 100,
                      currency: 'USD',
                      transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                    },
                  ],
                }),
              ),
              ach_transfer_instruction: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the ACH Transfer that led to this Pending Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
                ),
                v.metadata({
                  examples: [{ amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' }],
                }),
              ),
              card_authorization: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    digital_wallet_token_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(
                      v.string(),
                      v.description(
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_category_code: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_city: v.pipe(
                      v.nullable(v.string()),
                      v.description('The city the merchant resides in.'),
                    ),
                    merchant_country: v.pipe(
                      v.nullable(v.string()),
                      v.description('The country the merchant resides in.'),
                    ),
                    merchant_descriptor: v.pipe(
                      v.string(),
                      v.description(
                        'The merchant descriptor of the merchant the card is transacting with.',
                      ),
                    ),
                    network: v.pipe(
                      v.literal('visa'),
                      v.description('The payment network used to process this card authorization'),
                    ),
                    network_details: v.pipe(
                      v.object({
                        visa: v.pipe(
                          v.object({
                            electronic_commerce_indicator: v.pipe(
                              v.nullable(
                                v.picklist([
                                  'mail_phone_order',
                                  'recurring',
                                  'installment',
                                  'unknown_mail_phone_order',
                                  'secure_electronic_commerce',
                                  'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  'non_authenticated_security_transaction',
                                  'non_secure_transaction',
                                ]),
                              ),
                              v.description(
                                "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                              ),
                            ),
                            point_of_service_entry_mode: v.pipe(
                              v.nullable(
                                v.picklist([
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
                              ),
                              v.description(
                                "The method used to enter the cardholder's primary account number and card expiration date",
                              ),
                            ),
                          }),
                          v.description('Fields specific to the `visa` network'),
                        ),
                      }),
                      v.description('Fields specific to the `network`'),
                    ),
                    real_time_decision_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_authorization`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_route_authorization: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(v.string(), v.description('')),
                    merchant_category_code: v.pipe(v.string(), v.description('')),
                    merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_country: v.pipe(v.string(), v.description('')),
                    merchant_descriptor: v.pipe(v.string(), v.description('')),
                    merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                  }),
                ),
                v.description(
                  'A Deprecated Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_route_authorization`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              category: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                ),
              ),
              check_deposit_instruction: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    back_image_file_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier of the File containing the image of the back of the check that was deposited.',
                      ),
                    ),
                    check_deposit_id: v.pipe(
                      v.nullable(v.string()),
                      v.description('The identifier of the Check Deposit.'),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    front_image_file_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the File containing the image of the front of the check that was deposited.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Deposit Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_instruction`.',
                ),
                v.metadata({
                  examples: [
                    {
                      amount: 100,
                      back_image_file_id: 'file_26khfk98mzfz90a11oqx',
                      check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                      currency: 'USD',
                      front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                    },
                  ],
                }),
              ),
              check_transfer_instruction: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                      ),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Check Transfer that led to this Pending Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
                ),
                v.metadata({
                  examples: [
                    {
                      amount: 100,
                      currency: 'USD',
                      transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                    },
                  ],
                }),
              ),
              inbound_funds_hold: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    automatically_releases_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
                      ),
                    ),
                    held_transaction_id: v.pipe(
                      v.nullable(v.string()),
                      v.description('The ID of the Transaction for which funds were held.'),
                    ),
                    released_at: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description('When the hold was released (if it has been released).'),
                    ),
                    status: v.pipe(
                      v.picklist(['held', 'complete']),
                      v.description('The status of the hold.'),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Funds Hold object. This field will be present in the JSON response if and only if `category` is equal to `inbound_funds_hold`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              wire_drawdown_payment_instruction: v.pipe(
                v.nullable(
                  v.object({
                    account_number: v.pipe(v.string(), v.description('')),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    message_to_recipient: v.pipe(v.string(), v.description('')),
                    routing_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A Wire Drawdown Payment Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_instruction`.',
                ),
                v.metadata({
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                    },
                  ],
                }),
              ),
              wire_transfer_instruction: v.pipe(
                v.nullable(
                  v.object({
                    account_number: v.pipe(v.string(), v.description('')),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    message_to_recipient: v.pipe(v.string(), v.description('')),
                    routing_number: v.pipe(v.string(), v.description('')),
                    transfer_id: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A Wire Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_instruction`.',
                ),
                v.metadata({
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                  ],
                }),
              ),
            }),
            v.description(
              "This is an object giving more details on the network-level event that caused the Pending Transaction. For example, for a card transaction this lists the merchant's industry and location.",
            ),
            v.metadata({
              examples: [
                {
                  ach_transfer_instruction: {
                    amount: 100,
                    transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                  },
                  category: 'ach_transfer_instruction',
                },
              ],
            }),
          ),
          status: v.pipe(
            v.picklist(['pending', 'complete']),
            v.description(
              'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
            ),
          ),
          type: v.pipe(
            v.literal('pending_transaction'),
            v.description(
              "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
            ),
          ),
        }),
      ),
      v.description(
        "If the authorization attempt succeeds, this will contain the resulting Pending Transaction object. The Pending Transaction's `source` will be of `category: card_authorization`.",
      ),
      v.metadata({
        examples: [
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
    ),
    type: v.pipe(
      v.literal('inbound_card_authorization_simulation_result'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `inbound_card_authorization_simulation_result`.",
      ),
    ),
  }),
  v.description('The results of a Card Authorization simulation.'),
  v.metadata({
    examples: [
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
  }),
)

export type InboundCardAuthorizationSimulationResult = v.InferOutput<
  typeof InboundCardAuthorizationSimulationResultSchema
>

export const InboundDigitalWalletTokenRequestSimulationResultSchema = v.pipe(
  v.object({
    decline_reason: v.pipe(
      v.nullable(
        v.picklist([
          'card_not_active',
          'no_verification_method',
          'webhook_timed_out',
          'webhook_declined',
        ]),
      ),
      v.description(
        'If the simulated tokenization attempt was declined, this field contains details as to why.',
      ),
    ),
    digital_wallet_token_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If the simulated tokenization attempt was accepted, this field contains the id of the Digital Wallet Token that was created.',
      ),
    ),
    type: v.pipe(
      v.literal('inbound_digital_wallet_token_request_simulation_result'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `inbound_digital_wallet_token_request_simulation_result`.",
      ),
    ),
  }),
  v.description('The results of a Digital Wallet Token simulation.'),
  v.metadata({
    examples: [
      {
        decline_reason: null,
        digital_wallet_token_id: 'digital_wallet_token_izi62go3h51p369jrie0',
        type: 'inbound_digital_wallet_token_request_simulation_result',
      },
    ],
  }),
)

export type InboundDigitalWalletTokenRequestSimulationResult = v.InferOutput<
  typeof InboundDigitalWalletTokenRequestSimulationResultSchema
>

export const InboundRealTimePaymentsTransferSimulationResultSchema = v.pipe(
  v.object({
    declined_transaction: v.pipe(
      v.nullable(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.description('The identifier for the Account the Declined Transaction belongs to.'),
          ),
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
            ),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
            ),
          ),
          currency: v.pipe(
            v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
            v.description(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description('This is the description the vendor provides.'),
          ),
          id: v.pipe(v.string(), v.description('The Declined Transaction identifier.')),
          route_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
            ),
          ),
          route_type: v.pipe(
            v.nullable(v.string()),
            v.description('The type of the route this Declined Transaction came through.'),
          ),
          source: v.pipe(
            v.object({
              ach_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    originator_company_descriptive_date: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_company_discretionary_data: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_company_id: v.pipe(v.string(), v.description('')),
                    originator_company_name: v.pipe(v.string(), v.description('')),
                    reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the ACH transfer was declined.'),
                    ),
                    receiver_id_number: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_name: v.pipe(v.nullable(v.string()), v.description('')),
                    trace_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      ),
                    ),
                    digital_wallet_token_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(
                      v.string(),
                      v.description(
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_category_code: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_city: v.pipe(
                      v.nullable(v.string()),
                      v.description('The city the merchant resides in.'),
                    ),
                    merchant_country: v.pipe(
                      v.nullable(v.string()),
                      v.description('The country the merchant resides in.'),
                    ),
                    merchant_descriptor: v.pipe(
                      v.string(),
                      v.description(
                        'The merchant descriptor of the merchant the card is transacting with.',
                      ),
                    ),
                    merchant_state: v.pipe(
                      v.nullable(v.string()),
                      v.description('The state the merchant resides in.'),
                    ),
                    network: v.pipe(
                      v.literal('visa'),
                      v.description('The payment network used to process this card authorization'),
                    ),
                    network_details: v.pipe(
                      v.object({
                        visa: v.pipe(
                          v.object({
                            electronic_commerce_indicator: v.pipe(
                              v.nullable(
                                v.picklist([
                                  'mail_phone_order',
                                  'recurring',
                                  'installment',
                                  'unknown_mail_phone_order',
                                  'secure_electronic_commerce',
                                  'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  'non_authenticated_security_transaction',
                                  'non_secure_transaction',
                                ]),
                              ),
                              v.description(
                                "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                              ),
                            ),
                            point_of_service_entry_mode: v.pipe(
                              v.nullable(
                                v.picklist([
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
                              ),
                              v.description(
                                "The method used to enter the cardholder's primary account number and card expiration date",
                              ),
                            ),
                          }),
                          v.description('Fields specific to the `visa` network'),
                        ),
                      }),
                      v.description('Fields specific to the `network`'),
                    ),
                    real_time_decision_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      ),
                    ),
                    reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the transaction was declined.'),
                    ),
                  }),
                ),
                v.description(
                  'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_route_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(v.string(), v.description('')),
                    merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_country: v.pipe(v.string(), v.description('')),
                    merchant_descriptor: v.pipe(v.string(), v.description('')),
                    merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                  }),
                ),
                v.description(
                  'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              category: v.pipe(
                v.picklist([
                  'ach_decline',
                  'card_decline',
                  'check_decline',
                  'inbound_real_time_payments_transfer_decline',
                  'international_ach_decline',
                  'card_route_decline',
                  'other',
                ]),
                v.description(
                  'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                ),
              ),
              check_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    auxiliary_on_us: v.pipe(v.nullable(v.string()), v.description('')),
                    reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the check was declined.'),
                    ),
                  }),
                ),
                v.description(
                  'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                ),
                v.metadata({
                  examples: [
                    { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
                  ],
                }),
              ),
              inbound_real_time_payments_transfer_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    creditor_name: v.pipe(
                      v.string(),
                      v.description(
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      ),
                    ),
                    debtor_account_number: v.pipe(
                      v.string(),
                      v.description('The account number of the account that sent the transfer.'),
                    ),
                    debtor_name: v.pipe(
                      v.string(),
                      v.description('The name provided by the sender of the transfer.'),
                    ),
                    debtor_routing_number: v.pipe(
                      v.string(),
                      v.description('The routing number of the account that sent the transfer.'),
                    ),
                    reason: v.pipe(
                      v.picklist([
                        'account_number_canceled',
                        'account_number_disabled',
                        'group_locked',
                        'entity_not_active',
                        'real_time_payments_not_enabled',
                      ]),
                      v.description('Why the transfer was declined.'),
                    ),
                    remittance_information: v.pipe(
                      v.nullable(v.string()),
                      v.description('Additional information included with the transfer.'),
                    ),
                    transaction_identification: v.pipe(
                      v.string(),
                      v.description(
                        'The Real Time Payments network identification of the declined transfer.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              international_ach_decline: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    destination_country_code: v.pipe(v.string(), v.description('')),
                    destination_currency_code: v.pipe(v.string(), v.description('')),
                    foreign_exchange_indicator: v.pipe(v.string(), v.description('')),
                    foreign_exchange_reference: v.pipe(v.nullable(v.string()), v.description('')),
                    foreign_exchange_reference_indicator: v.pipe(v.string(), v.description('')),
                    foreign_payment_amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                    ),
                    foreign_trace_number: v.pipe(v.nullable(v.string()), v.description('')),
                    international_transaction_type_code: v.pipe(v.string(), v.description('')),
                    originating_currency_code: v.pipe(v.string(), v.description('')),
                    originating_depository_financial_institution_branch_country: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_id: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_id_qualifier: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_name: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originator_city: v.pipe(v.string(), v.description('')),
                    originator_company_entry_description: v.pipe(v.string(), v.description('')),
                    originator_country: v.pipe(v.string(), v.description('')),
                    originator_identification: v.pipe(v.string(), v.description('')),
                    originator_name: v.pipe(v.string(), v.description('')),
                    originator_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_street_address: v.pipe(v.string(), v.description('')),
                    payment_related_information: v.pipe(v.nullable(v.string()), v.description('')),
                    payment_related_information2: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_city: v.pipe(v.string(), v.description('')),
                    receiver_country: v.pipe(v.string(), v.description('')),
                    receiver_identification_number: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    receiver_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_street_address: v.pipe(v.string(), v.description('')),
                    receiving_company_or_individual_name: v.pipe(v.string(), v.description('')),
                    receiving_depository_financial_institution_country: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_id: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_id_qualifier: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_name: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    trace_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
                ),
                v.metadata({
                  examples: [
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
              ),
            }),
            v.description(
              "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
            ),
            v.metadata({
              examples: [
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
          ),
          type: v.pipe(
            v.literal('declined_transaction'),
            v.description(
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
            ),
          ),
        }),
      ),
      v.description(
        "If the Real Time Payments Transfer attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: inbound_real_time_payments_transfer_decline`.",
      ),
      v.metadata({
        examples: [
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
    ),
    transaction: v.pipe(
      v.nullable(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.description('The identifier for the Account the Transaction belongs to.'),
          ),
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
            ),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
            ),
          ),
          currency: v.pipe(
            v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
            v.description(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
            ),
          ),
          id: v.pipe(v.string(), v.description('The Transaction identifier.')),
          route_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
            ),
          ),
          route_type: v.pipe(
            v.nullable(v.string()),
            v.description('The type of the route this Transaction came through.'),
          ),
          source: v.pipe(
            v.object({
              account_transfer_intention: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      ),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.description('The description you chose to give the transfer.'),
                    ),
                    destination_account_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Account to where the Account Transfer was sent.',
                      ),
                    ),
                    source_account_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Account from where the Account Transfer was sent.',
                      ),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Account Transfer that led to this Pending Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              ach_check_conversion: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    file_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the File containing an image of the returned check.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                ),
                v.metadata({ examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }] }),
              ),
              ach_check_conversion_return: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    return_reason_code: v.pipe(
                      v.string(),
                      v.description('Why the transfer was returned.'),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                ),
                v.metadata({ examples: [{ amount: 100, return_reason_code: '' }] }),
              ),
              ach_transfer_intention: v.pipe(
                v.nullable(
                  v.object({
                    account_number: v.pipe(v.string(), v.description('')),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    routing_number: v.pipe(v.string(), v.description('')),
                    statement_descriptor: v.pipe(v.string(), v.description('')),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the ACH Transfer that led to this Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
                ),
                v.metadata({
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      routing_number: '101050001',
                      statement_descriptor: 'Frederick S. Holmes',
                      transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                    },
                  ],
                }),
              ),
              ach_transfer_rejection: v.pipe(
                v.nullable(
                  v.object({
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the ACH Transfer that led to this Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                ),
                v.metadata({
                  examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
                }),
              ),
              ach_transfer_return: v.pipe(
                v.nullable(
                  v.object({
                    created_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                      ),
                    ),
                    return_reason_code: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Why the ACH Transfer was returned.'),
                    ),
                    transaction_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Tranasaction associated with this return.',
                      ),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the ACH Transfer associated with this return.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
                ),
                v.metadata({
                  examples: [
                    {
                      created_at: '2020-01-31T23:59:59Z',
                      return_reason_code: 'insufficient_fund',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                    },
                  ],
                }),
              ),
              card_dispute_acceptance: v.pipe(
                v.nullable(
                  v.object({
                    accepted_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                      ),
                    ),
                    card_dispute_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the Card Dispute that was accepted.'),
                    ),
                    transaction_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier of the Transaction that was created to return the disputed funds to your account.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                ),
                v.metadata({
                  examples: [
                    {
                      accepted_at: '2020-01-31T23:59:59Z',
                      card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                  ],
                }),
              ),
              card_refund: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    card_settlement_transaction_id: v.pipe(
                      v.nullable(v.string()),
                      v.description('The identifier for the Transaction this refunds, if any.'),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    type: v.pipe(
                      v.literal('card_refund'),
                      v.description(
                        "A constant representing the object's type. For this resource it will always be `card_refund`.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
                ),
                v.metadata({
                  examples: [
                    {
                      amount: 100,
                      card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      currency: 'USD',
                      type: 'card_refund',
                    },
                  ],
                }),
              ),
              card_route_refund: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(v.string(), v.description('')),
                    merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_country: v.pipe(v.string(), v.description('')),
                    merchant_descriptor: v.pipe(v.string(), v.description('')),
                    merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                  }),
                ),
                v.description(
                  'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_route_settlement: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                      ),
                    ),
                    merchant_acceptor_id: v.pipe(v.string(), v.description('')),
                    merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_country: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_descriptor: v.pipe(v.string(), v.description('')),
                    merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                  }),
                ),
                v.description(
                  'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              card_settlement: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                      ),
                    ),
                    merchant_category_code: v.pipe(v.string(), v.description('')),
                    merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_country: v.pipe(v.string(), v.description('')),
                    merchant_name: v.pipe(v.nullable(v.string()), v.description('')),
                    merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                    pending_transaction_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier of the Pending Transaction associated with this Transaction.',
                      ),
                    ),
                    presentment_amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's presentment currency.",
                      ),
                    ),
                    presentment_currency: v.pipe(
                      v.string(),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                      ),
                    ),
                    type: v.pipe(
                      v.literal('card_settlement'),
                      v.description(
                        "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              category: v.pipe(
                v.picklist([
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
                v.description(
                  'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                ),
              ),
              check_deposit_acceptance: v.pipe(
                v.nullable(
                  v.object({
                    account_number: v.pipe(
                      v.string(),
                      v.description('The account number printed on the check.'),
                    ),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    auxiliary_on_us: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                      ),
                    ),
                    check_deposit_id: v.pipe(
                      v.string(),
                      v.description('The ID of the Check Deposit that was accepted.'),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    routing_number: v.pipe(
                      v.string(),
                      v.description('The routing number printed on the check.'),
                    ),
                    serial_number: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              check_deposit_return: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    check_deposit_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the Check Deposit that was returned.'),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    return_reason: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description(''),
                    ),
                    returned_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                      ),
                    ),
                    transaction_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the transaction that reversed the original check deposit transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              check_transfer_intention: v.pipe(
                v.nullable(
                  v.object({
                    address_city: v.pipe(
                      v.string(),
                      v.description("The city of the check's destination."),
                    ),
                    address_line1: v.pipe(
                      v.string(),
                      v.description("The street address of the check's destination."),
                    ),
                    address_line2: v.pipe(
                      v.nullable(v.string()),
                      v.description("The second line of the address of the check's destination."),
                    ),
                    address_state: v.pipe(
                      v.string(),
                      v.description("The state of the check's destination."),
                    ),
                    address_zip: v.pipe(
                      v.string(),
                      v.description("The postal code of the check's destination."),
                    ),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The transfer amount in USD cents.'),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                      ),
                    ),
                    recipient_name: v.pipe(
                      v.string(),
                      v.description('The name that will be printed on the check.'),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Check Transfer with which this is associated.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              check_transfer_rejection: v.pipe(
                v.nullable(
                  v.object({
                    transfer_id: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the Check Transfer that led to this Transaction.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                ),
                v.metadata({ examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }] }),
              ),
              check_transfer_return: v.pipe(
                v.nullable(
                  v.object({
                    file_id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'If available, a document with additional information about the return.',
                      ),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the returned Check Transfer.'),
                    ),
                  }),
                ),
                v.description(
                  'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                ),
                v.metadata({
                  examples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
                }),
              ),
              check_transfer_stop_payment_request: v.pipe(
                v.nullable(
                  v.object({
                    requested_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The time the stop-payment was requested.'),
                    ),
                    transaction_id: v.pipe(
                      v.string(),
                      v.description('The transaction ID of the corresponding credit transaction.'),
                    ),
                    transfer_id: v.pipe(
                      v.string(),
                      v.description('The ID of the check transfer that was stopped.'),
                    ),
                    type: v.pipe(
                      v.literal('check_transfer_stop_payment_request'),
                      v.description(
                        "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
                ),
                v.metadata({
                  examples: [
                    {
                      requested_at: '2020-01-31T23:59:59Z',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                      type: 'check_transfer_stop_payment_request',
                    },
                  ],
                }),
              ),
              dispute_resolution: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                    disputed_transaction_id: v.pipe(
                      v.string(),
                      v.description('The identifier of the Transaction that was disputed.'),
                    ),
                  }),
                ),
                v.description(
                  'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                ),
                v.metadata({
                  examples: [
                    {
                      amount: 100,
                      currency: 'USD',
                      disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                  ],
                }),
              ),
              empyreal_cash_deposit: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    bag_id: v.pipe(v.string(), v.description('')),
                    deposit_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(''),
                    ),
                  }),
                ),
                v.description(
                  'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                ),
                v.metadata({
                  examples: [
                    { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
                  ],
                }),
              ),
              inbound_ach_transfer: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    originator_company_descriptive_date: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_company_discretionary_data: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_company_entry_description: v.pipe(v.string(), v.description('')),
                    originator_company_id: v.pipe(v.string(), v.description('')),
                    originator_company_name: v.pipe(v.string(), v.description('')),
                    receiver_id_number: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_name: v.pipe(v.nullable(v.string()), v.description('')),
                    trace_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_check: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    check_front_image_file_id: v.pipe(v.nullable(v.string()), v.description('')),
                    check_number: v.pipe(v.nullable(v.string()), v.description('')),
                    check_rear_image_file_id: v.pipe(v.nullable(v.string()), v.description('')),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
                ),
                v.metadata({
                  examples: [
                    {
                      amount: 100,
                      check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      check_number: '       00000123',
                      check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      currency: 'USD',
                    },
                  ],
                }),
              ),
              inbound_international_ach_transfer: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                      ),
                    ),
                    destination_country_code: v.pipe(v.string(), v.description('')),
                    destination_currency_code: v.pipe(v.string(), v.description('')),
                    foreign_exchange_indicator: v.pipe(v.string(), v.description('')),
                    foreign_exchange_reference: v.pipe(v.nullable(v.string()), v.description('')),
                    foreign_exchange_reference_indicator: v.pipe(v.string(), v.description('')),
                    foreign_payment_amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                    ),
                    foreign_trace_number: v.pipe(v.nullable(v.string()), v.description('')),
                    international_transaction_type_code: v.pipe(v.string(), v.description('')),
                    originating_currency_code: v.pipe(v.string(), v.description('')),
                    originating_depository_financial_institution_branch_country: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_id: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_id_qualifier: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originating_depository_financial_institution_name: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    originator_city: v.pipe(v.string(), v.description('')),
                    originator_company_entry_description: v.pipe(v.string(), v.description('')),
                    originator_country: v.pipe(v.string(), v.description('')),
                    originator_identification: v.pipe(v.string(), v.description('')),
                    originator_name: v.pipe(v.string(), v.description('')),
                    originator_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_street_address: v.pipe(v.string(), v.description('')),
                    payment_related_information: v.pipe(v.nullable(v.string()), v.description('')),
                    payment_related_information2: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_city: v.pipe(v.string(), v.description('')),
                    receiver_country: v.pipe(v.string(), v.description('')),
                    receiver_identification_number: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    receiver_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                    receiver_street_address: v.pipe(v.string(), v.description('')),
                    receiving_company_or_individual_name: v.pipe(v.string(), v.description('')),
                    receiving_depository_financial_institution_country: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_id: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_id_qualifier: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    receiving_depository_financial_institution_name: v.pipe(
                      v.string(),
                      v.description(''),
                    ),
                    trace_number: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_real_time_payments_transfer_confirmation: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    creditor_name: v.pipe(
                      v.string(),
                      v.description(
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      ),
                    ),
                    debtor_account_number: v.pipe(
                      v.string(),
                      v.description('The account number of the account that sent the transfer.'),
                    ),
                    debtor_name: v.pipe(
                      v.string(),
                      v.description('The name provided by the sender of the transfer.'),
                    ),
                    debtor_routing_number: v.pipe(
                      v.string(),
                      v.description('The routing number of the account that sent the transfer.'),
                    ),
                    remittance_information: v.pipe(
                      v.nullable(v.string()),
                      v.description('Additional information included with the transfer.'),
                    ),
                    transaction_identification: v.pipe(
                      v.string(),
                      v.description(
                        'The Real Time Payments network identification of the transfer',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_wire_drawdown_payment: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    beneficiary_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_name: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_reference: v.pipe(v.nullable(v.string()), v.description('')),
                    description: v.pipe(v.string(), v.description('')),
                    input_message_accountability_data: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_name: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_to_beneficiary_information: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_wire_drawdown_payment_reversal: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The amount that was reversed.'),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.description('The description on the reversal message from Fedwire.'),
                    ),
                    input_cycle_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description('The Fedwire cycle date for the wire reversal.'),
                    ),
                    input_message_accountability_data: v.pipe(
                      v.string(),
                      v.description('The Fedwire transaction identifier.'),
                    ),
                    input_sequence_number: v.pipe(
                      v.string(),
                      v.description('The Fedwire sequence number.'),
                    ),
                    input_source: v.pipe(
                      v.string(),
                      v.description('The Fedwire input source identifier.'),
                    ),
                    previous_message_input_cycle_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description(
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_message_accountability_data: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_sequence_number: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_source: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_wire_reversal: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The amount that was reversed.'),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.description('The description on the reversal message from Fedwire.'),
                    ),
                    financial_institution_to_financial_institution_information: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Additional financial institution information included in the wire reversal.',
                      ),
                    ),
                    input_cycle_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description('The Fedwire cycle date for the wire reversal.'),
                    ),
                    input_message_accountability_data: v.pipe(
                      v.string(),
                      v.description('The Fedwire transaction identifier.'),
                    ),
                    input_sequence_number: v.pipe(
                      v.string(),
                      v.description('The Fedwire sequence number.'),
                    ),
                    input_source: v.pipe(
                      v.string(),
                      v.description('The Fedwire input source identifier.'),
                    ),
                    previous_message_input_cycle_date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description(
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_message_accountability_data: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_sequence_number: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                      ),
                    ),
                    previous_message_input_source: v.pipe(
                      v.string(),
                      v.description(
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                      ),
                    ),
                    receiver_financial_institution_information: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Information included in the wire reversal for the receiving financial institution.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              inbound_wire_transfer: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    beneficiary_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_name: v.pipe(v.nullable(v.string()), v.description('')),
                    beneficiary_reference: v.pipe(v.nullable(v.string()), v.description('')),
                    description: v.pipe(v.string(), v.description('')),
                    input_message_accountability_data: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_name: v.pipe(v.nullable(v.string()), v.description('')),
                    originator_to_beneficiary_information: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_to_beneficiary_information_line1: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_to_beneficiary_information_line2: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_to_beneficiary_information_line3: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                    originator_to_beneficiary_information_line4: v.pipe(
                      v.nullable(v.string()),
                      v.description(''),
                    ),
                  }),
                ),
                v.description(
                  'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
                ),
                v.metadata({
                  examples: [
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
              ),
              interest_payment: v.pipe(
                v.nullable(
                  v.object({
                    accrued_on_account_id: v.pipe(
                      v.nullable(v.string()),
                      v.description('The account on which the interest was accrued.'),
                    ),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      ),
                    ),
                    period_end: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The end of the period for which this transaction paid interest.',
                      ),
                    ),
                    period_start: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The start of the period for which this transaction paid interest.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
                ),
                v.metadata({
                  examples: [
                    {
                      accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                      amount: 100,
                      currency: 'USD',
                      period_end: '2023-03-31T23:59:59Z',
                      period_start: '2023-03-01T00:00:00Z',
                    },
                  ],
                }),
              ),
              internal_source: v.pipe(
                v.nullable(
                  v.object({
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                      ),
                    ),
                    currency: v.pipe(
                      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                      v.description(
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      ),
                    ),
                    reason: v.pipe(
                      v.picklist([
                        'bank_migration',
                        'cashback',
                        'empyreal_adjustment',
                        'error',
                        'error_correction',
                        'fees',
                        'interest',
                        'sample_funds',
                        'sample_funds_return',
                      ]),
                      v.description(''),
                    ),
                  }),
                ),
                v.description(
                  'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                ),
                v.metadata({
                  examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
                }),
              ),
              sample_funds: v.pipe(
                v.nullable(
                  v.object({
                    originator: v.pipe(
                      v.string(),
                      v.description('Where the sample funds came from.'),
                    ),
                  }),
                ),
                v.description(
                  'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                ),
                v.metadata({ examples: [{ originator: 'dashboard' }] }),
              ),
              wire_drawdown_payment_intention: v.pipe(
                v.nullable(
                  v.object({
                    account_number: v.pipe(v.string(), v.description('')),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The transfer amount in USD cents.'),
                    ),
                    message_to_recipient: v.pipe(v.string(), v.description('')),
                    routing_number: v.pipe(v.string(), v.description('')),
                    transfer_id: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
                ),
                v.metadata({
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                  ],
                }),
              ),
              wire_drawdown_payment_rejection: v.pipe(
                v.nullable(v.object({ transfer_id: v.pipe(v.string(), v.description('')) })),
                v.description(
                  'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                ),
                v.metadata({ examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }] }),
              ),
              wire_transfer_intention: v.pipe(
                v.nullable(
                  v.object({
                    account_number: v.pipe(
                      v.string(),
                      v.description('The destination account number.'),
                    ),
                    amount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The transfer amount in USD cents.'),
                    ),
                    message_to_recipient: v.pipe(
                      v.string(),
                      v.description(
                        "The message that will show on the recipient's bank statement.",
                      ),
                    ),
                    routing_number: v.pipe(
                      v.string(),
                      v.description(
                        "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                      ),
                    ),
                    transfer_id: v.pipe(v.string(), v.description('')),
                  }),
                ),
                v.description(
                  'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
                ),
                v.metadata({
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                  ],
                }),
              ),
              wire_transfer_rejection: v.pipe(
                v.nullable(v.object({ transfer_id: v.pipe(v.string(), v.description('')) })),
                v.description(
                  'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                ),
                v.metadata({ examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }] }),
              ),
            }),
            v.description(
              'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
            ),
            v.metadata({
              examples: [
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
          ),
          type: v.pipe(
            v.literal('transaction'),
            v.description(
              "A constant representing the object's type. For this resource it will always be `transaction`.",
            ),
          ),
        }),
      ),
      v.description(
        "If the Real Time Payments Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_real_time_payments_transfer_confirmation`.",
      ),
      v.metadata({
        examples: [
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
    ),
    type: v.pipe(
      v.literal('inbound_real_time_payments_transfer_simulation_result'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `inbound_real_time_payments_transfer_simulation_result`.",
      ),
    ),
  }),
  v.description('The results of an inbound Real Time Payments Transfer simulation.'),
  v.metadata({
    examples: [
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
  }),
)

export type InboundRealTimePaymentsTransferSimulationResult = v.InferOutput<
  typeof InboundRealTimePaymentsTransferSimulationResultSchema
>

export const InboundWireDrawdownRequestSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount being requested in cents.'),
    ),
    beneficiary_account_number: v.pipe(
      v.string(),
      v.description("The drawdown request's beneficiary's account number."),
    ),
    beneficiary_address_line1: v.pipe(
      v.nullable(v.string()),
      v.description("Line 1 of the drawdown request's beneficiary's address."),
    ),
    beneficiary_address_line2: v.pipe(
      v.nullable(v.string()),
      v.description("Line 2 of the drawdown request's beneficiary's address."),
    ),
    beneficiary_address_line3: v.pipe(
      v.nullable(v.string()),
      v.description("Line 3 of the drawdown request's beneficiary's address."),
    ),
    beneficiary_name: v.pipe(
      v.nullable(v.string()),
      v.description("The drawdown request's beneficiary's name."),
    ),
    beneficiary_routing_number: v.pipe(
      v.string(),
      v.description("The drawdown request's beneficiary's routing number."),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
      ),
    ),
    id: v.pipe(v.string(), v.description('The Wire drawdown request identifier.')),
    message_to_recipient: v.pipe(
      v.nullable(v.string()),
      v.description("A message from the drawdown request's originator."),
    ),
    originator_account_number: v.pipe(
      v.string(),
      v.description("The drawdown request's originator's account number."),
    ),
    originator_address_line1: v.pipe(
      v.nullable(v.string()),
      v.description("Line 1 of the drawdown request's originator's address."),
    ),
    originator_address_line2: v.pipe(
      v.nullable(v.string()),
      v.description("Line 2 of the drawdown request's originator's address."),
    ),
    originator_address_line3: v.pipe(
      v.nullable(v.string()),
      v.description("Line 3 of the drawdown request's originator's address."),
    ),
    originator_name: v.pipe(
      v.nullable(v.string()),
      v.description("The drawdown request's originator's name."),
    ),
    originator_routing_number: v.pipe(
      v.string(),
      v.description("The drawdown request's originator's routing number."),
    ),
    originator_to_beneficiary_information_line1: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
      ),
    ),
    originator_to_beneficiary_information_line2: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
      ),
    ),
    originator_to_beneficiary_information_line3: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
      ),
    ),
    originator_to_beneficiary_information_line4: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
      ),
    ),
    recipient_account_number_id: v.pipe(
      v.string(),
      v.description(
        'The Account Number from which the recipient of this request is being requested to send funds.',
      ),
    ),
    type: v.pipe(
      v.literal('inbound_wire_drawdown_request'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `inbound_wire_drawdown_request`.",
      ),
    ),
  }),
  v.description(
    'Inbound wire drawdown requests are requests from someone else to send them a wire. This feature is in beta; reach out to [support@increase.com](mailto:support@increase.com) to learn more.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type InboundWireDrawdownRequest = v.InferOutput<typeof InboundWireDrawdownRequestSchema>

export const InboundWireDrawdownRequestListSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(InboundWireDrawdownRequestSchema),
      v.description('The contents of the list.'),
    ),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Inbound Wire Drawdown Request objects'),
  v.metadata({
    examples: [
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
  }),
)

export type InboundWireDrawdownRequestList = v.InferOutput<
  typeof InboundWireDrawdownRequestListSchema
>

export const InboundWireTransferSimulationResultSchema = v.pipe(
  v.object({
    transaction: v.pipe(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.description('The identifier for the Account the Transaction belongs to.'),
        ),
        amount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          ),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          ),
        ),
        currency: v.pipe(
          v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
          v.description(
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
          ),
        ),
        id: v.pipe(v.string(), v.description('The Transaction identifier.')),
        route_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
          ),
        ),
        route_type: v.pipe(
          v.nullable(v.string()),
          v.description('The type of the route this Transaction came through.'),
        ),
        source: v.pipe(
          v.object({
            account_transfer_intention: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                    ),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('The description you chose to give the transfer.'),
                  ),
                  destination_account_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the Account to where the Account Transfer was sent.',
                    ),
                  ),
                  source_account_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the Account from where the Account Transfer was sent.',
                    ),
                  ),
                  transfer_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the Account Transfer that led to this Pending Transaction.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
              ),
              v.metadata({
                examples: [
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
            ),
            ach_check_conversion: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  file_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the File containing an image of the returned check.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
              ),
              v.metadata({ examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }] }),
            ),
            ach_check_conversion_return: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  return_reason_code: v.pipe(
                    v.string(),
                    v.description('Why the transfer was returned.'),
                  ),
                }),
              ),
              v.description(
                'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
              ),
              v.metadata({ examples: [{ amount: 100, return_reason_code: '' }] }),
            ),
            ach_transfer_intention: v.pipe(
              v.nullable(
                v.object({
                  account_number: v.pipe(v.string(), v.description('')),
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  routing_number: v.pipe(v.string(), v.description('')),
                  statement_descriptor: v.pipe(v.string(), v.description('')),
                  transfer_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the ACH Transfer that led to this Transaction.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
              ),
              v.metadata({
                examples: [
                  {
                    account_number: '987654321',
                    amount: 100,
                    routing_number: '101050001',
                    statement_descriptor: 'Frederick S. Holmes',
                    transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                  },
                ],
              }),
            ),
            ach_transfer_rejection: v.pipe(
              v.nullable(
                v.object({
                  transfer_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the ACH Transfer that led to this Transaction.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
              ),
              v.metadata({ examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }] }),
            ),
            ach_transfer_return: v.pipe(
              v.nullable(
                v.object({
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                    ),
                  ),
                  return_reason_code: v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Why the ACH Transfer was returned.'),
                  ),
                  transaction_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the Tranasaction associated with this return.',
                    ),
                  ),
                  transfer_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the ACH Transfer associated with this return.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
              ),
              v.metadata({
                examples: [
                  {
                    created_at: '2020-01-31T23:59:59Z',
                    return_reason_code: 'insufficient_fund',
                    transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                  },
                ],
              }),
            ),
            card_dispute_acceptance: v.pipe(
              v.nullable(
                v.object({
                  accepted_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                    ),
                  ),
                  card_dispute_id: v.pipe(
                    v.string(),
                    v.description('The identifier of the Card Dispute that was accepted.'),
                  ),
                  transaction_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The identifier of the Transaction that was created to return the disputed funds to your account.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
              ),
              v.metadata({
                examples: [
                  {
                    accepted_at: '2020-01-31T23:59:59Z',
                    card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                    transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                ],
              }),
            ),
            card_refund: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  card_settlement_transaction_id: v.pipe(
                    v.nullable(v.string()),
                    v.description('The identifier for the Transaction this refunds, if any.'),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    ),
                  ),
                  type: v.pipe(
                    v.literal('card_refund'),
                    v.description(
                      "A constant representing the object's type. For this resource it will always be `card_refund`.",
                    ),
                  ),
                }),
              ),
              v.description(
                'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
              ),
              v.metadata({
                examples: [
                  {
                    amount: 100,
                    card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    currency: 'USD',
                    type: 'card_refund',
                  },
                ],
              }),
            ),
            card_route_refund: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                    ),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                    ),
                  ),
                  merchant_acceptor_id: v.pipe(v.string(), v.description('')),
                  merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
                  merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                  merchant_country: v.pipe(v.string(), v.description('')),
                  merchant_descriptor: v.pipe(v.string(), v.description('')),
                  merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                }),
              ),
              v.description(
                'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
              ),
              v.metadata({
                examples: [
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
            ),
            card_route_settlement: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                    ),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                    ),
                  ),
                  merchant_acceptor_id: v.pipe(v.string(), v.description('')),
                  merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
                  merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                  merchant_country: v.pipe(v.nullable(v.string()), v.description('')),
                  merchant_descriptor: v.pipe(v.string(), v.description('')),
                  merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                }),
              ),
              v.description(
                'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
              ),
              v.metadata({
                examples: [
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
            ),
            card_settlement: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                    ),
                  ),
                  merchant_category_code: v.pipe(v.string(), v.description('')),
                  merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
                  merchant_country: v.pipe(v.string(), v.description('')),
                  merchant_name: v.pipe(v.nullable(v.string()), v.description('')),
                  merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
                  pending_transaction_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The identifier of the Pending Transaction associated with this Transaction.',
                    ),
                  ),
                  presentment_amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's presentment currency.",
                    ),
                  ),
                  presentment_currency: v.pipe(
                    v.string(),
                    v.description(
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                    ),
                  ),
                  type: v.pipe(
                    v.literal('card_settlement'),
                    v.description(
                      "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                    ),
                  ),
                }),
              ),
              v.description(
                'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
              ),
              v.metadata({
                examples: [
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
            ),
            category: v.pipe(
              v.picklist([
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
              v.description(
                'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
              ),
            ),
            check_deposit_acceptance: v.pipe(
              v.nullable(
                v.object({
                  account_number: v.pipe(
                    v.string(),
                    v.description('The account number printed on the check.'),
                  ),
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  auxiliary_on_us: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                    ),
                  ),
                  check_deposit_id: v.pipe(
                    v.string(),
                    v.description('The ID of the Check Deposit that was accepted.'),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    ),
                  ),
                  routing_number: v.pipe(
                    v.string(),
                    v.description('The routing number printed on the check.'),
                  ),
                  serial_number: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
              ),
              v.metadata({
                examples: [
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
            ),
            check_deposit_return: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  check_deposit_id: v.pipe(
                    v.string(),
                    v.description('The identifier of the Check Deposit that was returned.'),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    ),
                  ),
                  return_reason: v.pipe(
                    v.picklist([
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
                    ]),
                    v.description(''),
                  ),
                  returned_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                    ),
                  ),
                  transaction_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the transaction that reversed the original check deposit transaction.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
              ),
              v.metadata({
                examples: [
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
            ),
            check_transfer_intention: v.pipe(
              v.nullable(
                v.object({
                  address_city: v.pipe(
                    v.string(),
                    v.description("The city of the check's destination."),
                  ),
                  address_line1: v.pipe(
                    v.string(),
                    v.description("The street address of the check's destination."),
                  ),
                  address_line2: v.pipe(
                    v.nullable(v.string()),
                    v.description("The second line of the address of the check's destination."),
                  ),
                  address_state: v.pipe(
                    v.string(),
                    v.description("The state of the check's destination."),
                  ),
                  address_zip: v.pipe(
                    v.string(),
                    v.description("The postal code of the check's destination."),
                  ),
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The transfer amount in USD cents.'),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                    ),
                  ),
                  recipient_name: v.pipe(
                    v.string(),
                    v.description('The name that will be printed on the check.'),
                  ),
                  transfer_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the Check Transfer with which this is associated.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
              ),
              v.metadata({
                examples: [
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
            ),
            check_transfer_rejection: v.pipe(
              v.nullable(
                v.object({
                  transfer_id: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the Check Transfer that led to this Transaction.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
              ),
              v.metadata({ examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }] }),
            ),
            check_transfer_return: v.pipe(
              v.nullable(
                v.object({
                  file_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'If available, a document with additional information about the return.',
                    ),
                  ),
                  transfer_id: v.pipe(
                    v.string(),
                    v.description('The identifier of the returned Check Transfer.'),
                  ),
                }),
              ),
              v.description(
                'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
              ),
              v.metadata({
                examples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
              }),
            ),
            check_transfer_stop_payment_request: v.pipe(
              v.nullable(
                v.object({
                  requested_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The time the stop-payment was requested.'),
                  ),
                  transaction_id: v.pipe(
                    v.string(),
                    v.description('The transaction ID of the corresponding credit transaction.'),
                  ),
                  transfer_id: v.pipe(
                    v.string(),
                    v.description('The ID of the check transfer that was stopped.'),
                  ),
                  type: v.pipe(
                    v.literal('check_transfer_stop_payment_request'),
                    v.description(
                      "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                    ),
                  ),
                }),
              ),
              v.description(
                'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
              ),
              v.metadata({
                examples: [
                  {
                    requested_at: '2020-01-31T23:59:59Z',
                    transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                    type: 'check_transfer_stop_payment_request',
                  },
                ],
              }),
            ),
            dispute_resolution: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    ),
                  ),
                  disputed_transaction_id: v.pipe(
                    v.string(),
                    v.description('The identifier of the Transaction that was disputed.'),
                  ),
                }),
              ),
              v.description(
                'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
              ),
              v.metadata({
                examples: [
                  {
                    amount: 100,
                    currency: 'USD',
                    disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                ],
              }),
            ),
            empyreal_cash_deposit: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  bag_id: v.pipe(v.string(), v.description('')),
                  deposit_date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(''),
                  ),
                }),
              ),
              v.description(
                'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
              ),
              v.metadata({
                examples: [{ amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' }],
              }),
            ),
            inbound_ach_transfer: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    ),
                  ),
                  originator_company_descriptive_date: v.pipe(
                    v.nullable(v.string()),
                    v.description(''),
                  ),
                  originator_company_discretionary_data: v.pipe(
                    v.nullable(v.string()),
                    v.description(''),
                  ),
                  originator_company_entry_description: v.pipe(v.string(), v.description('')),
                  originator_company_id: v.pipe(v.string(), v.description('')),
                  originator_company_name: v.pipe(v.string(), v.description('')),
                  receiver_id_number: v.pipe(v.nullable(v.string()), v.description('')),
                  receiver_name: v.pipe(v.nullable(v.string()), v.description('')),
                  trace_number: v.pipe(v.string(), v.description('')),
                }),
              ),
              v.description(
                'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
              ),
              v.metadata({
                examples: [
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
            ),
            inbound_check: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    ),
                  ),
                  check_front_image_file_id: v.pipe(v.nullable(v.string()), v.description('')),
                  check_number: v.pipe(v.nullable(v.string()), v.description('')),
                  check_rear_image_file_id: v.pipe(v.nullable(v.string()), v.description('')),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    ),
                  ),
                }),
              ),
              v.description(
                'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
              ),
              v.metadata({
                examples: [
                  {
                    amount: 100,
                    check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                    check_number: '       00000123',
                    check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                    currency: 'USD',
                  },
                ],
              }),
            ),
            inbound_international_ach_transfer: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    ),
                  ),
                  destination_country_code: v.pipe(v.string(), v.description('')),
                  destination_currency_code: v.pipe(v.string(), v.description('')),
                  foreign_exchange_indicator: v.pipe(v.string(), v.description('')),
                  foreign_exchange_reference: v.pipe(v.nullable(v.string()), v.description('')),
                  foreign_exchange_reference_indicator: v.pipe(v.string(), v.description('')),
                  foreign_payment_amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(''),
                  ),
                  foreign_trace_number: v.pipe(v.nullable(v.string()), v.description('')),
                  international_transaction_type_code: v.pipe(v.string(), v.description('')),
                  originating_currency_code: v.pipe(v.string(), v.description('')),
                  originating_depository_financial_institution_branch_country: v.pipe(
                    v.string(),
                    v.description(''),
                  ),
                  originating_depository_financial_institution_id: v.pipe(
                    v.string(),
                    v.description(''),
                  ),
                  originating_depository_financial_institution_id_qualifier: v.pipe(
                    v.string(),
                    v.description(''),
                  ),
                  originating_depository_financial_institution_name: v.pipe(
                    v.string(),
                    v.description(''),
                  ),
                  originator_city: v.pipe(v.string(), v.description('')),
                  originator_company_entry_description: v.pipe(v.string(), v.description('')),
                  originator_country: v.pipe(v.string(), v.description('')),
                  originator_identification: v.pipe(v.string(), v.description('')),
                  originator_name: v.pipe(v.string(), v.description('')),
                  originator_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                  originator_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                  originator_street_address: v.pipe(v.string(), v.description('')),
                  payment_related_information: v.pipe(v.nullable(v.string()), v.description('')),
                  payment_related_information2: v.pipe(v.nullable(v.string()), v.description('')),
                  receiver_city: v.pipe(v.string(), v.description('')),
                  receiver_country: v.pipe(v.string(), v.description('')),
                  receiver_identification_number: v.pipe(v.nullable(v.string()), v.description('')),
                  receiver_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
                  receiver_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
                  receiver_street_address: v.pipe(v.string(), v.description('')),
                  receiving_company_or_individual_name: v.pipe(v.string(), v.description('')),
                  receiving_depository_financial_institution_country: v.pipe(
                    v.string(),
                    v.description(''),
                  ),
                  receiving_depository_financial_institution_id: v.pipe(
                    v.string(),
                    v.description(''),
                  ),
                  receiving_depository_financial_institution_id_qualifier: v.pipe(
                    v.string(),
                    v.description(''),
                  ),
                  receiving_depository_financial_institution_name: v.pipe(
                    v.string(),
                    v.description(''),
                  ),
                  trace_number: v.pipe(v.string(), v.description('')),
                }),
              ),
              v.description(
                'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
              ),
              v.metadata({
                examples: [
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
            ),
            inbound_real_time_payments_transfer_confirmation: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  creditor_name: v.pipe(
                    v.string(),
                    v.description(
                      'The name the sender of the transfer specified as the recipient of the transfer.',
                    ),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                    ),
                  ),
                  debtor_account_number: v.pipe(
                    v.string(),
                    v.description('The account number of the account that sent the transfer.'),
                  ),
                  debtor_name: v.pipe(
                    v.string(),
                    v.description('The name provided by the sender of the transfer.'),
                  ),
                  debtor_routing_number: v.pipe(
                    v.string(),
                    v.description('The routing number of the account that sent the transfer.'),
                  ),
                  remittance_information: v.pipe(
                    v.nullable(v.string()),
                    v.description('Additional information included with the transfer.'),
                  ),
                  transaction_identification: v.pipe(
                    v.string(),
                    v.description('The Real Time Payments network identification of the transfer'),
                  ),
                }),
              ),
              v.description(
                'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
              ),
              v.metadata({
                examples: [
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
            ),
            inbound_wire_drawdown_payment: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  beneficiary_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                  beneficiary_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                  beneficiary_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                  beneficiary_name: v.pipe(v.nullable(v.string()), v.description('')),
                  beneficiary_reference: v.pipe(v.nullable(v.string()), v.description('')),
                  description: v.pipe(v.string(), v.description('')),
                  input_message_accountability_data: v.pipe(
                    v.nullable(v.string()),
                    v.description(''),
                  ),
                  originator_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                  originator_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                  originator_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                  originator_name: v.pipe(v.nullable(v.string()), v.description('')),
                  originator_to_beneficiary_information: v.pipe(
                    v.nullable(v.string()),
                    v.description(''),
                  ),
                }),
              ),
              v.description(
                'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
              ),
              v.metadata({
                examples: [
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
            ),
            inbound_wire_drawdown_payment_reversal: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The amount that was reversed.'),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('The description on the reversal message from Fedwire.'),
                  ),
                  input_cycle_date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description('The Fedwire cycle date for the wire reversal.'),
                  ),
                  input_message_accountability_data: v.pipe(
                    v.string(),
                    v.description('The Fedwire transaction identifier.'),
                  ),
                  input_sequence_number: v.pipe(
                    v.string(),
                    v.description('The Fedwire sequence number.'),
                  ),
                  input_source: v.pipe(
                    v.string(),
                    v.description('The Fedwire input source identifier.'),
                  ),
                  previous_message_input_cycle_date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description(
                      'The Fedwire cycle date for the wire transfer that was reversed.',
                    ),
                  ),
                  previous_message_input_message_accountability_data: v.pipe(
                    v.string(),
                    v.description(
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                    ),
                  ),
                  previous_message_input_sequence_number: v.pipe(
                    v.string(),
                    v.description(
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                    ),
                  ),
                  previous_message_input_source: v.pipe(
                    v.string(),
                    v.description(
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
              ),
              v.metadata({
                examples: [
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
            ),
            inbound_wire_reversal: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The amount that was reversed.'),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('The description on the reversal message from Fedwire.'),
                  ),
                  financial_institution_to_financial_institution_information: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Additional financial institution information included in the wire reversal.',
                    ),
                  ),
                  input_cycle_date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description('The Fedwire cycle date for the wire reversal.'),
                  ),
                  input_message_accountability_data: v.pipe(
                    v.string(),
                    v.description('The Fedwire transaction identifier.'),
                  ),
                  input_sequence_number: v.pipe(
                    v.string(),
                    v.description('The Fedwire sequence number.'),
                  ),
                  input_source: v.pipe(
                    v.string(),
                    v.description('The Fedwire input source identifier.'),
                  ),
                  previous_message_input_cycle_date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description(
                      'The Fedwire cycle date for the wire transfer that was reversed.',
                    ),
                  ),
                  previous_message_input_message_accountability_data: v.pipe(
                    v.string(),
                    v.description(
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                    ),
                  ),
                  previous_message_input_sequence_number: v.pipe(
                    v.string(),
                    v.description(
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                    ),
                  ),
                  previous_message_input_source: v.pipe(
                    v.string(),
                    v.description(
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                    ),
                  ),
                  receiver_financial_institution_information: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Information included in the wire reversal for the receiving financial institution.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
              ),
              v.metadata({
                examples: [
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
            ),
            inbound_wire_transfer: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  beneficiary_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                  beneficiary_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                  beneficiary_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                  beneficiary_name: v.pipe(v.nullable(v.string()), v.description('')),
                  beneficiary_reference: v.pipe(v.nullable(v.string()), v.description('')),
                  description: v.pipe(v.string(), v.description('')),
                  input_message_accountability_data: v.pipe(
                    v.nullable(v.string()),
                    v.description(''),
                  ),
                  originator_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
                  originator_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
                  originator_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
                  originator_name: v.pipe(v.nullable(v.string()), v.description('')),
                  originator_to_beneficiary_information: v.pipe(
                    v.nullable(v.string()),
                    v.description(''),
                  ),
                  originator_to_beneficiary_information_line1: v.pipe(
                    v.nullable(v.string()),
                    v.description(''),
                  ),
                  originator_to_beneficiary_information_line2: v.pipe(
                    v.nullable(v.string()),
                    v.description(''),
                  ),
                  originator_to_beneficiary_information_line3: v.pipe(
                    v.nullable(v.string()),
                    v.description(''),
                  ),
                  originator_to_beneficiary_information_line4: v.pipe(
                    v.nullable(v.string()),
                    v.description(''),
                  ),
                }),
              ),
              v.description(
                'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
              ),
              v.metadata({
                examples: [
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
            ),
            interest_payment: v.pipe(
              v.nullable(
                v.object({
                  accrued_on_account_id: v.pipe(
                    v.nullable(v.string()),
                    v.description('The account on which the interest was accrued.'),
                  ),
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                    ),
                  ),
                  period_end: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The end of the period for which this transaction paid interest.',
                    ),
                  ),
                  period_start: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The start of the period for which this transaction paid interest.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
              ),
              v.metadata({
                examples: [
                  {
                    accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                    amount: 100,
                    currency: 'USD',
                    period_end: '2023-03-31T23:59:59Z',
                    period_start: '2023-03-01T00:00:00Z',
                  },
                ],
              }),
            ),
            internal_source: v.pipe(
              v.nullable(
                v.object({
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    ),
                  ),
                  currency: v.pipe(
                    v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                    v.description(
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                    ),
                  ),
                  reason: v.pipe(
                    v.picklist([
                      'bank_migration',
                      'cashback',
                      'empyreal_adjustment',
                      'error',
                      'error_correction',
                      'fees',
                      'interest',
                      'sample_funds',
                      'sample_funds_return',
                    ]),
                    v.description(''),
                  ),
                }),
              ),
              v.description(
                'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
              ),
              v.metadata({ examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }] }),
            ),
            sample_funds: v.pipe(
              v.nullable(
                v.object({
                  originator: v.pipe(
                    v.string(),
                    v.description('Where the sample funds came from.'),
                  ),
                }),
              ),
              v.description(
                'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
              ),
              v.metadata({ examples: [{ originator: 'dashboard' }] }),
            ),
            wire_drawdown_payment_intention: v.pipe(
              v.nullable(
                v.object({
                  account_number: v.pipe(v.string(), v.description('')),
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The transfer amount in USD cents.'),
                  ),
                  message_to_recipient: v.pipe(v.string(), v.description('')),
                  routing_number: v.pipe(v.string(), v.description('')),
                  transfer_id: v.pipe(v.string(), v.description('')),
                }),
              ),
              v.description(
                'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
              ),
              v.metadata({
                examples: [
                  {
                    account_number: '987654321',
                    amount: 100,
                    message_to_recipient: 'HELLO',
                    routing_number: '101050001',
                    transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                  },
                ],
              }),
            ),
            wire_drawdown_payment_rejection: v.pipe(
              v.nullable(v.object({ transfer_id: v.pipe(v.string(), v.description('')) })),
              v.description(
                'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
              ),
              v.metadata({ examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }] }),
            ),
            wire_transfer_intention: v.pipe(
              v.nullable(
                v.object({
                  account_number: v.pipe(
                    v.string(),
                    v.description('The destination account number.'),
                  ),
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The transfer amount in USD cents.'),
                  ),
                  message_to_recipient: v.pipe(
                    v.string(),
                    v.description("The message that will show on the recipient's bank statement."),
                  ),
                  routing_number: v.pipe(
                    v.string(),
                    v.description(
                      "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                    ),
                  ),
                  transfer_id: v.pipe(v.string(), v.description('')),
                }),
              ),
              v.description(
                'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
              ),
              v.metadata({
                examples: [
                  {
                    account_number: '987654321',
                    amount: 100,
                    message_to_recipient: 'HELLO',
                    routing_number: '101050001',
                    transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                  },
                ],
              }),
            ),
            wire_transfer_rejection: v.pipe(
              v.nullable(v.object({ transfer_id: v.pipe(v.string(), v.description('')) })),
              v.description(
                'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
              ),
              v.metadata({ examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }] }),
            ),
          }),
          v.description(
            'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
          ),
          v.metadata({
            examples: [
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
        ),
        type: v.pipe(
          v.literal('transaction'),
          v.description(
            "A constant representing the object's type. For this resource it will always be `transaction`.",
          ),
        ),
      }),
      v.description(
        "If the Wire Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_wire_transfer`.",
      ),
      v.metadata({
        examples: [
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
    ),
    type: v.pipe(
      v.literal('inbound_wire_transfer_simulation_result'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `inbound_wire_transfer_simulation_result`.",
      ),
    ),
  }),
  v.description('The results of an inbound Wire Transfer simulation.'),
  v.metadata({
    examples: [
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
  }),
)

export type InboundWireTransferSimulationResult = v.InferOutput<
  typeof InboundWireTransferSimulationResultSchema
>

export const LimitSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The Limit identifier.')),
    interval: v.pipe(
      v.nullable(v.picklist(['transaction', 'day', 'week', 'month', 'year', 'all_time'])),
      v.description(
        'The interval for the metric. This is required if `metric` is `count` or `volume`.',
      ),
    ),
    metric: v.pipe(v.picklist(['count', 'volume']), v.description('The metric for the Limit.')),
    model_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account Number, Account, or Card the Limit applies to.'),
    ),
    model_type: v.pipe(
      v.picklist(['account', 'account_number', 'card']),
      v.description('The type of the model you wish to associate the Limit with.'),
    ),
    status: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description('The current status of the Limit.'),
    ),
    type: v.pipe(
      v.literal('limit'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `limit`.",
      ),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The value to evaluate the Limit against.'),
    ),
  }),
  v.description(
    'You can set limits at the Account, Account Number, or Card level. Limits applied to Accounts will apply to all Account Numbers and Cards in the Account. You can specify any number of Limits and they will all be applied to inbound debits and card authorizations. Volume and count Limits are designed to prevent unauthorized debits.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Limit = v.InferOutput<typeof LimitSchema>

export const LimitListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(LimitSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Limit objects'),
  v.metadata({
    examples: [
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
  }),
)

export type LimitList = v.InferOutput<typeof LimitListSchema>

export const OauthConnectionSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the OAuth Connection was created.',
      ),
    ),
    group_id: v.pipe(
      v.string(),
      v.description('The identifier of the Group that has authorized your OAuth application.'),
    ),
    id: v.pipe(v.string(), v.description("The OAuth Connection's identifier.")),
    status: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description('Whether the connection is active.'),
    ),
    type: v.pipe(
      v.literal('oauth_connection'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `oauth_connection`.",
      ),
    ),
  }),
  v.description(
    'When a user authorizes your OAuth application, an OAuth Connection object is created.',
  ),
  v.metadata({
    examples: [
      {
        created_at: '2020-01-31T23:59:59Z',
        group_id: 'group_1g4mhziu6kvrs3vz35um',
        id: 'connection_dauknoksyr4wilz4e6my',
        status: 'active',
        type: 'oauth_connection',
      },
    ],
  }),
)

export type OauthConnection = v.InferOutput<typeof OauthConnectionSchema>

export const OauthConnectionListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(OauthConnectionSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of OAuth Connection objects'),
  v.metadata({
    examples: [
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
  }),
)

export type OauthConnectionList = v.InferOutput<typeof OauthConnectionListSchema>

export const PendingTransactionSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier for the account this Pending Transaction belongs to.'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
      ),
    ),
    currency: v.pipe(
      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
      v.description(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The Pending Transaction identifier.')),
    route_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
      ),
    ),
    route_type: v.pipe(
      v.nullable(v.string()),
      v.description('The type of the route this Pending Transaction came through.'),
    ),
    source: v.pipe(
      v.object({
        account_transfer_instruction: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                ),
              ),
              transfer_id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the Account Transfer that led to this Pending Transaction.',
                ),
              ),
            }),
          ),
          v.description(
            'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
          ),
          v.metadata({
            examples: [
              {
                amount: 100,
                currency: 'USD',
                transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
              },
            ],
          }),
        ),
        ach_transfer_instruction: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              transfer_id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the ACH Transfer that led to this Pending Transaction.',
                ),
              ),
            }),
          ),
          v.description(
            'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
          ),
          v.metadata({
            examples: [{ amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' }],
          }),
        ),
        card_authorization: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                ),
              ),
              digital_wallet_token_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                ),
              ),
              merchant_acceptor_id: v.pipe(
                v.string(),
                v.description(
                  'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                ),
              ),
              merchant_category_code: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                ),
              ),
              merchant_city: v.pipe(
                v.nullable(v.string()),
                v.description('The city the merchant resides in.'),
              ),
              merchant_country: v.pipe(
                v.nullable(v.string()),
                v.description('The country the merchant resides in.'),
              ),
              merchant_descriptor: v.pipe(
                v.string(),
                v.description(
                  'The merchant descriptor of the merchant the card is transacting with.',
                ),
              ),
              network: v.pipe(
                v.literal('visa'),
                v.description('The payment network used to process this card authorization'),
              ),
              network_details: v.pipe(
                v.object({
                  visa: v.pipe(
                    v.object({
                      electronic_commerce_indicator: v.pipe(
                        v.nullable(
                          v.picklist([
                            'mail_phone_order',
                            'recurring',
                            'installment',
                            'unknown_mail_phone_order',
                            'secure_electronic_commerce',
                            'non_authenticated_security_transaction_at_3ds_capable_merchant',
                            'non_authenticated_security_transaction',
                            'non_secure_transaction',
                          ]),
                        ),
                        v.description(
                          "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                        ),
                      ),
                      point_of_service_entry_mode: v.pipe(
                        v.nullable(
                          v.picklist([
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
                        ),
                        v.description(
                          "The method used to enter the cardholder's primary account number and card expiration date",
                        ),
                      ),
                    }),
                    v.description('Fields specific to the `visa` network'),
                  ),
                }),
                v.description('Fields specific to the `network`'),
              ),
              real_time_decision_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                ),
              ),
            }),
          ),
          v.description(
            'A Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_authorization`.',
          ),
          v.metadata({
            examples: [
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
        ),
        card_route_authorization: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                ),
              ),
              merchant_acceptor_id: v.pipe(v.string(), v.description('')),
              merchant_category_code: v.pipe(v.string(), v.description('')),
              merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
              merchant_country: v.pipe(v.string(), v.description('')),
              merchant_descriptor: v.pipe(v.string(), v.description('')),
              merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
            }),
          ),
          v.description(
            'A Deprecated Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_route_authorization`.',
          ),
          v.metadata({
            examples: [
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
        ),
        category: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          ),
        ),
        check_deposit_instruction: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              back_image_file_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The identifier of the File containing the image of the back of the check that was deposited.',
                ),
              ),
              check_deposit_id: v.pipe(
                v.nullable(v.string()),
                v.description('The identifier of the Check Deposit.'),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                ),
              ),
              front_image_file_id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the File containing the image of the front of the check that was deposited.',
                ),
              ),
            }),
          ),
          v.description(
            'A Check Deposit Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_instruction`.',
          ),
          v.metadata({
            examples: [
              {
                amount: 100,
                back_image_file_id: 'file_26khfk98mzfz90a11oqx',
                check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                currency: 'USD',
                front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
              },
            ],
          }),
        ),
        check_transfer_instruction: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                ),
              ),
              transfer_id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the Check Transfer that led to this Pending Transaction.',
                ),
              ),
            }),
          ),
          v.description(
            'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
          ),
          v.metadata({
            examples: [
              { amount: 100, currency: 'USD', transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
            ],
          }),
        ),
        inbound_funds_hold: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
                ),
              ),
              automatically_releases_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
                ),
              ),
              held_transaction_id: v.pipe(
                v.nullable(v.string()),
                v.description('The ID of the Transaction for which funds were held.'),
              ),
              released_at: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('When the hold was released (if it has been released).'),
              ),
              status: v.pipe(
                v.picklist(['held', 'complete']),
                v.description('The status of the hold.'),
              ),
            }),
          ),
          v.description(
            'A Inbound Funds Hold object. This field will be present in the JSON response if and only if `category` is equal to `inbound_funds_hold`.',
          ),
          v.metadata({
            examples: [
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
        ),
        wire_drawdown_payment_instruction: v.pipe(
          v.nullable(
            v.object({
              account_number: v.pipe(v.string(), v.description('')),
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              message_to_recipient: v.pipe(v.string(), v.description('')),
              routing_number: v.pipe(v.string(), v.description('')),
            }),
          ),
          v.description(
            'A Wire Drawdown Payment Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_instruction`.',
          ),
          v.metadata({
            examples: [
              {
                account_number: '987654321',
                amount: 100,
                message_to_recipient: 'HELLO',
                routing_number: '101050001',
              },
            ],
          }),
        ),
        wire_transfer_instruction: v.pipe(
          v.nullable(
            v.object({
              account_number: v.pipe(v.string(), v.description('')),
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              message_to_recipient: v.pipe(v.string(), v.description('')),
              routing_number: v.pipe(v.string(), v.description('')),
              transfer_id: v.pipe(v.string(), v.description('')),
            }),
          ),
          v.description(
            'A Wire Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_instruction`.',
          ),
          v.metadata({
            examples: [
              {
                account_number: '987654321',
                amount: 100,
                message_to_recipient: 'HELLO',
                routing_number: '101050001',
                transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
              },
            ],
          }),
        ),
      }),
      v.description(
        "This is an object giving more details on the network-level event that caused the Pending Transaction. For example, for a card transaction this lists the merchant's industry and location.",
      ),
      v.metadata({
        examples: [
          {
            ach_transfer_instruction: {
              amount: 100,
              transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
            },
            category: 'ach_transfer_instruction',
          },
        ],
      }),
    ),
    status: v.pipe(
      v.picklist(['pending', 'complete']),
      v.description(
        'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
      ),
    ),
    type: v.pipe(
      v.literal('pending_transaction'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
      ),
    ),
  }),
  v.description(
    'Pending Transactions are potential future additions and removals of money from your bank account.',
  ),
  v.metadata({
    examples: [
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
)

export type PendingTransaction = v.InferOutput<typeof PendingTransactionSchema>

export const PendingTransactionListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(PendingTransactionSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Pending Transaction objects'),
  v.metadata({
    examples: [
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
  }),
)

export type PendingTransactionList = v.InferOutput<typeof PendingTransactionListSchema>

export const RealTimeDecisionSchema = v.pipe(
  v.object({
    card_authorization: v.pipe(
      v.nullable(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.description('The identifier of the Account the authorization will debit.'),
          ),
          card_id: v.pipe(
            v.string(),
            v.description('The identifier of the Card that is being authorized.'),
          ),
          decision: v.pipe(
            v.nullable(v.picklist(['approve', 'decline'])),
            v.description('Whether or not the authorization was approved.'),
          ),
          merchant_acceptor_id: v.pipe(
            v.string(),
            v.description(
              'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
            ),
          ),
          merchant_category_code: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            ),
          ),
          merchant_city: v.pipe(
            v.nullable(v.string()),
            v.description('The city the merchant resides in.'),
          ),
          merchant_country: v.pipe(
            v.nullable(v.string()),
            v.description('The country the merchant resides in.'),
          ),
          merchant_descriptor: v.pipe(
            v.string(),
            v.description('The merchant descriptor of the merchant the card is transacting with.'),
          ),
          network: v.pipe(
            v.literal('visa'),
            v.description('The payment network used to process this card authorization'),
          ),
          network_details: v.pipe(
            v.object({
              visa: v.pipe(
                v.object({
                  electronic_commerce_indicator: v.pipe(
                    v.nullable(
                      v.picklist([
                        'mail_phone_order',
                        'recurring',
                        'installment',
                        'unknown_mail_phone_order',
                        'secure_electronic_commerce',
                        'non_authenticated_security_transaction_at_3ds_capable_merchant',
                        'non_authenticated_security_transaction',
                        'non_secure_transaction',
                      ]),
                    ),
                    v.description(
                      "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                    ),
                  ),
                  point_of_service_entry_mode: v.pipe(
                    v.nullable(
                      v.picklist([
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
                    ),
                    v.description(
                      "The method used to enter the cardholder's primary account number and card expiration date",
                    ),
                  ),
                }),
                v.description('Fields specific to the `visa` network'),
              ),
            }),
            v.description('Fields specific to the `network`'),
          ),
          presentment_amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The amount of the attempted authorization in the currency the card user sees at the time of purchase, in the minor unit of that currency. For dollars, for example, this is cents.',
            ),
          ),
          presentment_currency: v.pipe(
            v.string(),
            v.description(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the user sees at the time of purchase.',
            ),
          ),
          settlement_amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The amount of the attempted authorization in the currency it will be settled in. This currency is the same as that of the Account the card belongs to.',
            ),
          ),
          settlement_currency: v.pipe(
            v.string(),
            v.description(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the transaction will be settled in.',
            ),
          ),
        }),
      ),
      v.description('Fields related to a card authorization.'),
    ),
    category: v.pipe(
      v.picklist([
        'card_authorization_requested',
        'digital_wallet_token_requested',
        'digital_wallet_authentication_requested',
      ]),
      v.description('The category of the Real-Time Decision.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Real-Time Decision was created.',
      ),
    ),
    digital_wallet_authentication: v.pipe(
      v.nullable(
        v.object({
          card_id: v.pipe(
            v.string(),
            v.description('The identifier of the Card that is being tokenized.'),
          ),
          channel: v.pipe(
            v.picklist(['sms', 'email']),
            v.description('The channel to send the card user their one-time passcode.'),
          ),
          digital_wallet: v.pipe(
            v.picklist(['apple_pay', 'google_pay']),
            v.description('The digital wallet app being used.'),
          ),
          email: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The email to send the one-time passcode to if `channel` is equal to `email`.',
            ),
          ),
          one_time_passcode: v.pipe(
            v.string(),
            v.description('The one-time passcode to send the card user.'),
          ),
          phone: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The phone number to send the one-time passcode to if `channel` is equal to `sms`.',
            ),
          ),
          result: v.pipe(
            v.nullable(v.picklist(['success', 'failure'])),
            v.description('Whether your application successfully delivered the one-time passcode.'),
          ),
        }),
      ),
      v.description('Fields related to a digital wallet authentication attempt.'),
    ),
    digital_wallet_token: v.pipe(
      v.nullable(
        v.object({
          card_id: v.pipe(
            v.string(),
            v.description('The identifier of the Card that is being tokenized.'),
          ),
          card_profile_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier of the Card Profile that was set via the real time decision. This will be null until the real time decision is responded to or if the real time decision did not set a card profile.',
            ),
          ),
          decision: v.pipe(
            v.nullable(v.picklist(['approve', 'decline'])),
            v.description(
              'Whether or not the provisioning request was approved. This will be null until the real time decision is responded to.',
            ),
          ),
          digital_wallet: v.pipe(
            v.picklist(['apple_pay', 'google_pay']),
            v.description('The digital wallet app being used.'),
          ),
        }),
      ),
      v.description('Fields related to a digital wallet token provisioning attempt.'),
    ),
    id: v.pipe(v.string(), v.description('The Real-Time Decision identifier.')),
    status: v.pipe(
      v.picklist(['pending', 'responded', 'timed_out']),
      v.description('The status of the Real-Time Decision.'),
    ),
    timeout_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which your application can no longer respond to the Real-Time Decision.',
      ),
    ),
    type: v.pipe(
      v.literal('real_time_decision'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `real_time_decision`.",
      ),
    ),
  }),
  v.description(
    "Real Time Decisions are created when your application needs to take action in real-time to some event such as a card authorization. Real time decisions are currently in beta; please contact support@increase.com if you're interested in trying them out!",
  ),
  v.metadata({
    examples: [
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
  }),
)

export type RealTimeDecision = v.InferOutput<typeof RealTimeDecisionSchema>

export const ReturnASandboxAchTransferParametersSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The reason why the Federal Reserve or destination bank returned this transfer. Defaults to `no_account`.',
        ),
      ),
    }),
  ),
  v.metadata({ examples: [{}] }),
)

export type ReturnASandboxAchTransferParameters = v.InferOutput<
  typeof ReturnASandboxAchTransferParametersSchema
>

export const RoutingNumberSchema = v.pipe(
  v.object({
    ach_transfers: v.pipe(
      v.picklist(['supported', 'not_supported']),
      v.description("This routing number's support for ACH Transfers."),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the financial institution belonging to a routing number.'),
    ),
    real_time_payments_transfers: v.pipe(
      v.picklist(['supported', 'not_supported']),
      v.description("This routing number's support for Real Time Payments Transfers."),
    ),
    routing_number: v.pipe(v.string(), v.description('The nine digit routing number identifier.')),
    type: v.pipe(
      v.literal('routing_number'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `routing_number`.",
      ),
    ),
    wire_transfers: v.pipe(
      v.picklist(['supported', 'not_supported']),
      v.description("This routing number's support for Wire Transfers."),
    ),
  }),
  v.description('Routing numbers are used to identify your bank in a financial transaction.'),
  v.metadata({
    examples: [
      {
        ach_transfers: 'supported',
        name: 'Chase',
        real_time_payments_transfers: 'supported',
        routing_number: '021000021',
        type: 'routing_number',
        wire_transfers: 'supported',
      },
    ],
  }),
)

export type RoutingNumber = v.InferOutput<typeof RoutingNumberSchema>

export const RoutingNumberListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(RoutingNumberSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Routing Number objects'),
  v.metadata({
    examples: [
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
  }),
)

export type RoutingNumberList = v.InferOutput<typeof RoutingNumberListSchema>

export const SimulateARealTimePaymentsTransferToYourAccountParametersSchema = v.pipe(
  v.object({
    account_number_id: v.pipe(
      v.string(),
      v.description(
        'The identifier of the Account Number the inbound Real Time Payments Transfer is for.',
      ),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The transfer amount in USD cents. Must be positive.'),
    ),
    debtor_account_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The account number of the account that sent the transfer.'),
      ),
    ),
    debtor_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The name provided by the sender of the transfer.'),
      ),
    ),
    debtor_routing_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(9)),
        v.description('The routing number of the account that sent the transfer.'),
      ),
    ),
    remittance_information: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description('Additional information included with the transfer.'),
      ),
    ),
    request_for_payment_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identifier of a pending Request for Payment that this transfer will fulfill.',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
        amount: 1000,
        request_for_payment_id: 'real_time_payments_request_for_payment_28kcliz1oevcnqyn9qp7',
      },
    ],
  }),
)

export type SimulateARealTimePaymentsTransferToYourAccountParameters = v.InferOutput<
  typeof SimulateARealTimePaymentsTransferToYourAccountParametersSchema
>

export const SimulateARefundOnACardParametersSchema = v.pipe(
  v.object({
    transaction_id: v.pipe(
      v.string(),
      v.description(
        "The identifier for the Transaction to refund. The Transaction's source must have a category of card_settlement.",
      ),
    ),
  }),
  v.metadata({ examples: [{ transaction_id: 'transaction_uyrp7fld2ium70oa7oi' }] }),
)

export type SimulateARefundOnACardParameters = v.InferOutput<
  typeof SimulateARefundOnACardParametersSchema
>

export const SimulateATaxDocumentBeingCreatedParametersSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account the tax document is for.'),
    ),
  }),
  v.metadata({ examples: [{ account_id: 'account_in71c4amph0vgo2qllky' }] }),
)

export type SimulateATaxDocumentBeingCreatedParameters = v.InferOutput<
  typeof SimulateATaxDocumentBeingCreatedParametersSchema
>

export const SimulateAWireTransferToYourAccountParametersSchema = v.pipe(
  v.object({
    account_number_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account Number the inbound Wire Transfer is for.'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The transfer amount in cents. Must be positive.'),
    ),
    beneficiary_address_line1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set beneficiary_address_line1 in production. You can simulate any value here.',
        ),
      ),
    ),
    beneficiary_address_line2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set beneficiary_address_line2 in production. You can simulate any value here.',
        ),
      ),
    ),
    beneficiary_address_line3: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set beneficiary_address_line3 in production. You can simulate any value here.',
        ),
      ),
    ),
    beneficiary_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set beneficiary_name in production. You can simulate any value here.',
        ),
      ),
    ),
    beneficiary_reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set beneficiary_reference in production. You can simulate any value here.',
        ),
      ),
    ),
    originator_address_line1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set originator_address_line1 in production. You can simulate any value here.',
        ),
      ),
    ),
    originator_address_line2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set originator_address_line2 in production. You can simulate any value here.',
        ),
      ),
    ),
    originator_address_line3: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set originator_address_line3 in production. You can simulate any value here.',
        ),
      ),
    ),
    originator_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set originator_name in production. You can simulate any value here.',
        ),
      ),
    ),
    originator_to_beneficiary_information_line1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set originator_to_beneficiary_information_line1 in production. You can simulate any value here.',
        ),
      ),
    ),
    originator_to_beneficiary_information_line2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set originator_to_beneficiary_information_line2 in production. You can simulate any value here.',
        ),
      ),
    ),
    originator_to_beneficiary_information_line3: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set originator_to_beneficiary_information_line3 in production. You can simulate any value here.',
        ),
      ),
    ),
    originator_to_beneficiary_information_line4: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description(
          'The sending bank will set originator_to_beneficiary_information_line4 in production. You can simulate any value here.',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [{ account_number_id: 'account_number_v18nkfqm6afpsrvy82b2', amount: 1000 }],
  }),
)

export type SimulateAWireTransferToYourAccountParameters = v.InferOutput<
  typeof SimulateAWireTransferToYourAccountParametersSchema
>

export const SimulateAnAccountStatementBeingCreatedParametersSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account the statement is for.'),
    ),
  }),
  v.metadata({ examples: [{ account_id: 'account_in71c4amph0vgo2qllky' }] }),
)

export type SimulateAnAccountStatementBeingCreatedParameters = v.InferOutput<
  typeof SimulateAnAccountStatementBeingCreatedParametersSchema
>

export const SimulateAnAchTransferToYourAccountParametersSchema = v.pipe(
  v.object({
    account_number_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account Number the inbound ACH Transfer is for.'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
      ),
    ),
    company_descriptive_date: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6)),
        v.description('The description of the date of the transfer.'),
      ),
    ),
    company_discretionary_data: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description('Data associated with the transfer set by the sender.'),
      ),
    ),
    company_entry_description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
        v.description('The description of the transfer set by the sender.'),
      ),
    ),
    company_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(15)),
        v.description("The sender's company id."),
      ),
    ),
    company_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('The name of the sender.'),
      ),
    ),
  }),
  v.metadata({
    examples: [{ account_number_id: 'account_number_v18nkfqm6afpsrvy82b2', amount: 1000 }],
  }),
)

export type SimulateAnAchTransferToYourAccountParameters = v.InferOutput<
  typeof SimulateAnAchTransferToYourAccountParametersSchema
>

export const SimulateAnAuthorizationOnACardParametersSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000000)),
      v.description('The authorization amount in cents.'),
    ),
    card_id: v.optional(
      v.pipe(v.string(), v.description('The identifier of the Card to be authorized.')),
    ),
    digital_wallet_token_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier of the Digital Wallet Token to be authorized.'),
      ),
    ),
  }),
  v.metadata({ examples: [{ amount: 1000, card_id: 'card_oubs0hwk5rn6knuecxg2' }] }),
)

export type SimulateAnAuthorizationOnACardParameters = v.InferOutput<
  typeof SimulateAnAuthorizationOnACardParametersSchema
>

export const SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The amount being requested in cents.'),
    ),
    beneficiary_account_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description("The drawdown request's beneficiary's account number."),
    ),
    beneficiary_address_line1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("Line 1 of the drawdown request's beneficiary's address."),
      ),
    ),
    beneficiary_address_line2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("Line 2 of the drawdown request's beneficiary's address."),
      ),
    ),
    beneficiary_address_line3: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("Line 3 of the drawdown request's beneficiary's address."),
      ),
    ),
    beneficiary_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("The drawdown request's beneficiary's name."),
      ),
    ),
    beneficiary_routing_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description("The drawdown request's beneficiary's routing number."),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description(
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
      ),
    ),
    message_to_recipient: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
      v.description("A message from the drawdown request's originator."),
    ),
    originator_account_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description("The drawdown request's originator's account number."),
    ),
    originator_address_line1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("Line 1 of the drawdown request's originator's address."),
      ),
    ),
    originator_address_line2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("Line 2 of the drawdown request's originator's address."),
      ),
    ),
    originator_address_line3: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("Line 3 of the drawdown request's originator's address."),
      ),
    ),
    originator_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description("The drawdown request's originator's name."),
      ),
    ),
    originator_routing_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description("The drawdown request's originator's routing number."),
    ),
    originator_to_beneficiary_information_line1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description(
          'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
        ),
      ),
    ),
    originator_to_beneficiary_information_line2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description(
          'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
        ),
      ),
    ),
    originator_to_beneficiary_information_line3: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description(
          'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
        ),
      ),
    ),
    originator_to_beneficiary_information_line4: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description(
          'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
        ),
      ),
    ),
    recipient_account_number_id: v.pipe(
      v.string(),
      v.description(
        'The Account Number to which the recipient of this request is being requested to send funds from.',
      ),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type SimulateAnInboundWireDrawdownRequestBeingCreatedParameters = v.InferOutput<
  typeof SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema
>

export const SimulateDigitalWalletProvisioningForACardParametersSchema = v.pipe(
  v.object({
    card_id: v.pipe(v.string(), v.description('The identifier of the Card to be authorized.')),
  }),
  v.metadata({ examples: [{ card_id: 'card_oubs0hwk5rn6knuecxg2' }] }),
)

export type SimulateDigitalWalletProvisioningForACardParameters = v.InferOutput<
  typeof SimulateDigitalWalletProvisioningForACardParametersSchema
>

export const SimulateSettlingACardAuthorizationParametersSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The amount to be settled. This defaults to the amount of the Pending Transaction being settled.',
        ),
      ),
    ),
    card_id: v.pipe(
      v.string(),
      v.description('The identifier of the Card to create a settlement on.'),
    ),
    pending_transaction_id: v.pipe(
      v.string(),
      v.description(
        'The identifier of the Pending Transaction for the Card Authorization you wish to settle.',
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        card_id: 'card_oubs0hwk5rn6knuecxg2',
        pending_transaction_id: 'pending_transaction_k1sfetcau2qbvjbzgju4',
      },
    ],
  }),
)

export type SimulateSettlingACardAuthorizationParameters = v.InferOutput<
  typeof SimulateSettlingACardAuthorizationParametersSchema
>

export const SimulatesAdvancingTheStateOfACardDisputeParametersSchema = v.pipe(
  v.object({
    explanation: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('Why the dispute was rejected. Not required for accepting disputes.'),
      ),
    ),
    status: v.pipe(
      v.picklist(['accepted', 'rejected']),
      v.description('The status to move the dispute to.'),
    ),
  }),
  v.metadata({
    examples: [{ explanation: 'This was a valid recurring transaction', status: 'rejected' }],
  }),
)

export type SimulatesAdvancingTheStateOfACardDisputeParameters = v.InferOutput<
  typeof SimulatesAdvancingTheStateOfACardDisputeParametersSchema
>

export const TransactionSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description('The identifier for the Account the Transaction belongs to.'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      ),
    ),
    currency: v.pipe(
      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
      v.description(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The Transaction identifier.')),
    route_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
      ),
    ),
    route_type: v.pipe(
      v.nullable(v.string()),
      v.description('The type of the route this Transaction came through.'),
    ),
    source: v.pipe(
      v.object({
        account_transfer_intention: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                ),
              ),
              description: v.pipe(
                v.string(),
                v.description('The description you chose to give the transfer.'),
              ),
              destination_account_id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the Account to where the Account Transfer was sent.',
                ),
              ),
              source_account_id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the Account from where the Account Transfer was sent.',
                ),
              ),
              transfer_id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the Account Transfer that led to this Pending Transaction.',
                ),
              ),
            }),
          ),
          v.description(
            'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
          ),
          v.metadata({
            examples: [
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
        ),
        ach_check_conversion: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              file_id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the File containing an image of the returned check.',
                ),
              ),
            }),
          ),
          v.description(
            'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
          ),
          v.metadata({ examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }] }),
        ),
        ach_check_conversion_return: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              return_reason_code: v.pipe(
                v.string(),
                v.description('Why the transfer was returned.'),
              ),
            }),
          ),
          v.description(
            'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
          ),
          v.metadata({ examples: [{ amount: 100, return_reason_code: '' }] }),
        ),
        ach_transfer_intention: v.pipe(
          v.nullable(
            v.object({
              account_number: v.pipe(v.string(), v.description('')),
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              routing_number: v.pipe(v.string(), v.description('')),
              statement_descriptor: v.pipe(v.string(), v.description('')),
              transfer_id: v.pipe(
                v.string(),
                v.description('The identifier of the ACH Transfer that led to this Transaction.'),
              ),
            }),
          ),
          v.description(
            'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
          ),
          v.metadata({
            examples: [
              {
                account_number: '987654321',
                amount: 100,
                routing_number: '101050001',
                statement_descriptor: 'Frederick S. Holmes',
                transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
              },
            ],
          }),
        ),
        ach_transfer_rejection: v.pipe(
          v.nullable(
            v.object({
              transfer_id: v.pipe(
                v.string(),
                v.description('The identifier of the ACH Transfer that led to this Transaction.'),
              ),
            }),
          ),
          v.description(
            'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
          ),
          v.metadata({ examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }] }),
        ),
        ach_transfer_return: v.pipe(
          v.nullable(
            v.object({
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                ),
              ),
              return_reason_code: v.pipe(
                v.picklist([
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
                ]),
                v.description('Why the ACH Transfer was returned.'),
              ),
              transaction_id: v.pipe(
                v.string(),
                v.description('The identifier of the Tranasaction associated with this return.'),
              ),
              transfer_id: v.pipe(
                v.string(),
                v.description('The identifier of the ACH Transfer associated with this return.'),
              ),
            }),
          ),
          v.description(
            'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
          ),
          v.metadata({
            examples: [
              {
                created_at: '2020-01-31T23:59:59Z',
                return_reason_code: 'insufficient_fund',
                transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
              },
            ],
          }),
        ),
        card_dispute_acceptance: v.pipe(
          v.nullable(
            v.object({
              accepted_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                ),
              ),
              card_dispute_id: v.pipe(
                v.string(),
                v.description('The identifier of the Card Dispute that was accepted.'),
              ),
              transaction_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The identifier of the Transaction that was created to return the disputed funds to your account.',
                ),
              ),
            }),
          ),
          v.description(
            'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
          ),
          v.metadata({
            examples: [
              {
                accepted_at: '2020-01-31T23:59:59Z',
                card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              },
            ],
          }),
        ),
        card_refund: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              card_settlement_transaction_id: v.pipe(
                v.nullable(v.string()),
                v.description('The identifier for the Transaction this refunds, if any.'),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                ),
              ),
              type: v.pipe(
                v.literal('card_refund'),
                v.description(
                  "A constant representing the object's type. For this resource it will always be `card_refund`.",
                ),
              ),
            }),
          ),
          v.description(
            'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
          ),
          v.metadata({
            examples: [
              {
                amount: 100,
                card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                currency: 'USD',
                type: 'card_refund',
              },
            ],
          }),
        ),
        card_route_refund: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                ),
              ),
              merchant_acceptor_id: v.pipe(v.string(), v.description('')),
              merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
              merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
              merchant_country: v.pipe(v.string(), v.description('')),
              merchant_descriptor: v.pipe(v.string(), v.description('')),
              merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
            }),
          ),
          v.description(
            'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
          ),
          v.metadata({
            examples: [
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
        ),
        card_route_settlement: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                ),
              ),
              merchant_acceptor_id: v.pipe(v.string(), v.description('')),
              merchant_category_code: v.pipe(v.nullable(v.string()), v.description('')),
              merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
              merchant_country: v.pipe(v.nullable(v.string()), v.description('')),
              merchant_descriptor: v.pipe(v.string(), v.description('')),
              merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
            }),
          ),
          v.description(
            'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
          ),
          v.metadata({
            examples: [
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
        ),
        card_settlement: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                ),
              ),
              merchant_category_code: v.pipe(v.string(), v.description('')),
              merchant_city: v.pipe(v.nullable(v.string()), v.description('')),
              merchant_country: v.pipe(v.string(), v.description('')),
              merchant_name: v.pipe(v.nullable(v.string()), v.description('')),
              merchant_state: v.pipe(v.nullable(v.string()), v.description('')),
              pending_transaction_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The identifier of the Pending Transaction associated with this Transaction.',
                ),
              ),
              presentment_amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's presentment currency.",
                ),
              ),
              presentment_currency: v.pipe(
                v.string(),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                ),
              ),
              type: v.pipe(
                v.literal('card_settlement'),
                v.description(
                  "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                ),
              ),
            }),
          ),
          v.description(
            'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
          ),
          v.metadata({
            examples: [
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
        ),
        category: v.pipe(
          v.picklist([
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
          v.description(
            'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          ),
        ),
        check_deposit_acceptance: v.pipe(
          v.nullable(
            v.object({
              account_number: v.pipe(
                v.string(),
                v.description('The account number printed on the check.'),
              ),
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              auxiliary_on_us: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                ),
              ),
              check_deposit_id: v.pipe(
                v.string(),
                v.description('The ID of the Check Deposit that was accepted.'),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                ),
              ),
              routing_number: v.pipe(
                v.string(),
                v.description('The routing number printed on the check.'),
              ),
              serial_number: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                ),
              ),
            }),
          ),
          v.description(
            'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
          ),
          v.metadata({
            examples: [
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
        ),
        check_deposit_return: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              check_deposit_id: v.pipe(
                v.string(),
                v.description('The identifier of the Check Deposit that was returned.'),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                ),
              ),
              return_reason: v.pipe(
                v.picklist([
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
                ]),
                v.description(''),
              ),
              returned_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                ),
              ),
              transaction_id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the transaction that reversed the original check deposit transaction.',
                ),
              ),
            }),
          ),
          v.description(
            'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
          ),
          v.metadata({
            examples: [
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
        ),
        check_transfer_intention: v.pipe(
          v.nullable(
            v.object({
              address_city: v.pipe(
                v.string(),
                v.description("The city of the check's destination."),
              ),
              address_line1: v.pipe(
                v.string(),
                v.description("The street address of the check's destination."),
              ),
              address_line2: v.pipe(
                v.nullable(v.string()),
                v.description("The second line of the address of the check's destination."),
              ),
              address_state: v.pipe(
                v.string(),
                v.description("The state of the check's destination."),
              ),
              address_zip: v.pipe(
                v.string(),
                v.description("The postal code of the check's destination."),
              ),
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The transfer amount in USD cents.'),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                ),
              ),
              recipient_name: v.pipe(
                v.string(),
                v.description('The name that will be printed on the check.'),
              ),
              transfer_id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the Check Transfer with which this is associated.',
                ),
              ),
            }),
          ),
          v.description(
            'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
          ),
          v.metadata({
            examples: [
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
        ),
        check_transfer_rejection: v.pipe(
          v.nullable(
            v.object({
              transfer_id: v.pipe(
                v.string(),
                v.description('The identifier of the Check Transfer that led to this Transaction.'),
              ),
            }),
          ),
          v.description(
            'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
          ),
          v.metadata({ examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }] }),
        ),
        check_transfer_return: v.pipe(
          v.nullable(
            v.object({
              file_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'If available, a document with additional information about the return.',
                ),
              ),
              transfer_id: v.pipe(
                v.string(),
                v.description('The identifier of the returned Check Transfer.'),
              ),
            }),
          ),
          v.description(
            'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
          ),
          v.metadata({
            examples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
          }),
        ),
        check_transfer_stop_payment_request: v.pipe(
          v.nullable(
            v.object({
              requested_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The time the stop-payment was requested.'),
              ),
              transaction_id: v.pipe(
                v.string(),
                v.description('The transaction ID of the corresponding credit transaction.'),
              ),
              transfer_id: v.pipe(
                v.string(),
                v.description('The ID of the check transfer that was stopped.'),
              ),
              type: v.pipe(
                v.literal('check_transfer_stop_payment_request'),
                v.description(
                  "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                ),
              ),
            }),
          ),
          v.description(
            'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
          ),
          v.metadata({
            examples: [
              {
                requested_at: '2020-01-31T23:59:59Z',
                transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                type: 'check_transfer_stop_payment_request',
              },
            ],
          }),
        ),
        dispute_resolution: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                ),
              ),
              disputed_transaction_id: v.pipe(
                v.string(),
                v.description('The identifier of the Transaction that was disputed.'),
              ),
            }),
          ),
          v.description(
            'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
          ),
          v.metadata({
            examples: [
              {
                amount: 100,
                currency: 'USD',
                disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              },
            ],
          }),
        ),
        empyreal_cash_deposit: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              bag_id: v.pipe(v.string(), v.description('')),
              deposit_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(''),
              ),
            }),
          ),
          v.description(
            'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
          ),
          v.metadata({
            examples: [{ amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' }],
          }),
        ),
        inbound_ach_transfer: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                ),
              ),
              originator_company_descriptive_date: v.pipe(
                v.nullable(v.string()),
                v.description(''),
              ),
              originator_company_discretionary_data: v.pipe(
                v.nullable(v.string()),
                v.description(''),
              ),
              originator_company_entry_description: v.pipe(v.string(), v.description('')),
              originator_company_id: v.pipe(v.string(), v.description('')),
              originator_company_name: v.pipe(v.string(), v.description('')),
              receiver_id_number: v.pipe(v.nullable(v.string()), v.description('')),
              receiver_name: v.pipe(v.nullable(v.string()), v.description('')),
              trace_number: v.pipe(v.string(), v.description('')),
            }),
          ),
          v.description(
            'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
          ),
          v.metadata({
            examples: [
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
        ),
        inbound_check: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                ),
              ),
              check_front_image_file_id: v.pipe(v.nullable(v.string()), v.description('')),
              check_number: v.pipe(v.nullable(v.string()), v.description('')),
              check_rear_image_file_id: v.pipe(v.nullable(v.string()), v.description('')),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                ),
              ),
            }),
          ),
          v.description(
            'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
          ),
          v.metadata({
            examples: [
              {
                amount: 100,
                check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                check_number: '       00000123',
                check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                currency: 'USD',
              },
            ],
          }),
        ),
        inbound_international_ach_transfer: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                ),
              ),
              destination_country_code: v.pipe(v.string(), v.description('')),
              destination_currency_code: v.pipe(v.string(), v.description('')),
              foreign_exchange_indicator: v.pipe(v.string(), v.description('')),
              foreign_exchange_reference: v.pipe(v.nullable(v.string()), v.description('')),
              foreign_exchange_reference_indicator: v.pipe(v.string(), v.description('')),
              foreign_payment_amount: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
              foreign_trace_number: v.pipe(v.nullable(v.string()), v.description('')),
              international_transaction_type_code: v.pipe(v.string(), v.description('')),
              originating_currency_code: v.pipe(v.string(), v.description('')),
              originating_depository_financial_institution_branch_country: v.pipe(
                v.string(),
                v.description(''),
              ),
              originating_depository_financial_institution_id: v.pipe(
                v.string(),
                v.description(''),
              ),
              originating_depository_financial_institution_id_qualifier: v.pipe(
                v.string(),
                v.description(''),
              ),
              originating_depository_financial_institution_name: v.pipe(
                v.string(),
                v.description(''),
              ),
              originator_city: v.pipe(v.string(), v.description('')),
              originator_company_entry_description: v.pipe(v.string(), v.description('')),
              originator_country: v.pipe(v.string(), v.description('')),
              originator_identification: v.pipe(v.string(), v.description('')),
              originator_name: v.pipe(v.string(), v.description('')),
              originator_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
              originator_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
              originator_street_address: v.pipe(v.string(), v.description('')),
              payment_related_information: v.pipe(v.nullable(v.string()), v.description('')),
              payment_related_information2: v.pipe(v.nullable(v.string()), v.description('')),
              receiver_city: v.pipe(v.string(), v.description('')),
              receiver_country: v.pipe(v.string(), v.description('')),
              receiver_identification_number: v.pipe(v.nullable(v.string()), v.description('')),
              receiver_postal_code: v.pipe(v.nullable(v.string()), v.description('')),
              receiver_state_or_province: v.pipe(v.nullable(v.string()), v.description('')),
              receiver_street_address: v.pipe(v.string(), v.description('')),
              receiving_company_or_individual_name: v.pipe(v.string(), v.description('')),
              receiving_depository_financial_institution_country: v.pipe(
                v.string(),
                v.description(''),
              ),
              receiving_depository_financial_institution_id: v.pipe(v.string(), v.description('')),
              receiving_depository_financial_institution_id_qualifier: v.pipe(
                v.string(),
                v.description(''),
              ),
              receiving_depository_financial_institution_name: v.pipe(
                v.string(),
                v.description(''),
              ),
              trace_number: v.pipe(v.string(), v.description('')),
            }),
          ),
          v.description(
            'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
          ),
          v.metadata({
            examples: [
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
        ),
        inbound_real_time_payments_transfer_confirmation: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                ),
              ),
              creditor_name: v.pipe(
                v.string(),
                v.description(
                  'The name the sender of the transfer specified as the recipient of the transfer.',
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                ),
              ),
              debtor_account_number: v.pipe(
                v.string(),
                v.description('The account number of the account that sent the transfer.'),
              ),
              debtor_name: v.pipe(
                v.string(),
                v.description('The name provided by the sender of the transfer.'),
              ),
              debtor_routing_number: v.pipe(
                v.string(),
                v.description('The routing number of the account that sent the transfer.'),
              ),
              remittance_information: v.pipe(
                v.nullable(v.string()),
                v.description('Additional information included with the transfer.'),
              ),
              transaction_identification: v.pipe(
                v.string(),
                v.description('The Real Time Payments network identification of the transfer'),
              ),
            }),
          ),
          v.description(
            'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
          ),
          v.metadata({
            examples: [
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
        ),
        inbound_wire_drawdown_payment: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              beneficiary_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
              beneficiary_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
              beneficiary_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
              beneficiary_name: v.pipe(v.nullable(v.string()), v.description('')),
              beneficiary_reference: v.pipe(v.nullable(v.string()), v.description('')),
              description: v.pipe(v.string(), v.description('')),
              input_message_accountability_data: v.pipe(v.nullable(v.string()), v.description('')),
              originator_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
              originator_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
              originator_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
              originator_name: v.pipe(v.nullable(v.string()), v.description('')),
              originator_to_beneficiary_information: v.pipe(
                v.nullable(v.string()),
                v.description(''),
              ),
            }),
          ),
          v.description(
            'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
          ),
          v.metadata({
            examples: [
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
        ),
        inbound_wire_drawdown_payment_reversal: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The amount that was reversed.'),
              ),
              description: v.pipe(
                v.string(),
                v.description('The description on the reversal message from Fedwire.'),
              ),
              input_cycle_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The Fedwire cycle date for the wire reversal.'),
              ),
              input_message_accountability_data: v.pipe(
                v.string(),
                v.description('The Fedwire transaction identifier.'),
              ),
              input_sequence_number: v.pipe(
                v.string(),
                v.description('The Fedwire sequence number.'),
              ),
              input_source: v.pipe(
                v.string(),
                v.description('The Fedwire input source identifier.'),
              ),
              previous_message_input_cycle_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The Fedwire cycle date for the wire transfer that was reversed.'),
              ),
              previous_message_input_message_accountability_data: v.pipe(
                v.string(),
                v.description(
                  'The Fedwire transaction identifier for the wire transfer that was reversed.',
                ),
              ),
              previous_message_input_sequence_number: v.pipe(
                v.string(),
                v.description(
                  'The Fedwire sequence number for the wire transfer that was reversed.',
                ),
              ),
              previous_message_input_source: v.pipe(
                v.string(),
                v.description(
                  'The Fedwire input source identifier for the wire transfer that was reversed.',
                ),
              ),
            }),
          ),
          v.description(
            'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
          ),
          v.metadata({
            examples: [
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
        ),
        inbound_wire_reversal: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The amount that was reversed.'),
              ),
              description: v.pipe(
                v.string(),
                v.description('The description on the reversal message from Fedwire.'),
              ),
              financial_institution_to_financial_institution_information: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Additional financial institution information included in the wire reversal.',
                ),
              ),
              input_cycle_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The Fedwire cycle date for the wire reversal.'),
              ),
              input_message_accountability_data: v.pipe(
                v.string(),
                v.description('The Fedwire transaction identifier.'),
              ),
              input_sequence_number: v.pipe(
                v.string(),
                v.description('The Fedwire sequence number.'),
              ),
              input_source: v.pipe(
                v.string(),
                v.description('The Fedwire input source identifier.'),
              ),
              previous_message_input_cycle_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('The Fedwire cycle date for the wire transfer that was reversed.'),
              ),
              previous_message_input_message_accountability_data: v.pipe(
                v.string(),
                v.description(
                  'The Fedwire transaction identifier for the wire transfer that was reversed.',
                ),
              ),
              previous_message_input_sequence_number: v.pipe(
                v.string(),
                v.description(
                  'The Fedwire sequence number for the wire transfer that was reversed.',
                ),
              ),
              previous_message_input_source: v.pipe(
                v.string(),
                v.description(
                  'The Fedwire input source identifier for the wire transfer that was reversed.',
                ),
              ),
              receiver_financial_institution_information: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Information included in the wire reversal for the receiving financial institution.',
                ),
              ),
            }),
          ),
          v.description(
            'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
          ),
          v.metadata({
            examples: [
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
        ),
        inbound_wire_transfer: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              beneficiary_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
              beneficiary_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
              beneficiary_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
              beneficiary_name: v.pipe(v.nullable(v.string()), v.description('')),
              beneficiary_reference: v.pipe(v.nullable(v.string()), v.description('')),
              description: v.pipe(v.string(), v.description('')),
              input_message_accountability_data: v.pipe(v.nullable(v.string()), v.description('')),
              originator_address_line1: v.pipe(v.nullable(v.string()), v.description('')),
              originator_address_line2: v.pipe(v.nullable(v.string()), v.description('')),
              originator_address_line3: v.pipe(v.nullable(v.string()), v.description('')),
              originator_name: v.pipe(v.nullable(v.string()), v.description('')),
              originator_to_beneficiary_information: v.pipe(
                v.nullable(v.string()),
                v.description(''),
              ),
              originator_to_beneficiary_information_line1: v.pipe(
                v.nullable(v.string()),
                v.description(''),
              ),
              originator_to_beneficiary_information_line2: v.pipe(
                v.nullable(v.string()),
                v.description(''),
              ),
              originator_to_beneficiary_information_line3: v.pipe(
                v.nullable(v.string()),
                v.description(''),
              ),
              originator_to_beneficiary_information_line4: v.pipe(
                v.nullable(v.string()),
                v.description(''),
              ),
            }),
          ),
          v.description(
            'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
          ),
          v.metadata({
            examples: [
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
        ),
        interest_payment: v.pipe(
          v.nullable(
            v.object({
              accrued_on_account_id: v.pipe(
                v.nullable(v.string()),
                v.description('The account on which the interest was accrued.'),
              ),
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                ),
              ),
              period_end: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The end of the period for which this transaction paid interest.'),
              ),
              period_start: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The start of the period for which this transaction paid interest.'),
              ),
            }),
          ),
          v.description(
            'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
          ),
          v.metadata({
            examples: [
              {
                accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                amount: 100,
                currency: 'USD',
                period_end: '2023-03-31T23:59:59Z',
                period_start: '2023-03-01T00:00:00Z',
              },
            ],
          }),
        ),
        internal_source: v.pipe(
          v.nullable(
            v.object({
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                ),
              ),
              currency: v.pipe(
                v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
                v.description(
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                ),
              ),
              reason: v.pipe(
                v.picklist([
                  'bank_migration',
                  'cashback',
                  'empyreal_adjustment',
                  'error',
                  'error_correction',
                  'fees',
                  'interest',
                  'sample_funds',
                  'sample_funds_return',
                ]),
                v.description(''),
              ),
            }),
          ),
          v.description(
            'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
          ),
          v.metadata({ examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }] }),
        ),
        sample_funds: v.pipe(
          v.nullable(
            v.object({
              originator: v.pipe(v.string(), v.description('Where the sample funds came from.')),
            }),
          ),
          v.description(
            'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
          ),
          v.metadata({ examples: [{ originator: 'dashboard' }] }),
        ),
        wire_drawdown_payment_intention: v.pipe(
          v.nullable(
            v.object({
              account_number: v.pipe(v.string(), v.description('')),
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The transfer amount in USD cents.'),
              ),
              message_to_recipient: v.pipe(v.string(), v.description('')),
              routing_number: v.pipe(v.string(), v.description('')),
              transfer_id: v.pipe(v.string(), v.description('')),
            }),
          ),
          v.description(
            'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
          ),
          v.metadata({
            examples: [
              {
                account_number: '987654321',
                amount: 100,
                message_to_recipient: 'HELLO',
                routing_number: '101050001',
                transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
              },
            ],
          }),
        ),
        wire_drawdown_payment_rejection: v.pipe(
          v.nullable(v.object({ transfer_id: v.pipe(v.string(), v.description('')) })),
          v.description(
            'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
          ),
          v.metadata({ examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }] }),
        ),
        wire_transfer_intention: v.pipe(
          v.nullable(
            v.object({
              account_number: v.pipe(v.string(), v.description('The destination account number.')),
              amount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The transfer amount in USD cents.'),
              ),
              message_to_recipient: v.pipe(
                v.string(),
                v.description("The message that will show on the recipient's bank statement."),
              ),
              routing_number: v.pipe(
                v.string(),
                v.description(
                  "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                ),
              ),
              transfer_id: v.pipe(v.string(), v.description('')),
            }),
          ),
          v.description(
            'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
          ),
          v.metadata({
            examples: [
              {
                account_number: '987654321',
                amount: 100,
                message_to_recipient: 'HELLO',
                routing_number: '101050001',
                transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
              },
            ],
          }),
        ),
        wire_transfer_rejection: v.pipe(
          v.nullable(v.object({ transfer_id: v.pipe(v.string(), v.description('')) })),
          v.description(
            'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
          ),
          v.metadata({ examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }] }),
        ),
      }),
      v.description(
        'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
      ),
      v.metadata({
        examples: [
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
    ),
    type: v.pipe(
      v.literal('transaction'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `transaction`.",
      ),
    ),
  }),
  v.description(
    "Transactions are the immutable additions and removals of money from your bank account. They're the equivalent of line items on your bank statement.",
  ),
  v.metadata({
    examples: [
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
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TransactionListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(TransactionSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Transaction objects'),
  v.metadata({
    examples: [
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
  }),
)

export type TransactionList = v.InferOutput<typeof TransactionListSchema>

export const UpdateACardParametersSchema = v.pipe(
  v.partial(
    v.object({
      billing_address: v.pipe(
        v.object({
          city: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The city of the billing address.'),
          ),
          line1: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The first line of the billing address.'),
          ),
          line2: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description('The second line of the billing address.'),
            ),
          ),
          postal_code: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The postal code of the billing address.'),
          ),
          state: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The US state of the billing address.'),
          ),
        }),
        v.description("The card's updated billing address."),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The description you choose to give the card.'),
      ),
      digital_wallet: v.pipe(
        v.partial(
          v.object({
            card_profile_id: v.pipe(
              v.string(),
              v.description(
                'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
              ),
            ),
            email: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description(
                'An email address that can be used to verify the cardholder via one-time passcode over email.',
              ),
            ),
            phone: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              v.description(
                'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
              ),
            ),
          }),
        ),
        v.description(
          'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
        ),
      ),
      status: v.pipe(
        v.picklist(['active', 'disabled', 'canceled']),
        v.description('The status to update the Card with.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ description: 'New description' }] }),
)

export type UpdateACardParameters = v.InferOutput<typeof UpdateACardParametersSchema>

export const UpdateALimitParametersSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.picklist(['inactive', 'active']),
      v.description('The status to update the limit with.'),
    ),
  }),
  v.metadata({ examples: [{ status: 'inactive' }] }),
)

export type UpdateALimitParameters = v.InferOutput<typeof UpdateALimitParametersSchema>

export const UpdateAnAccountNumberParametersSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The name you choose for the Account Number.'),
      ),
      status: v.pipe(
        v.picklist(['active', 'disabled', 'canceled']),
        v.description('This indicates if transfers can be made to the Account Number.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ status: 'disabled' }] }),
)

export type UpdateAnAccountNumberParameters = v.InferOutput<
  typeof UpdateAnAccountNumberParametersSchema
>

export const UpdateAnAccountParametersSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The new name of the Account.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ name: 'My renamed account' }] }),
)

export type UpdateAnAccountParameters = v.InferOutput<typeof UpdateAnAccountParametersSchema>

export const UpdateAnEventSubscriptionParametersSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.picklist(['active', 'disabled', 'deleted']),
        v.description('The status to update the Event Subscription with.'),
      ),
    }),
  ),
  v.metadata({ examples: [{}] }),
)

export type UpdateAnEventSubscriptionParameters = v.InferOutput<
  typeof UpdateAnEventSubscriptionParametersSchema
>

export const UpdateAnExternalAccountParametersSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The description you choose to give the external account.'),
      ),
      status: v.pipe(
        v.picklist(['active', 'archived']),
        v.description('The status of the External Account.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ description: 'New description' }] }),
)

export type UpdateAnExternalAccountParameters = v.InferOutput<
  typeof UpdateAnExternalAccountParametersSchema
>

export const WireDrawdownRequestSchema = v.pipe(
  v.object({
    account_number_id: v.pipe(
      v.string(),
      v.description(
        'The Account Number to which the recipient of this request is being requested to send funds.',
      ),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount being requested in cents.'),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
      ),
    ),
    fulfillment_transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If the recipient fulfills the drawdown request by sending funds, then this will be the identifier of the corresponding Transaction.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The Wire drawdown request identifier.')),
    message_to_recipient: v.pipe(
      v.string(),
      v.description('The message the recipient will see as part of the drawdown request.'),
    ),
    recipient_account_number: v.pipe(
      v.string(),
      v.description("The drawdown request's recipient's account number."),
    ),
    recipient_address_line1: v.pipe(
      v.nullable(v.string()),
      v.description("Line 1 of the drawdown request's recipient's address."),
    ),
    recipient_address_line2: v.pipe(
      v.nullable(v.string()),
      v.description("Line 2 of the drawdown request's recipient's address."),
    ),
    recipient_address_line3: v.pipe(
      v.nullable(v.string()),
      v.description("Line 3 of the drawdown request's recipient's address."),
    ),
    recipient_name: v.pipe(
      v.nullable(v.string()),
      v.description("The drawdown request's recipient's name."),
    ),
    recipient_routing_number: v.pipe(
      v.string(),
      v.description("The drawdown request's recipient's routing number."),
    ),
    status: v.pipe(
      v.picklist(['pending_submission', 'pending_response', 'fulfilled', 'refused']),
      v.description('The lifecycle status of the drawdown request.'),
    ),
    submission: v.pipe(
      v.nullable(
        v.object({
          input_message_accountability_data: v.pipe(
            v.string(),
            v.description(
              'The input message accountability data (IMAD) uniquely identifying the submission with Fedwire.',
            ),
          ),
        }),
      ),
      v.description(
        'After the drawdown request is submitted to Fedwire, this will contain supplemental details.',
      ),
      v.metadata({ examples: [{ input_message_accountability_data: '20220118MMQFMP0P000003' }] }),
    ),
    type: v.pipe(
      v.literal('wire_drawdown_request'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `wire_drawdown_request`.",
      ),
    ),
  }),
  v.description(
    'Wire drawdown requests enable you to request that someone else send you a wire. This feature is in beta; reach out to [support@increase.com](mailto:support@increase.com) to learn more.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WireDrawdownRequest = v.InferOutput<typeof WireDrawdownRequestSchema>

export const WireDrawdownRequestListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(WireDrawdownRequestSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Wire Drawdown Request objects'),
  v.metadata({
    examples: [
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
  }),
)

export type WireDrawdownRequestList = v.InferOutput<typeof WireDrawdownRequestListSchema>

export const WireTransferSchema = v.pipe(
  v.object({
    account_id: v.pipe(v.string(), v.description('The Account to which the transfer belongs.')),
    account_number: v.pipe(v.string(), v.description('The destination account number.')),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The transfer amount in USD cents.'),
    ),
    approval: v.pipe(
      v.nullable(
        v.object({
          approved_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
            ),
          ),
        }),
      ),
      v.description(
        'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
      ),
      v.metadata({ examples: [{ approved_at: '2020-01-31T23:59:59Z' }] }),
    ),
    beneficiary_address_line1: v.pipe(
      v.nullable(v.string()),
      v.description("The beneficiary's address line 1."),
    ),
    beneficiary_address_line2: v.pipe(
      v.nullable(v.string()),
      v.description("The beneficiary's address line 2."),
    ),
    beneficiary_address_line3: v.pipe(
      v.nullable(v.string()),
      v.description("The beneficiary's address line 3."),
    ),
    beneficiary_name: v.pipe(v.nullable(v.string()), v.description("The beneficiary's name.")),
    cancellation: v.pipe(
      v.nullable(
        v.object({
          canceled_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
            ),
          ),
        }),
      ),
      v.description(
        'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
      ),
      v.metadata({ examples: [{ canceled_at: '2020-01-31T23:59:59Z' }] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      ),
    ),
    currency: v.pipe(
      v.picklist(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD']),
      v.description(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For wire transfers this is always equal to `usd`.",
      ),
    ),
    external_account_id: v.pipe(
      v.nullable(v.string()),
      v.description('The identifier of the External Account the transfer was made to, if any.'),
    ),
    id: v.pipe(v.string(), v.description("The wire transfer's identifier.")),
    message_to_recipient: v.pipe(
      v.nullable(v.string()),
      v.description("The message that will show on the recipient's bank statement."),
    ),
    network: v.pipe(v.literal('wire'), v.description("The transfer's network.")),
    reversal: v.pipe(
      v.nullable(
        v.object({
          amount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The amount that was reversed.'),
          ),
          description: v.pipe(
            v.string(),
            v.description('The description on the reversal message from Fedwire.'),
          ),
          financial_institution_to_financial_institution_information: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Additional financial institution information included in the wire reversal.',
            ),
          ),
          input_cycle_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The Fedwire cycle date for the wire reversal.'),
          ),
          input_message_accountability_data: v.pipe(
            v.string(),
            v.description('The Fedwire transaction identifier.'),
          ),
          input_sequence_number: v.pipe(v.string(), v.description('The Fedwire sequence number.')),
          input_source: v.pipe(v.string(), v.description('The Fedwire input source identifier.')),
          previous_message_input_cycle_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The Fedwire cycle date for the wire transfer that was reversed.'),
          ),
          previous_message_input_message_accountability_data: v.pipe(
            v.string(),
            v.description(
              'The Fedwire transaction identifier for the wire transfer that was reversed.',
            ),
          ),
          previous_message_input_sequence_number: v.pipe(
            v.string(),
            v.description('The Fedwire sequence number for the wire transfer that was reversed.'),
          ),
          previous_message_input_source: v.pipe(
            v.string(),
            v.description(
              'The Fedwire input source identifier for the wire transfer that was reversed.',
            ),
          ),
          receiver_financial_institution_information: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Information included in the wire reversal for the receiving financial institution.',
            ),
          ),
        }),
      ),
      v.description('If your transfer is reversed, this will contain details of the reversal.'),
      v.metadata({
        examples: [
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
    ),
    routing_number: v.pipe(
      v.string(),
      v.description("The American Bankers' Association (ABA) Routing Transit Number (RTN)."),
    ),
    status: v.pipe(
      v.picklist([
        'canceled',
        'requires_attention',
        'pending_approval',
        'rejected',
        'reversed',
        'complete',
        'pending_creating',
      ]),
      v.description('The lifecycle status of the transfer.'),
    ),
    submission: v.pipe(
      v.nullable(
        v.object({
          input_message_accountability_data: v.pipe(
            v.string(),
            v.description('The accountability data for the submission.'),
          ),
          submitted_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When this wire transfer was submitted to Fedwire.'),
          ),
        }),
      ),
      v.description(
        'After the transfer is submitted to Fedwire, this will contain supplemental details.',
      ),
      v.metadata({
        examples: [
          {
            input_message_accountability_data: '20220118MMQFMP0P000002',
            submitted_at: '2020-01-31T23:59:59Z',
          },
        ],
      }),
    ),
    template_id: v.pipe(
      v.nullable(v.string()),
      v.description("If the transfer was created from a template, this will be the template's ID."),
    ),
    transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID for the transaction funding the transfer.'),
    ),
    type: v.pipe(
      v.literal('wire_transfer'),
      v.description(
        "A constant representing the object's type. For this resource it will always be `wire_transfer`.",
      ),
    ),
  }),
  v.description(
    'Wire transfers move funds between your Increase account and any other account accessible by Fedwire.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type WireTransfer = v.InferOutput<typeof WireTransferSchema>

export const WireTransferListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(WireTransferSchema), v.description('The contents of the list.')),
    next_cursor: v.pipe(v.nullable(v.string()), v.description('A pointer to a place in the list.')),
  }),
  v.description('A list of Wire Transfer objects'),
  v.metadata({
    examples: [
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
  }),
)

export type WireTransferList = v.InferOutput<typeof WireTransferListSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountNumbersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      status: v.pipe(
        v.picklist(['active', 'disabled', 'canceled']),
        v.description('The status to retrieve Account Numbers for.'),
      ),
      account_id: v.pipe(
        v.string(),
        v.description('Filter Account Numbers to those belonging to the specified Account.'),
      ),
    }),
  ),
  response: AccountNumberListSchema,
})

export const postAccountNumbersHandler = defineHandler({
  json: CreateAnAccountNumberParametersSchema,
  response: AccountNumberSchema,
})

export const getAccountNumbersAccountNumberIdHandler = defineHandler({
  param: v.object({
    account_number_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account Number to retrieve.'),
    ),
  }),
  response: AccountNumberSchema,
})

export const patchAccountNumbersAccountNumberIdHandler = defineHandler({
  param: v.object({
    account_number_id: v.pipe(v.string(), v.description('The identifier of the Account Number.')),
  }),
  json: UpdateAnAccountNumberParametersSchema,
  response: AccountNumberSchema,
})

export const getAccountStatementsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      account_id: v.pipe(
        v.string(),
        v.description('Filter Account Statements to those belonging to the specified Account.'),
      ),
      'statement_period_start.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'statement_period_start.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'statement_period_start.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'statement_period_start.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
    }),
  ),
  response: AccountStatementListSchema,
})

export const getAccountStatementsAccountStatementIdHandler = defineHandler({
  param: v.object({
    account_statement_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account Statement to retrieve.'),
    ),
  }),
  response: AccountStatementSchema,
})

export const getAccountTransfersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      account_id: v.pipe(
        v.string(),
        v.description(
          'Filter Account Transfers to those that originated from the specified Account.',
        ),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
    }),
  ),
  response: AccountTransferListSchema,
})

export const postAccountTransfersHandler = defineHandler({
  json: CreateAnAccountTransferParametersSchema,
  response: AccountTransferSchema,
})

export const getAccountTransfersAccountTransferIdHandler = defineHandler({
  param: v.object({
    account_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account Transfer.'),
    ),
  }),
  response: AccountTransferSchema,
})

export const postAccountTransfersAccountTransferIdApproveHandler = defineHandler({
  param: v.object({
    account_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account Transfer to approve.'),
    ),
  }),
  response: AccountTransferSchema,
})

export const postAccountTransfersAccountTransferIdCancelHandler = defineHandler({
  param: v.object({
    account_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the pending Account Transfer to cancel.'),
    ),
  }),
  response: AccountTransferSchema,
})

export const getAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      entity_id: v.pipe(
        v.string(),
        v.description('Filter Accounts for those belonging to the specified Entity.'),
      ),
      status: v.pipe(
        v.picklist(['open', 'closed']),
        v.description('Filter Accounts for those with the specified status.'),
      ),
    }),
  ),
  response: AccountListSchema,
})

export const postAccountsHandler = defineHandler({
  json: CreateAnAccountParametersSchema,
  response: AccountSchema,
})

export const getAccountsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(v.string(), v.description('The identifier of the Account to retrieve.')),
  }),
  response: AccountSchema,
})

export const patchAccountsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(v.string(), v.description('The identifier of the Account to update.')),
  }),
  json: UpdateAnAccountParametersSchema,
  response: AccountSchema,
})

export const postAccountsAccountIdCloseHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(v.string(), v.description('The identifier of the Account to close.')),
  }),
  response: AccountSchema,
})

export const getAchPrenotificationsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
    }),
  ),
  response: AchPrenotificationListSchema,
})

export const postAchPrenotificationsHandler = defineHandler({
  json: CreateAnAchPrenotificationParametersSchema,
  response: AchPrenotificationSchema,
})

export const getAchPrenotificationsAchPrenotificationIdHandler = defineHandler({
  param: v.object({
    ach_prenotification_id: v.pipe(
      v.string(),
      v.description('The identifier of the ACH Prenotification to retrieve.'),
    ),
  }),
  response: AchPrenotificationSchema,
})

export const getAchTransfersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      account_id: v.pipe(
        v.string(),
        v.description('Filter ACH Transfers to those that originated from the specified Account.'),
      ),
      external_account_id: v.pipe(
        v.string(),
        v.description('Filter ACH Transfers to those made to the specified External Account.'),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
    }),
  ),
  response: AchTransferListSchema,
})

export const postAchTransfersHandler = defineHandler({
  json: CreateAnAchTransferParametersSchema,
  response: AchTransferSchema,
})

export const getAchTransfersAchTransferIdHandler = defineHandler({
  param: v.object({
    ach_transfer_id: v.pipe(v.string(), v.description('The identifier of the ACH Transfer.')),
  }),
  response: AchTransferSchema,
})

export const postAchTransfersAchTransferIdApproveHandler = defineHandler({
  param: v.object({
    ach_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the ACH Transfer to approve.'),
    ),
  }),
  response: AchTransferSchema,
})

export const postAchTransfersAchTransferIdCancelHandler = defineHandler({
  param: v.object({
    ach_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the pending ACH Transfer to cancel.'),
    ),
  }),
  response: AchTransferSchema,
})

export const getCardDisputesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'status.in': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['pending_reviewing', 'accepted', 'rejected'])),
        ),
        v.description(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      ),
    }),
  ),
  response: CardDisputeListSchema,
})

export const postCardDisputesHandler = defineHandler({
  json: CreateACardDisputeParametersSchema,
  response: CardDisputeSchema,
})

export const getCardDisputesCardDisputeIdHandler = defineHandler({
  param: v.object({
    card_dispute_id: v.pipe(v.string(), v.description('The identifier of the Card Dispute.')),
  }),
  response: CardDisputeSchema,
})

export const getCardProfilesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      'status.in': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['pending', 'rejected', 'active', 'archived'])),
        ),
        v.description(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      ),
    }),
  ),
  response: CardProfileListSchema,
})

export const postCardProfilesHandler = defineHandler({
  json: CreateACardProfileParametersSchema,
  response: CardProfileSchema,
})

export const getCardProfilesCardProfileIdHandler = defineHandler({
  param: v.object({
    card_profile_id: v.pipe(v.string(), v.description('The identifier of the Card Profile.')),
  }),
  response: CardProfileSchema,
})

export const getCardsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      account_id: v.pipe(
        v.string(),
        v.description('Filter Cards to ones belonging to the specified Account.'),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
    }),
  ),
  response: CardListSchema,
})

export const postCardsHandler = defineHandler({
  json: CreateACardParametersSchema,
  response: CardSchema,
})

export const getCardsCardIdHandler = defineHandler({
  param: v.object({ card_id: v.pipe(v.string(), v.description('The identifier of the Card.')) }),
  response: CardSchema,
})

export const patchCardsCardIdHandler = defineHandler({
  param: v.object({ card_id: v.pipe(v.string(), v.description('The card identifier.')) }),
  json: UpdateACardParametersSchema,
  response: CardSchema,
})

export const getCardsCardIdDetailsHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.description('The identifier of the Card to retrieve details for.'),
    ),
  }),
  response: CardDetailsSchema,
})

export const getCheckDepositsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      account_id: v.pipe(
        v.string(),
        v.description('Filter Check Deposits to those belonging to the specified Account.'),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
    }),
  ),
  response: CheckDepositListSchema,
})

export const postCheckDepositsHandler = defineHandler({
  json: CreateACheckDepositParametersSchema,
  response: CheckDepositSchema,
})

export const getCheckDepositsCheckDepositIdHandler = defineHandler({
  param: v.object({
    check_deposit_id: v.pipe(
      v.string(),
      v.description('The identifier of the Check Deposit to retrieve.'),
    ),
  }),
  response: CheckDepositSchema,
})

export const getCheckTransfersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      account_id: v.pipe(
        v.string(),
        v.description(
          'Filter Check Transfers to those that originated from the specified Account.',
        ),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
    }),
  ),
  response: CheckTransferListSchema,
})

export const postCheckTransfersHandler = defineHandler({
  json: CreateACheckTransferParametersSchema,
  response: CheckTransferSchema,
})

export const getCheckTransfersCheckTransferIdHandler = defineHandler({
  param: v.object({
    check_transfer_id: v.pipe(v.string(), v.description('The identifier of the Check Transfer.')),
  }),
  response: CheckTransferSchema,
})

export const postCheckTransfersCheckTransferIdApproveHandler = defineHandler({
  param: v.object({
    check_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the Check Transfer to approve.'),
    ),
  }),
  response: CheckTransferSchema,
})

export const postCheckTransfersCheckTransferIdCancelHandler = defineHandler({
  param: v.object({
    check_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the pending Check Transfer to cancel.'),
    ),
  }),
  response: CheckTransferSchema,
})

export const postCheckTransfersCheckTransferIdStopPaymentHandler = defineHandler({
  param: v.object({
    check_transfer_id: v.pipe(v.string(), v.description('The identifier of the Check Transfer.')),
  }),
  response: CheckTransferSchema,
})

export const getDeclinedTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      account_id: v.pipe(
        v.string(),
        v.description('Filter Declined Transactions to ones belonging to the specified Account.'),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      route_id: v.pipe(
        v.string(),
        v.description('Filter Declined Transactions to those belonging to the specified route.'),
      ),
    }),
  ),
  response: DeclinedTransactionListSchema,
})

export const getDeclinedTransactionsDeclinedTransactionIdHandler = defineHandler({
  param: v.object({
    declined_transaction_id: v.pipe(
      v.string(),
      v.description('The identifier of the Declined Transaction.'),
    ),
  }),
  response: DeclinedTransactionSchema,
})

export const getDigitalWalletTokensHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      card_id: v.pipe(
        v.string(),
        v.description('Filter Digital Wallet Tokens to ones belonging to the specified Card.'),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
    }),
  ),
  response: DigitalWalletTokenListSchema,
})

export const getDigitalWalletTokensDigitalWalletTokenIdHandler = defineHandler({
  param: v.object({
    digital_wallet_token_id: v.pipe(
      v.string(),
      v.description('The identifier of the Digital Wallet Token.'),
    ),
  }),
  response: DigitalWalletTokenSchema,
})

export const getDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      entity_id: v.pipe(
        v.string(),
        v.description('Filter Documents to ones belonging to the specified Entity.'),
      ),
      'category.in': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('form_1099_int')),
        ),
        v.description(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
    }),
  ),
  response: DocumentListSchema,
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: v.object({
    document_id: v.pipe(v.string(), v.description('The identifier of the Document to retrieve.')),
  }),
  response: DocumentSchema,
})

export const getEntitiesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
    }),
  ),
  response: EntityListSchema,
})

export const postEntitiesHandler = defineHandler({
  json: CreateAnEntityParametersSchema,
  response: EntitySchema,
})

export const getEntitiesEntityIdHandler = defineHandler({
  param: v.object({
    entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
  }),
  response: EntitySchema,
})

export const postEntitiesEntityIdSupplementalDocumentsHandler = defineHandler({
  param: v.object({
    entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
  }),
  json: CreateASupplementalDocumentForAnEntityParametersSchema,
  response: EntitySchema,
})

export const getEventSubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
    }),
  ),
  response: EventSubscriptionListSchema,
})

export const postEventSubscriptionsHandler = defineHandler({
  json: CreateAnEventSubscriptionParametersSchema,
  response: EventSubscriptionSchema,
})

export const getEventSubscriptionsEventSubscriptionIdHandler = defineHandler({
  param: v.object({
    event_subscription_id: v.pipe(
      v.string(),
      v.description('The identifier of the Event Subscription.'),
    ),
  }),
  response: EventSubscriptionSchema,
})

export const patchEventSubscriptionsEventSubscriptionIdHandler = defineHandler({
  param: v.object({
    event_subscription_id: v.pipe(
      v.string(),
      v.description('The identifier of the Event Subscription.'),
    ),
  }),
  json: UpdateAnEventSubscriptionParametersSchema,
  response: EventSubscriptionSchema,
})

export const getEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'category.in': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        v.description(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      ),
      associated_object_id: v.pipe(
        v.string(),
        v.description(
          'Filter Events to those belonging to the object with the provided identifier.',
        ),
      ),
    }),
  ),
  response: EventListSchema,
})

export const getEventsEventIdHandler = defineHandler({
  param: v.object({ event_id: v.pipe(v.string(), v.description('The identifier of the Event.')) }),
  response: EventSchema,
})

export const getExternalAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      'status.in': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['active', 'archived'])),
        ),
        v.description(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      ),
    }),
  ),
  response: ExternalAccountListSchema,
})

export const postExternalAccountsHandler = defineHandler({
  json: CreateAnExternalAccountParametersSchema,
  response: ExternalAccountSchema,
})

export const getExternalAccountsExternalAccountIdHandler = defineHandler({
  param: v.object({
    external_account_id: v.pipe(
      v.string(),
      v.description('The identifier of the External Account.'),
    ),
  }),
  response: ExternalAccountSchema,
})

export const patchExternalAccountsExternalAccountIdHandler = defineHandler({
  param: v.object({
    external_account_id: v.pipe(v.string(), v.description('The external account identifier.')),
  }),
  json: UpdateAnExternalAccountParametersSchema,
  response: ExternalAccountSchema,
})

export const getFilesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'purpose.in': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        v.description(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      ),
    }),
  ),
  response: FileListSchema,
})

export const postFilesHandler = defineHandler({
  form: CreateAFileParametersSchema,
  response: FileSchema,
})

export const getFilesFileIdHandler = defineHandler({
  param: v.object({ file_id: v.pipe(v.string(), v.description('The identifier of the File.')) }),
  response: FileSchema,
})

export const getGroupsCurrentHandler = defineHandler({ response: GroupSchema })

export const getInboundAchTransferReturnsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
    }),
  ),
  response: InboundAchTransferReturnListSchema,
})

export const postInboundAchTransferReturnsHandler = defineHandler({
  json: CreateAnAchReturnParametersSchema,
  response: InboundAchTransferReturnSchema,
})

export const getInboundAchTransferReturnsInboundAchTransferReturnIdHandler = defineHandler({
  param: v.object({
    inbound_ach_transfer_return_id: v.pipe(
      v.string(),
      v.description('The identifier of the Inbound ACH Transfer Return to retrieve.'),
    ),
  }),
  response: InboundAchTransferReturnSchema,
})

export const getInboundWireDrawdownRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
    }),
  ),
  response: InboundWireDrawdownRequestListSchema,
})

export const getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdHandler = defineHandler({
  param: v.object({
    inbound_wire_drawdown_request_id: v.pipe(
      v.string(),
      v.description('The identifier of the Inbound Wire Drawdown Request to retrieve.'),
    ),
  }),
  response: InboundWireDrawdownRequestSchema,
})

export const getLimitsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      model_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The model to retrieve limits for.'),
      ),
      status: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('The status to retrieve limits for.'),
      ),
    }),
  ),
  response: LimitListSchema,
})

export const postLimitsHandler = defineHandler({
  json: CreateALimitParametersSchema,
  response: LimitSchema,
})

export const getLimitsLimitIdHandler = defineHandler({
  param: v.object({
    limit_id: v.pipe(v.string(), v.description('The identifier of the Limit to retrieve.')),
  }),
  response: LimitSchema,
})

export const patchLimitsLimitIdHandler = defineHandler({
  param: v.object({ limit_id: v.pipe(v.string(), v.description('The limit to update.')) }),
  json: UpdateALimitParametersSchema,
  response: LimitSchema,
})

export const getOauthConnectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
    }),
  ),
  response: OauthConnectionListSchema,
})

export const getOauthConnectionsOauthConnectionIdHandler = defineHandler({
  param: v.object({
    oauth_connection_id: v.pipe(
      v.string(),
      v.description('The identifier of the OAuth Connection.'),
    ),
  }),
  response: OauthConnectionSchema,
})

export const getPendingTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      account_id: v.pipe(
        v.string(),
        v.description('Filter pending transactions to those belonging to the specified Account.'),
      ),
      route_id: v.pipe(
        v.string(),
        v.description('Filter pending transactions to those belonging to the specified Route.'),
      ),
      source_id: v.pipe(
        v.string(),
        v.description('Filter pending transactions to those caused by the specified source.'),
      ),
      'status.in': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['pending', 'complete'])),
        ),
        v.description(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      ),
    }),
  ),
  response: PendingTransactionListSchema,
})

export const getPendingTransactionsPendingTransactionIdHandler = defineHandler({
  param: v.object({
    pending_transaction_id: v.pipe(
      v.string(),
      v.description('The identifier of the Pending Transaction.'),
    ),
  }),
  response: PendingTransactionSchema,
})

export const getRealTimeDecisionsRealTimeDecisionIdHandler = defineHandler({
  param: v.object({
    real_time_decision_id: v.pipe(
      v.string(),
      v.description('The identifier of the Real-Time Decision.'),
    ),
  }),
  response: RealTimeDecisionSchema,
})

export const postRealTimeDecisionsRealTimeDecisionIdActionHandler = defineHandler({
  param: v.object({
    real_time_decision_id: v.pipe(
      v.string(),
      v.description('The identifier of the Real-Time Decision.'),
    ),
  }),
  json: ActionARealTimeDecisionParametersSchema,
  response: RealTimeDecisionSchema,
})

export const getRoutingNumbersHandler = defineHandler({
  query: v.object({
    cursor: v.optional(
      v.pipe(v.string(), v.description('Return the page of entries after this one.')),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
    ),
    routing_number: v.pipe(
      v.pipe(v.string(), v.codePoints(9)),
      v.description('Filter financial institutions by routing number.'),
    ),
  }),
  response: RoutingNumberListSchema,
})

export const postSimulationsAccountStatementsHandler = defineHandler({
  json: SimulateAnAccountStatementBeingCreatedParametersSchema,
  response: AccountStatementSchema,
})

export const postSimulationsAccountTransfersAccountTransferIdCompleteHandler = defineHandler({
  param: v.object({
    account_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the Account Transfer you wish to complete.'),
    ),
  }),
  response: AccountTransferSchema,
})

export const postSimulationsAchTransfersAchTransferIdReturnHandler = defineHandler({
  param: v.object({
    ach_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the ACH Transfer you wish to return.'),
    ),
  }),
  json: ReturnASandboxAchTransferParametersSchema,
  response: AchTransferSchema,
})

export const postSimulationsAchTransfersAchTransferIdSubmitHandler = defineHandler({
  param: v.object({
    ach_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the ACH Transfer you wish to submit.'),
    ),
  }),
  response: AchTransferSchema,
})

export const postSimulationsCardAuthorizationsHandler = defineHandler({
  json: SimulateAnAuthorizationOnACardParametersSchema,
  response: InboundCardAuthorizationSimulationResultSchema,
})

export const postSimulationsCardDisputesCardDisputeIdActionHandler = defineHandler({
  param: v.object({
    card_dispute_id: v.pipe(v.string(), v.description('The dispute you would like to action.')),
  }),
  json: SimulatesAdvancingTheStateOfACardDisputeParametersSchema,
  response: CardDisputeSchema,
})

export const postSimulationsCardRefundsHandler = defineHandler({
  json: SimulateARefundOnACardParametersSchema,
  response: TransactionSchema,
})

export const postSimulationsCardSettlementsHandler = defineHandler({
  json: SimulateSettlingACardAuthorizationParametersSchema,
  response: TransactionSchema,
})

export const postSimulationsCheckDepositsCheckDepositIdRejectHandler = defineHandler({
  param: v.object({
    check_deposit_id: v.pipe(
      v.string(),
      v.description('The identifier of the Check Deposit you wish to reject.'),
    ),
  }),
  response: CheckDepositSchema,
})

export const postSimulationsCheckDepositsCheckDepositIdReturnHandler = defineHandler({
  param: v.object({
    check_deposit_id: v.pipe(
      v.string(),
      v.description('The identifier of the Check Deposit you wish to return.'),
    ),
  }),
  response: CheckDepositSchema,
})

export const postSimulationsCheckDepositsCheckDepositIdSubmitHandler = defineHandler({
  param: v.object({
    check_deposit_id: v.pipe(
      v.string(),
      v.description('The identifier of the Check Deposit you wish to submit.'),
    ),
  }),
  response: CheckDepositSchema,
})

export const postSimulationsCheckTransfersCheckTransferIdDepositHandler = defineHandler({
  param: v.object({
    check_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the Check Transfer you wish to mark deposited.'),
    ),
  }),
  response: CheckTransferSchema,
})

export const postSimulationsCheckTransfersCheckTransferIdMailHandler = defineHandler({
  param: v.object({
    check_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the Check Transfer you wish to mail.'),
    ),
  }),
  response: CheckTransferSchema,
})

export const postSimulationsDigitalWalletTokenRequestsHandler = defineHandler({
  json: SimulateDigitalWalletProvisioningForACardParametersSchema,
  response: InboundDigitalWalletTokenRequestSimulationResultSchema,
})

export const postSimulationsDocumentsHandler = defineHandler({
  json: SimulateATaxDocumentBeingCreatedParametersSchema,
  response: DocumentSchema,
})

export const postSimulationsInboundAchTransfersHandler = defineHandler({
  json: SimulateAnAchTransferToYourAccountParametersSchema,
  response: InboundAchTransferSimulationResultSchema,
})

export const postSimulationsInboundRealTimePaymentsTransfersHandler = defineHandler({
  json: SimulateARealTimePaymentsTransferToYourAccountParametersSchema,
  response: InboundRealTimePaymentsTransferSimulationResultSchema,
})

export const postSimulationsInboundWireDrawdownRequestsHandler = defineHandler({
  json: SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema,
  response: InboundWireDrawdownRequestSchema,
})

export const postSimulationsInboundWireTransfersHandler = defineHandler({
  json: SimulateAWireTransferToYourAccountParametersSchema,
  response: InboundWireTransferSimulationResultSchema,
})

export const postSimulationsWireTransfersWireTransferIdReverseHandler = defineHandler({
  param: v.object({
    wire_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the Wire Transfer you wish to reverse.'),
    ),
  }),
  response: WireTransferSchema,
})

export const postSimulationsWireTransfersWireTransferIdSubmitHandler = defineHandler({
  param: v.object({
    wire_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the Wire Transfer you wish to submit.'),
    ),
  }),
  response: WireTransferSchema,
})

export const getTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      account_id: v.pipe(
        v.string(),
        v.description('Filter Transactions for those belonging to the specified Account.'),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'category.in': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        v.description(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      ),
      route_id: v.pipe(
        v.string(),
        v.description('Filter Transactions for those belonging to the specified route.'),
      ),
    }),
  ),
  response: TransactionListSchema,
})

export const getTransactionsTransactionIdHandler = defineHandler({
  param: v.object({
    transaction_id: v.pipe(
      v.string(),
      v.description('The identifier of the Transaction to retrieve.'),
    ),
  }),
  response: TransactionSchema,
})

export const getWireDrawdownRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
    }),
  ),
  response: WireDrawdownRequestListSchema,
})

export const postWireDrawdownRequestsHandler = defineHandler({
  json: CreateAWireDrawdownRequestParametersSchema,
  response: WireDrawdownRequestSchema,
})

export const getWireDrawdownRequestsWireDrawdownRequestIdHandler = defineHandler({
  param: v.object({
    wire_drawdown_request_id: v.pipe(
      v.string(),
      v.description('The identifier of the Wire Drawdown Request to retrieve.'),
    ),
  }),
  response: WireDrawdownRequestSchema,
})

export const getWireTransfersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        v.description(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      ),
      account_id: v.pipe(
        v.string(),
        v.description('Filter Wire Transfers to those belonging to the specified Account.'),
      ),
      external_account_id: v.pipe(
        v.string(),
        v.description('Filter Wire Transfers to those made to the specified External Account.'),
      ),
      'created_at.after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
      'created_at.on_or_before': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
      ),
    }),
  ),
  response: WireTransferListSchema,
})

export const postWireTransfersHandler = defineHandler({
  json: CreateAWireTransferParametersSchema,
  response: WireTransferSchema,
})

export const getWireTransfersWireTransferIdHandler = defineHandler({
  param: v.object({
    wire_transfer_id: v.pipe(v.string(), v.description('The identifier of the Wire Transfer.')),
  }),
  response: WireTransferSchema,
})

export const postWireTransfersWireTransferIdApproveHandler = defineHandler({
  param: v.object({
    wire_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the Wire Transfer to approve.'),
    ),
  }),
  response: WireTransferSchema,
})

export const postWireTransfersWireTransferIdCancelHandler = defineHandler({
  param: v.object({
    wire_transfer_id: v.pipe(
      v.string(),
      v.description('The identifier of the pending Wire Transfer to cancel.'),
    ),
  }),
  response: WireTransferSchema,
})
