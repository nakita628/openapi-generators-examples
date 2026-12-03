import { Type, type Static } from 'typebox'

export const AccountSchema = Type.Object(
  {
    balances: Type.Object(
      {
        available_balance: Type.Integer({
          description:
            "The Account's available balance, representing the current balance less any open Pending Transactions on the Account.",
        }),
        current_balance: Type.Integer({
          description:
            "The Account's current balance, representing the sum of all posted Transactions on the Account.",
        }),
      },
      {
        description:
          "The Account's balances in the minor unit of its currency. For dollars, for example, these values will represent cents.",
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account was created.',
    }),
    currency: Type.Union(
      [
        Type.Literal('CAD'),
        Type.Literal('CHF'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('JPY'),
        Type.Literal('USD'),
      ],
      {
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Account currency.',
      },
    ),
    entity_id: Type.Union([
      Type.String({ description: 'The identifier for the Entity the Account belongs to.' }),
      Type.Null(),
    ]),
    id: Type.String({ description: 'The Account identifier.' }),
    informational_entity_id: Type.Union([
      Type.String({
        description:
          'The identifier of an Entity that, while not owning the Account, is associated with its activity.',
      }),
      Type.Null(),
    ]),
    interest_accrued: Type.String({
      description:
        'The interest accrued but not yet paid, expressed as a string containing a floating-point value.',
    }),
    interest_accrued_at: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The latest [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which interest was accrued.',
      }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'The name you choose for the Account.' }),
    status: Type.Union([Type.Literal('open'), Type.Literal('closed')], {
      description: 'The status of the Account.',
    }),
    type: Type.Literal('account', {
      description:
        "A constant representing the object's type. For this resource it will always be `account`.",
    }),
  },
  {
    ref: 'account',
    description:
      'Accounts are your bank accounts with Increase. They store money, receive transfers, and send payments. They earn interest and have depository insurance.',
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
  },
)

export type Account = Static<typeof AccountSchema>

export const AccountListSchema = Type.Object(
  {
    data: Type.Array(AccountSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'account_list',
    description: 'A list of Account objects',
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
  },
)

export type AccountList = Static<typeof AccountListSchema>

export const AccountNumberSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier for the account this Account Number belongs to.',
    }),
    account_number: Type.String({ description: 'The account number.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Number was created.',
    }),
    id: Type.String({ description: 'The Account Number identifier.' }),
    name: Type.String({ description: 'The name you choose for the Account Number.' }),
    routing_number: Type.String({
      description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
    }),
    status: Type.Union(
      [Type.Literal('active'), Type.Literal('disabled'), Type.Literal('canceled')],
      { description: 'This indicates if payments can be made to the Account Number.' },
    ),
    type: Type.Literal('account_number', {
      description:
        "A constant representing the object's type. For this resource it will always be `account_number`.",
    }),
  },
  {
    ref: 'account_number',
    description:
      'Each account can have multiple account and routing numbers. We recommend that you use a set per vendor. This is similar to how you use different passwords for different websites. Account numbers can also be used to seamlessly reconcile inbound payments. Generating a unique account number per vendor ensures you always know the originator of an incoming payment.',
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
  },
)

export type AccountNumber = Static<typeof AccountNumberSchema>

export const AccountNumberListSchema = Type.Object(
  {
    data: Type.Array(AccountNumberSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'account_number_list',
    description: 'A list of Account Number objects',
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
  },
)

export type AccountNumberList = Static<typeof AccountNumberListSchema>

export const AccountStatementSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier for the Account this Account Statement belongs to.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Statement was created.',
    }),
    ending_balance: Type.Integer({
      description: "The Account's balance at the start of its statement period.",
    }),
    file_id: Type.String({
      description: 'The identifier of the File containing a PDF of the statement.',
    }),
    id: Type.String({ description: 'The Account Statement identifier.' }),
    starting_balance: Type.Integer({
      description: "The Account's balance at the start of its statement period.",
    }),
    statement_period_end: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the end of the period the Account Statement covers.',
    }),
    statement_period_start: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the start of the period the Account Statement covers.',
    }),
    type: Type.Literal('account_statement', {
      description:
        "A constant representing the object's type. For this resource it will always be `account_statement`.",
    }),
  },
  {
    ref: 'account_statement',
    description:
      "Account Statements are generated monthly for every active Account. You can access the statement's data via the API or retrieve a PDF with its details via its associated File.",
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
  },
)

export type AccountStatement = Static<typeof AccountStatementSchema>

export const AccountStatementListSchema = Type.Object(
  {
    data: Type.Array(AccountStatementSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'account_statement_list',
    description: 'A list of Account Statement objects',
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
  },
)

export type AccountStatementList = Static<typeof AccountStatementListSchema>

export const AccountTransferSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The Account to which the transfer belongs.' }),
    amount: Type.Integer({
      description:
        'The transfer amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
    }),
    approval: Type.Union([
      Type.Object(
        {
          approved_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
          }),
        },
        {
          description:
            'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
          examples: [{ approved_at: '2020-01-31T23:59:59Z' }],
        },
      ),
      Type.Null(),
    ]),
    cancellation: Type.Union([
      Type.Object(
        {
          canceled_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
          }),
        },
        {
          description:
            'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
          examples: [{ canceled_at: '2020-01-31T23:59:59Z' }],
        },
      ),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
    }),
    currency: Type.Union(
      [
        Type.Literal('CAD'),
        Type.Literal('CHF'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('JPY'),
        Type.Literal('USD'),
      ],
      {
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
      },
    ),
    description: Type.String({
      description: 'The description that will show on the transactions.',
    }),
    destination_account_id: Type.String({ description: "The destination account's identifier." }),
    destination_transaction_id: Type.Union([
      Type.String({ description: 'The ID for the transaction receiving the transfer.' }),
      Type.Null(),
    ]),
    id: Type.String({ description: "The account transfer's identifier." }),
    network: Type.Literal('account', { description: "The transfer's network." }),
    status: Type.Union(
      [
        Type.Literal('pending_submission'),
        Type.Literal('pending_approval'),
        Type.Literal('canceled'),
        Type.Literal('requires_attention'),
        Type.Literal('flagged_by_operator'),
        Type.Literal('complete'),
      ],
      { description: 'The lifecycle status of the transfer.' },
    ),
    template_id: Type.Union([
      Type.String({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
      Type.Null(),
    ]),
    transaction_id: Type.Union([
      Type.String({ description: 'The ID for the transaction funding the transfer.' }),
      Type.Null(),
    ]),
    type: Type.Literal('account_transfer', {
      description:
        "A constant representing the object's type. For this resource it will always be `account_transfer`.",
    }),
  },
  {
    ref: 'account_transfer',
    description: 'Account transfers move funds between your own accounts at Increase.',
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
  },
)

export type AccountTransfer = Static<typeof AccountTransferSchema>

export const AccountTransferListSchema = Type.Object(
  {
    data: Type.Array(AccountTransferSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'account_transfer_list',
    description: 'A list of Account Transfer objects',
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
  },
)

export type AccountTransferList = Static<typeof AccountTransferListSchema>

export const AchPrenotificationSchema = Type.Object(
  {
    account_number: Type.String({ description: 'The destination account number.' }),
    addendum: Type.Union([
      Type.String({ description: 'Additional information for the recipient.' }),
      Type.Null(),
    ]),
    company_descriptive_date: Type.Union([
      Type.String({ description: 'The description of the date of the notification.' }),
      Type.Null(),
    ]),
    company_discretionary_data: Type.Union([
      Type.String({ description: 'Optional data associated with the notification.' }),
      Type.Null(),
    ]),
    company_entry_description: Type.Union([
      Type.String({ description: 'The description of the notification.' }),
      Type.Null(),
    ]),
    company_name: Type.Union([
      Type.String({ description: 'The name by which you know the company.' }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the prenotification was created.',
    }),
    credit_debit_indicator: Type.Union([
      Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
        description: 'If the notification is for a future credit or debit.',
      }),
      Type.Null(),
    ]),
    effective_date: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
      Type.Null(),
    ]),
    id: Type.String({ description: "The ACH Prenotification's identifier." }),
    prenotification_return: Type.Union([
      Type.Object(
        {
          created_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Prenotification was returned.',
          }),
          return_reason_code: Type.String({ description: 'Why the Prenotification was returned.' }),
        },
        {
          description:
            'If your prenotification is returned, this will contain details of the return.',
          examples: [
            {
              created_at: '2020-01-31T23:59:59Z',
              return_reason_code: 'corporate_customer_advised_not_authorized',
            },
          ],
        },
      ),
      Type.Null(),
    ]),
    routing_number: Type.String({
      description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
    }),
    status: Type.Union(
      [
        Type.Literal('pending_submitting'),
        Type.Literal('requires_attention'),
        Type.Literal('returned'),
        Type.Literal('submitted'),
      ],
      { description: 'The lifecycle status of the ACH Prenotification.' },
    ),
    type: Type.Literal('ach_prenotification', {
      description:
        "A constant representing the object's type. For this resource it will always be `ach_prenotification`.",
    }),
  },
  {
    ref: 'ach_prenotification',
    description:
      'ACH Prenotifications are one way you can verify account and routing numbers by Automated Clearing House (ACH).',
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
  },
)

export type AchPrenotification = Static<typeof AchPrenotificationSchema>

export const AchPrenotificationListSchema = Type.Object(
  {
    data: Type.Array(AchPrenotificationSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ach_prenotification_list',
    description: 'A list of ACH Prenotification objects',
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
  },
)

export type AchPrenotificationList = Static<typeof AchPrenotificationListSchema>

export const AchTransferSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The Account to which the transfer belongs.' }),
    account_number: Type.String({ description: 'The destination account number.' }),
    addendum: Type.Union([
      Type.String({ description: 'Additional information that will be sent to the recipient.' }),
      Type.Null(),
    ]),
    amount: Type.Integer({
      description:
        'The transfer amount in USD cents. A positive amount indicates a credit transfer pushing funds to the receiving account. A negative amount indicates a debit transfer pulling funds from the receiving account.',
    }),
    approval: Type.Union([
      Type.Object(
        {
          approved_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
          }),
        },
        {
          description:
            'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
          examples: [{ approved_at: '2020-01-31T23:59:59Z' }],
        },
      ),
      Type.Null(),
    ]),
    cancellation: Type.Union([
      Type.Object(
        {
          canceled_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
          }),
        },
        {
          description:
            'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
          examples: [{ canceled_at: '2020-01-31T23:59:59Z' }],
        },
      ),
      Type.Null(),
    ]),
    company_descriptive_date: Type.Union([
      Type.String({ description: 'The description of the date of the transfer.' }),
      Type.Null(),
    ]),
    company_discretionary_data: Type.Union([
      Type.String({ description: 'The data you chose to associate with the transfer.' }),
      Type.Null(),
    ]),
    company_entry_description: Type.Union([
      Type.String({
        description: 'The description of the transfer you set to be shown to the recipient.',
      }),
      Type.Null(),
    ]),
    company_name: Type.Union([
      Type.String({ description: 'The name by which the recipient knows you.' }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
    }),
    currency: Type.Union(
      [
        Type.Literal('CAD'),
        Type.Literal('CHF'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('JPY'),
        Type.Literal('USD'),
      ],
      {
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For ACH transfers this is always equal to `usd`.",
      },
    ),
    external_account_id: Type.Union([
      Type.String({
        description: 'The identifier of the External Account the transfer was made to, if any.',
      }),
      Type.Null(),
    ]),
    funding: Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
      description: 'The type of the account to which the transfer will be sent.',
    }),
    id: Type.String({ description: "The ACH transfer's identifier." }),
    individual_id: Type.Union([
      Type.String({ description: 'Your identifer for the transfer recipient.' }),
      Type.Null(),
    ]),
    individual_name: Type.Union([
      Type.String({
        description:
          "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
      }),
      Type.Null(),
    ]),
    network: Type.Literal('ach', { description: "The transfer's network." }),
    notification_of_change: Type.Union([
      Type.Object(
        {
          change_code: Type.String({ description: 'The type of change that occurred.' }),
          corrected_data: Type.String({ description: 'The corrected data.' }),
          created_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the notification occurred.',
          }),
        },
        {
          description:
            'If the receiving bank accepts the transfer but notifies that future transfers should use different details, this will contain those details.',
          examples: [
            {
              change_code: 'incorrect_transaction_code',
              corrected_data: '32',
              created_at: '2020-01-31T23:59:59Z',
            },
          ],
        },
      ),
      Type.Null(),
    ]),
    return: Type.Union([
      Type.Object(
        {
          created_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
          }),
          return_reason_code: Type.Union(
            [
              Type.Literal('insufficient_fund'),
              Type.Literal('no_account'),
              Type.Literal('account_closed'),
              Type.Literal('invalid_account_number_structure'),
              Type.Literal('account_frozen_entry_returned_per_ofac_instruction'),
              Type.Literal('credit_entry_refused_by_receiver'),
              Type.Literal('unauthorized_debit_to_consumer_account_using_corporate_sec_code'),
              Type.Literal('corporate_customer_advised_not_authorized'),
              Type.Literal('payment_stopped'),
              Type.Literal('non_transaction_account'),
              Type.Literal('uncollected_funds'),
              Type.Literal('routing_number_check_digit_error'),
              Type.Literal('customer_advised_unauthorized_improper_ineligible_or_incomplete'),
              Type.Literal('amount_field_error'),
              Type.Literal('authorization_revoked_by_customer'),
              Type.Literal('invalid_ach_routing_number'),
              Type.Literal('file_record_edit_criteria'),
              Type.Literal('enr_invalid_individual_name'),
              Type.Literal('returned_per_odfi_request'),
              Type.Literal('addenda_error'),
              Type.Literal('limited_participation_dfi'),
              Type.Literal('incorrectly_coded_outbound_international_payment'),
              Type.Literal('other'),
            ],
            { description: 'Why the ACH Transfer was returned.' },
          ),
          transaction_id: Type.String({
            description: 'The identifier of the Tranasaction associated with this return.',
          }),
          transfer_id: Type.String({
            description: 'The identifier of the ACH Transfer associated with this return.',
          }),
        },
        {
          description: 'If your transfer is returned, this will contain details of the return.',
          examples: [
            {
              created_at: '2020-01-31T23:59:59Z',
              return_reason_code: 'insufficient_fund',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
            },
          ],
        },
      ),
      Type.Null(),
    ]),
    routing_number: Type.String({
      description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
    }),
    standard_entry_class_code: Type.Union(
      [
        Type.Literal('corporate_credit_or_debit'),
        Type.Literal('prearranged_payments_and_deposit'),
        Type.Literal('internet_initiated'),
      ],
      { description: 'The Standard Entry Class (SEC) code to use for the transfer.' },
    ),
    statement_descriptor: Type.String({
      description: "The descriptor that will show on the recipient's bank statement.",
    }),
    status: Type.Union(
      [
        Type.Literal('pending_approval'),
        Type.Literal('canceled'),
        Type.Literal('pending_submission'),
        Type.Literal('submitted'),
        Type.Literal('returned'),
        Type.Literal('requires_attention'),
        Type.Literal('rejected'),
      ],
      { description: 'The lifecycle status of the transfer.' },
    ),
    submission: Type.Union([
      Type.Object(
        {
          submitted_at: Type.String({
            format: 'date-time',
            description: 'When the ACH transfer was sent to FedACH.',
          }),
          trace_number: Type.String({ description: 'The trace number for the submission.' }),
        },
        {
          description:
            'After the transfer is submitted to FedACH, this will contain supplemental details.',
          examples: [{ submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' }],
        },
      ),
      Type.Null(),
    ]),
    template_id: Type.Union([
      Type.String({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
      Type.Null(),
    ]),
    transaction_id: Type.Union([
      Type.String({ description: 'The ID for the transaction funding the transfer.' }),
      Type.Null(),
    ]),
    type: Type.Literal('ach_transfer', {
      description:
        "A constant representing the object's type. For this resource it will always be `ach_transfer`.",
    }),
  },
  {
    ref: 'ach_transfer',
    description:
      'ACH transfers move funds between your Increase account and any other account accessible by the Automated Clearing House (ACH).',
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
  },
)

export type AchTransfer = Static<typeof AchTransferSchema>

export const AchTransferListSchema = Type.Object(
  {
    data: Type.Array(AchTransferSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ach_transfer_list',
    description: 'A list of ACH Transfer objects',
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
  },
)

export type AchTransferList = Static<typeof AchTransferListSchema>

export const ActionARealTimeDecisionParametersSchema = Type.Object(
  {
    card_authorization: Type.Optional(
      Type.Object(
        {
          decision: Type.Union([Type.Literal('approve'), Type.Literal('decline')], {
            description: 'Whether the card authorization should be approved or declined.',
          }),
        },
        {
          description:
            'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
        },
      ),
    ),
    digital_wallet_authentication: Type.Optional(
      Type.Object(
        {
          result: Type.Union([Type.Literal('success'), Type.Literal('failure')], {
            description: 'Whether your application was able to deliver the one-time passcode.',
          }),
        },
        {
          description:
            'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
        },
      ),
    ),
    digital_wallet_token: Type.Optional(
      Type.Object(
        {
          approval: Type.Optional(
            Type.Object(
              {
                card_profile_id: Type.String({
                  description:
                    'The identifier of the Card Profile to assign to the Digital Wallet token.',
                }),
                email: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 200,
                    description:
                      'An email address that can be used to verify the cardholder via one-time passcode.',
                  }),
                ),
                phone: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 200,
                    description:
                      'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
                  }),
                ),
              },
              {
                description:
                  'If your application approves the provisioning attempt, this contains metadata about the digital wallet token that will be generated.',
              },
            ),
          ),
          decline: Type.Optional(
            Type.Object(
              {
                reason: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 200,
                    description:
                      'Why the tokenization attempt was declined. This is for logging purposes only and is not displayed to the end-user.',
                  }),
                ),
              },
              {
                description:
                  'If your application declines the provisioning attempt, this contains details about the decline.',
              },
            ),
          ),
        },
        {
          description:
            'If the Real-Time Decision relates to a digital wallet token provisioning attempt, this object contains your response to the attempt.',
        },
      ),
    ),
  },
  {
    ref: 'action_a_real_time_decision_parameters',
    examples: [{ card_authorization: { decision: 'approve' } }],
  },
)

export type ActionARealTimeDecisionParameters = Static<
  typeof ActionARealTimeDecisionParametersSchema
>

export const CardSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier for the account this card belongs to.',
    }),
    billing_address: Type.Object(
      {
        city: Type.Union([
          Type.String({ description: 'The city of the billing address.' }),
          Type.Null(),
        ]),
        line1: Type.Union([
          Type.String({ description: 'The first line of the billing address.' }),
          Type.Null(),
        ]),
        line2: Type.Union([
          Type.String({ description: 'The second line of the billing address.' }),
          Type.Null(),
        ]),
        postal_code: Type.Union([
          Type.String({ description: 'The postal code of the billing address.' }),
          Type.Null(),
        ]),
        state: Type.Union([
          Type.String({ description: 'The US state of the billing address.' }),
          Type.Null(),
        ]),
      },
      {
        description: "The Card's billing address.",
        examples: [
          {
            city: 'New York',
            line1: '33 Liberty Street',
            line2: null,
            postal_code: '10045',
            state: 'NY',
          },
        ],
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
    }),
    description: Type.Union([
      Type.String({ description: "The card's description for display purposes." }),
      Type.Null(),
    ]),
    digital_wallet: Type.Union([
      Type.Object(
        {
          card_profile_id: Type.Union([
            Type.String({
              description:
                'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
            }),
            Type.Null(),
          ]),
          email: Type.Union([
            Type.String({
              description:
                'An email address that can be used to verify the cardholder via one-time passcode over email.',
            }),
            Type.Null(),
          ]),
          phone: Type.Union([
            Type.String({
              description:
                'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
            }),
            Type.Null(),
          ]),
        },
        {
          description:
            'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
        },
      ),
      Type.Null(),
    ]),
    expiration_month: Type.Integer({
      description: 'The month the card expires in M format (e.g., August is 8).',
    }),
    expiration_year: Type.Integer({
      description: 'The year the card expires in YYYY format (e.g., 2025).',
    }),
    id: Type.String({ description: 'The card identifier.' }),
    last4: Type.String({ description: "The last 4 digits of the Card's Primary Account Number." }),
    status: Type.Union(
      [Type.Literal('active'), Type.Literal('disabled'), Type.Literal('canceled')],
      { description: 'This indicates if payments can be made with the card.' },
    ),
    type: Type.Literal('card', {
      description:
        "A constant representing the object's type. For this resource it will always be `card`.",
    }),
  },
  {
    ref: 'card',
    description:
      "Cards are commercial credit cards. They'll immediately work for online purchases after you create them. All cards maintain a credit limit of 100% of the Account’s available balance at the time of transaction. Funds are deducted from the Account upon transaction settlement.",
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
  },
)

export type Card = Static<typeof CardSchema>

export const CardDetailsSchema = Type.Object(
  {
    card_id: Type.String({
      description: 'The identifier for the Card for which sensitive details have been returned.',
    }),
    expiration_month: Type.Integer({
      description: 'The month the card expires in M format (e.g., August is 8).',
    }),
    expiration_year: Type.Integer({
      description: 'The year the card expires in YYYY format (e.g., 2025).',
    }),
    primary_account_number: Type.String({ description: 'The card number.' }),
    type: Type.Literal('card_details', {
      description:
        "A constant representing the object's type. For this resource it will always be `card_details`.",
    }),
    verification_code: Type.String({
      description:
        "The three-digit verification code for the card. It's also known as the Card Verification Code (CVC), the Card Verification Value (CVV), or the Card Identification (CID).",
    }),
  },
  {
    ref: 'card_details',
    description: 'An object containing the sensitive details (card number, cvc, etc) for a Card.',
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
  },
)

export type CardDetails = Static<typeof CardDetailsSchema>

export const CardDisputeSchema = Type.Object(
  {
    acceptance: Type.Union([
      Type.Object(
        {
          accepted_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
          }),
          card_dispute_id: Type.String({
            description: 'The identifier of the Card Dispute that was accepted.',
          }),
          transaction_id: Type.Union([
            Type.String({
              description:
                'The identifier of the Transaction that was created to return the disputed funds to your account.',
            }),
            Type.Null(),
          ]),
        },
        {
          description:
            "If the Card Dispute's status is `accepted`, this will contain details of the successful dispute.",
          examples: [
            {
              accepted_at: '2020-01-31T23:59:59Z',
              card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            },
          ],
        },
      ),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
    }),
    disputed_transaction_id: Type.String({
      description: 'The identifier of the Transaction that was disputed.',
    }),
    explanation: Type.String({ description: 'Why you disputed the Transaction in question.' }),
    id: Type.String({ description: 'The Card Dispute identifier.' }),
    rejection: Type.Union([
      Type.Object(
        {
          card_dispute_id: Type.String({
            description: 'The identifier of the Card Dispute that was rejected.',
          }),
          explanation: Type.String({ description: 'Why the Card Dispute was rejected.' }),
          rejected_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was rejected.',
          }),
        },
        {
          description:
            "If the Card Dispute's status is `rejected`, this will contain details of the unsuccessful dispute.",
          examples: [
            {
              card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
              explanation: 'Acquirer provided evidence that the transaction was authorized.',
              rejected_at: '2020-01-31T23:59:59Z',
            },
          ],
        },
      ),
      Type.Null(),
    ]),
    status: Type.Union(
      [Type.Literal('pending_reviewing'), Type.Literal('accepted'), Type.Literal('rejected')],
      { description: 'The results of the Dispute investigation.' },
    ),
    type: Type.Literal('card_dispute', {
      description:
        "A constant representing the object's type. For this resource it will always be `card_dispute`.",
    }),
  },
  {
    ref: 'card_dispute',
    description:
      "If unauthorized activity occurs on a card, you can create a Card Dispute and we'll return the funds if appropriate.",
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
  },
)

export type CardDispute = Static<typeof CardDisputeSchema>

export const CardDisputeListSchema = Type.Object(
  {
    data: Type.Array(CardDisputeSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'card_dispute_list',
    description: 'A list of Card Dispute objects',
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
  },
)

export type CardDisputeList = Static<typeof CardDisputeListSchema>

export const CardListSchema = Type.Object(
  {
    data: Type.Array(CardSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'card_list',
    description: 'A list of Card objects',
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
  },
)

export type CardList = Static<typeof CardListSchema>

export const CardProfileSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
    }),
    description: Type.String({
      description: 'A description you can use to identify the Card Profile.',
    }),
    digital_wallets: Type.Object(
      {
        app_icon_file_id: Type.String({
          description: "The identifier of the File containing the card's icon image.",
        }),
        background_image_file_id: Type.String({
          description: "The identifier of the File containing the card's front image.",
        }),
        card_description: Type.String({
          description: 'A user-facing description for the card itself.',
        }),
        contact_email: Type.Union([
          Type.String({
            description: 'An email address the user can contact to receive support for their card.',
          }),
          Type.Null(),
        ]),
        contact_phone: Type.Union([
          Type.String({
            description: 'A phone number the user can contact to receive support for their card.',
          }),
          Type.Null(),
        ]),
        contact_website: Type.Union([
          Type.String({
            description: 'A website the user can visit to view and receive support for their card.',
          }),
          Type.Null(),
        ]),
        issuer_name: Type.String({
          description: 'A user-facing description for whoever is issuing the card.',
        }),
        text_color: Type.Object(
          {
            blue: Type.Integer({ description: 'The value of the blue channel in the RGB color.' }),
            green: Type.Integer({
              description: 'The value of the green channel in the RGB color.',
            }),
            red: Type.Integer({ description: 'The value of the red channel in the RGB color.' }),
          },
          { description: "The Card's text color, specified as an RGB triple." },
        ),
      },
      {
        description:
          'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
      },
    ),
    id: Type.String({ description: 'The Card Profile identifier.' }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('rejected'),
        Type.Literal('active'),
        Type.Literal('archived'),
      ],
      { description: 'The status of the Card Profile.' },
    ),
    type: Type.Literal('card_profile', {
      description:
        "A constant representing the object's type. For this resource it will always be `card_profile`.",
    }),
  },
  {
    ref: 'card_profile',
    description:
      "This contains artwork and metadata relating to a Card's appearance in digital wallet apps like Apple Pay and Google Pay. For more information, see our guide on [digital card artwork](https://increase.com/documentation/card-art)",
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
  },
)

export type CardProfile = Static<typeof CardProfileSchema>

export const CardProfileListSchema = Type.Object(
  {
    data: Type.Array(CardProfileSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'card_profile_list',
    description: 'A list of Card Profile objects',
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
  },
)

export type CardProfileList = Static<typeof CardProfileListSchema>

export const CheckDepositSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The Account the check was deposited into.' }),
    amount: Type.Integer({
      description:
        'The deposited amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
    }),
    back_image_file_id: Type.Union([
      Type.String({
        description: 'The ID for the File containing the image of the back of the check.',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
    }),
    currency: Type.Union(
      [
        Type.Literal('CAD'),
        Type.Literal('CHF'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('JPY'),
        Type.Literal('USD'),
      ],
      {
        description: 'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the deposit.',
      },
    ),
    deposit_acceptance: Type.Union([
      Type.Object(
        {
          account_number: Type.String({ description: 'The account number printed on the check.' }),
          amount: Type.Integer({
            description:
              "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          auxiliary_on_us: Type.Union([
            Type.String({
              description:
                'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
            }),
            Type.Null(),
          ]),
          check_deposit_id: Type.String({
            description: 'The ID of the Check Deposit that was accepted.',
          }),
          currency: Type.Union(
            [
              Type.Literal('CAD'),
              Type.Literal('CHF'),
              Type.Literal('EUR'),
              Type.Literal('GBP'),
              Type.Literal('JPY'),
              Type.Literal('USD'),
            ],
            {
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            },
          ),
          routing_number: Type.String({ description: 'The routing number printed on the check.' }),
          serial_number: Type.Union([
            Type.String({
              description:
                'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
            }),
            Type.Null(),
          ]),
        },
        {
          description:
            'If your deposit is successfully parsed and accepted by Increase, this will contain details of the parsed check.',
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
        },
      ),
      Type.Null(),
    ]),
    deposit_rejection: Type.Union([
      Type.Object(
        {
          amount: Type.Integer({
            description:
              "The rejected amount in the minor unit of check's currency. For dollars, for example, this is cents.",
          }),
          currency: Type.Union(
            [
              Type.Literal('CAD'),
              Type.Literal('CHF'),
              Type.Literal('EUR'),
              Type.Literal('GBP'),
              Type.Literal('JPY'),
              Type.Literal('USD'),
            ],
            {
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
            },
          ),
          reason: Type.Union(
            [
              Type.Literal('incomplete_image'),
              Type.Literal('duplicate'),
              Type.Literal('poor_image_quality'),
              Type.Literal('incorrect_amount'),
              Type.Literal('incorrect_recipient'),
              Type.Literal('not_eligible_for_mobile_deposit'),
              Type.Literal('unknown'),
            ],
            { description: 'Why the check deposit was rejected.' },
          ),
          rejected_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was rejected.',
          }),
        },
        {
          description:
            'If your deposit is rejected by Increase, this will contain details as to why it was rejected.',
          examples: [
            {
              amount: 1750,
              currency: 'USD',
              reason: 'incomplete_image',
              rejected_at: '2020-01-31T23:59:59Z',
            },
          ],
        },
      ),
      Type.Null(),
    ]),
    deposit_return: Type.Union([
      Type.Object(
        {
          amount: Type.Integer({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          check_deposit_id: Type.String({
            description: 'The identifier of the Check Deposit that was returned.',
          }),
          currency: Type.Union(
            [
              Type.Literal('CAD'),
              Type.Literal('CHF'),
              Type.Literal('EUR'),
              Type.Literal('GBP'),
              Type.Literal('JPY'),
              Type.Literal('USD'),
            ],
            {
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            },
          ),
          return_reason: Type.Union(
            [
              Type.Literal('ach_conversion_not_supported'),
              Type.Literal('closed_account'),
              Type.Literal('duplicate_submission'),
              Type.Literal('insufficient_funds'),
              Type.Literal('no_account'),
              Type.Literal('not_authorized'),
              Type.Literal('stale_dated'),
              Type.Literal('stop_payment'),
              Type.Literal('unknown_reason'),
              Type.Literal('unmatched_details'),
              Type.Literal('unreadable_image'),
            ],
            { description: '' },
          ),
          returned_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
          }),
          transaction_id: Type.String({
            description:
              'The identifier of the transaction that reversed the original check deposit transaction.',
          }),
        },
        {
          description:
            'If your deposit is returned, this will contain details as to why it was returned.',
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
        },
      ),
      Type.Null(),
    ]),
    front_image_file_id: Type.String({
      description: 'The ID for the File containing the image of the front of the check.',
    }),
    id: Type.String({ description: "The deposit's identifier." }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('submitted'),
        Type.Literal('rejected'),
        Type.Literal('returned'),
      ],
      { description: 'The status of the Check Deposit.' },
    ),
    transaction_id: Type.Union([
      Type.String({ description: 'The ID for the Transaction created by the deposit.' }),
      Type.Null(),
    ]),
    type: Type.Literal('check_deposit', {
      description:
        "A constant representing the object's type. For this resource it will always be `check_deposit`.",
    }),
  },
  {
    ref: 'check_deposit',
    description: 'Check Deposits allow you to deposit images of paper checks into your account.',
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
  },
)

export type CheckDeposit = Static<typeof CheckDepositSchema>

export const CheckDepositListSchema = Type.Object(
  {
    data: Type.Array(CheckDepositSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'check_deposit_list',
    description: 'A list of Check Deposit objects',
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
  },
)

export type CheckDepositList = Static<typeof CheckDepositListSchema>

export const CheckTransferSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier of the Account from which funds will be transferred.',
    }),
    address_city: Type.String({ description: "The city of the check's destination." }),
    address_line1: Type.String({ description: "The street address of the check's destination." }),
    address_line2: Type.Union([
      Type.String({ description: "The second line of the address of the check's destination." }),
      Type.Null(),
    ]),
    address_state: Type.String({ description: "The state of the check's destination." }),
    address_zip: Type.String({ description: "The postal code of the check's destination." }),
    amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
    }),
    currency: Type.Union(
      [
        Type.Literal('CAD'),
        Type.Literal('CHF'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('JPY'),
        Type.Literal('USD'),
      ],
      {
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
      },
    ),
    deposit: Type.Union([
      Type.Object(
        {
          back_image_file_id: Type.Union([
            Type.String({
              description: 'The ID for the File containing the image of the rear of the check.',
            }),
            Type.Null(),
          ]),
          front_image_file_id: Type.Union([
            Type.String({
              description: 'The ID for the File containing the image of the front of the check.',
            }),
            Type.Null(),
          ]),
          type: Type.Literal('check_transfer_deposit', {
            description:
              "A constant representing the object's type. For this resource it will always be `check_transfer_deposit`.",
          }),
        },
        {
          description:
            'After a check transfer is deposited, this will contain supplemental details.',
          examples: [
            {
              back_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
              front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
              type: 'check_transfer_deposit',
            },
          ],
        },
      ),
      Type.Null(),
    ]),
    id: Type.String({ description: "The Check transfer's identifier." }),
    mailed_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was mailed.',
      }),
      Type.Null(),
    ]),
    message: Type.String({
      description: 'The descriptor that will be printed on the memo field on the check.',
    }),
    note: Type.Union([
      Type.String({
        description: 'The descriptor that will be printed on the letter included with the check.',
      }),
      Type.Null(),
    ]),
    recipient_name: Type.String({ description: 'The name that will be printed on the check.' }),
    return_address: Type.Union([
      Type.Object(
        {
          city: Type.Union([Type.String({ description: 'The city of the address.' }), Type.Null()]),
          line1: Type.Union([
            Type.String({ description: 'The first line of the address.' }),
            Type.Null(),
          ]),
          line2: Type.Union([
            Type.String({ description: 'The second line of the address.' }),
            Type.Null(),
          ]),
          name: Type.Union([Type.String({ description: 'The name of the address.' }), Type.Null()]),
          state: Type.Union([
            Type.String({ description: 'The US state of the address.' }),
            Type.Null(),
          ]),
          zip: Type.Union([
            Type.String({ description: 'The postal code of the address.' }),
            Type.Null(),
          ]),
        },
        { description: 'The return address to be printed on the check.' },
      ),
      Type.Null(),
    ]),
    status: Type.Union(
      [
        Type.Literal('pending_approval'),
        Type.Literal('pending_submission'),
        Type.Literal('submitting'),
        Type.Literal('submitted'),
        Type.Literal('pending_mailing'),
        Type.Literal('mailed'),
        Type.Literal('canceled'),
        Type.Literal('deposited'),
        Type.Literal('stopped'),
        Type.Literal('returned'),
        Type.Literal('rejected'),
        Type.Literal('requires_attention'),
      ],
      { description: 'The lifecycle status of the transfer.' },
    ),
    stop_payment_request: Type.Union([
      Type.Object(
        {
          requested_at: Type.String({
            format: 'date-time',
            description: 'The time the stop-payment was requested.',
          }),
          transaction_id: Type.String({
            description: 'The transaction ID of the corresponding credit transaction.',
          }),
          transfer_id: Type.String({
            description: 'The ID of the check transfer that was stopped.',
          }),
          type: Type.Literal('check_transfer_stop_payment_request', {
            description:
              "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
          }),
        },
        {
          description:
            'After a stop-payment is requested on the check, this will contain supplemental details.',
          examples: [
            {
              requested_at: '2020-01-31T23:59:59Z',
              transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
              type: 'check_transfer_stop_payment_request',
            },
          ],
        },
      ),
      Type.Null(),
    ]),
    submission: Type.Union([
      Type.Object(
        { check_number: Type.String({ description: 'The identitying number of the check.' }) },
        {
          description: 'After the transfer is submitted, this will contain supplemental details.',
          examples: [{ check_number: '130670' }],
        },
      ),
      Type.Null(),
    ]),
    submitted_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was submitted.',
      }),
      Type.Null(),
    ]),
    template_id: Type.Union([
      Type.String({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
      Type.Null(),
    ]),
    transaction_id: Type.Union([
      Type.String({ description: 'The ID for the transaction caused by the transfer.' }),
      Type.Null(),
    ]),
    type: Type.Literal('check_transfer', {
      description:
        "A constant representing the object's type. For this resource it will always be `check_transfer`.",
    }),
  },
  {
    ref: 'check_transfer',
    description:
      'Check Transfers move funds from your Increase account by mailing a physical check.',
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
  },
)

export type CheckTransfer = Static<typeof CheckTransferSchema>

export const CheckTransferListSchema = Type.Object(
  {
    data: Type.Array(CheckTransferSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'check_transfer_list',
    description: 'A list of Check Transfer objects',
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
  },
)

export type CheckTransferList = Static<typeof CheckTransferListSchema>

export const CreateACardDisputeParametersSchema = Type.Object(
  {
    disputed_transaction_id: Type.String({
      description:
        'The Transaction you wish to dispute. This Transaction must have a `source_type` of `card_settlement`.',
    }),
    explanation: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'Why you are disputing this Transaction.',
    }),
  },
  {
    ref: 'create_a_card_dispute_parameters',
    examples: [
      {
        disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
        explanation: 'Unauthorized recurring transaction.',
      },
    ],
  },
)

export type CreateACardDisputeParameters = Static<typeof CreateACardDisputeParametersSchema>

export const CreateACardParametersSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The Account the card should belong to.' }),
    billing_address: Type.Optional(
      Type.Object(
        {
          city: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The city of the billing address.',
          }),
          line1: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The first line of the billing address.',
          }),
          line2: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description: 'The second line of the billing address.',
            }),
          ),
          postal_code: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The postal code of the billing address.',
          }),
          state: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The US state of the billing address.',
          }),
        },
        { description: "The card's billing address." },
      ),
    ),
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'The description you choose to give the card.',
      }),
    ),
    digital_wallet: Type.Optional(
      Type.Object(
        {
          card_profile_id: Type.Optional(
            Type.String({
              description:
                'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
            }),
          ),
          email: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description:
                'An email address that can be used to verify the cardholder via one-time passcode over email.',
            }),
          ),
          phone: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description:
                'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
            }),
          ),
        },
        {
          description:
            'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
        },
      ),
    ),
  },
  {
    ref: 'create_a_card_parameters',
    examples: [{ account_id: 'account_in71c4amph0vgo2qllky', description: 'Card for Ian Crease' }],
  },
)

export type CreateACardParameters = Static<typeof CreateACardParametersSchema>

export const CreateACardProfileParametersSchema = Type.Object(
  {
    description: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'A description you can use to identify the Card Profile.',
    }),
    digital_wallets: Type.Object(
      {
        app_icon_file_id: Type.String({
          description: "The identifier of the File containing the card's icon image.",
        }),
        background_image_file_id: Type.String({
          description: "The identifier of the File containing the card's front image.",
        }),
        card_description: Type.String({
          minLength: 1,
          maxLength: 32,
          description: 'A user-facing description for the card itself.',
        }),
        contact_email: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 32,
            description: 'An email address the user can contact to receive support for their card.',
          }),
        ),
        contact_phone: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 32,
            description: 'A phone number the user can contact to receive support for their card.',
          }),
        ),
        contact_website: Type.Optional(
          Type.String({
            description: 'A website the user can visit to view and receive support for their card.',
          }),
        ),
        issuer_name: Type.String({
          minLength: 1,
          maxLength: 32,
          description: 'A user-facing description for whoever is issuing the card.',
        }),
        text_color: Type.Optional(
          Type.Object(
            {
              blue: Type.Integer({
                minimum: 0,
                maximum: 255,
                description: 'The value of the blue channel in the RGB color.',
              }),
              green: Type.Integer({
                minimum: 0,
                maximum: 255,
                description: 'The value of the green channel in the RGB color.',
              }),
              red: Type.Integer({
                minimum: 0,
                maximum: 255,
                description: 'The value of the red channel in the RGB color.',
              }),
            },
            {
              description:
                "The Card's text color, specified as an RGB triple. The default is white.",
            },
          ),
        ),
      },
      {
        description:
          'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
      },
    ),
  },
  {
    ref: 'create_a_card_profile_parameters',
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
  },
)

export type CreateACardProfileParameters = Static<typeof CreateACardProfileParametersSchema>

export const CreateACheckDepositParametersSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier for the Account to deposit the check in.',
    }),
    amount: Type.Integer({
      minimum: 0,
      description:
        'The deposit amount in the minor unit of the account currency. For dollars, for example, this is cents.',
    }),
    back_image_file_id: Type.String({ description: "The File containing the check's back image." }),
    currency: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'The currency to use for the deposit.',
    }),
    front_image_file_id: Type.String({
      description: "The File containing the check's front image.",
    }),
  },
  {
    ref: 'create_a_check_deposit_parameters',
    examples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 1000,
        back_image_file_id: 'file_26khfk98mzfz90a11oqx',
        currency: 'USD',
        front_image_file_id: 'file_hkv175ovmc2tb2v2zbrm',
      },
    ],
  },
)

export type CreateACheckDepositParameters = Static<typeof CreateACheckDepositParametersSchema>

export const CreateACheckTransferParametersSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier for the account that will send the transfer.',
    }),
    address_city: Type.String({
      minLength: 1,
      maxLength: 250,
      description: "The city of the check's destination.",
    }),
    address_line1: Type.String({
      minLength: 1,
      maxLength: 250,
      description: "The street address of the check's destination.",
    }),
    address_line2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 250,
        description: "The second line of the address of the check's destination.",
      }),
    ),
    address_state: Type.String({
      minLength: 1,
      maxLength: 200,
      description: "The state of the check's destination.",
    }),
    address_zip: Type.String({
      minLength: 1,
      maxLength: 250,
      description: "The postal code of the check's destination.",
    }),
    amount: Type.Integer({ minimum: 1, description: 'The transfer amount in cents.' }),
    message: Type.String({
      minLength: 1,
      maxLength: 73,
      description: 'The descriptor that will be printed on the memo field on the check.',
    }),
    note: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'The descriptor that will be printed on the letter included with the check.',
      }),
    ),
    recipient_name: Type.String({
      minLength: 1,
      maxLength: 250,
      description: 'The name that will be printed on the check.',
    }),
    require_approval: Type.Optional(
      Type.Boolean({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      }),
    ),
    return_address: Type.Optional(
      Type.Object(
        {
          city: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The city of the return address.',
          }),
          line1: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The first line of the return address.',
          }),
          line2: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description: 'The second line of the return address.',
            }),
          ),
          name: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The name of the return address.',
          }),
          state: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The US state of the return address.',
          }),
          zip: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The postal code of the return address.',
          }),
        },
        {
          description:
            'The return address to be printed on the check. If omitted this will default to the address of the Entity of the Account used to make the Check Transfer.',
        },
      ),
    ),
  },
  {
    ref: 'create_a_check_transfer_parameters',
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
  },
)

export type CreateACheckTransferParameters = Static<typeof CreateACheckTransferParametersSchema>

export const CreateAFileParametersSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'The description you choose to give the File.',
      }),
    ),
    file: Type.String({
      description:
        'The file contents. This should follow the specifications of [RFC 7578](https://datatracker.ietf.org/doc/html/rfc7578) which defines file transfers for the multipart/form-data protocol.',
    }),
    purpose: Type.Union(
      [
        Type.Literal('check_image_front'),
        Type.Literal('check_image_back'),
        Type.Literal('form_ss_4'),
        Type.Literal('identity_document'),
        Type.Literal('other'),
        Type.Literal('trust_formation_document'),
        Type.Literal('digital_wallet_artwork'),
        Type.Literal('digital_wallet_app_icon'),
        Type.Literal('entity_supplemental_document'),
      ],
      { description: "What the File will be used for in Increase's systems." },
    ),
  },
  {
    ref: 'create_a_file_parameters',
    examples: [{ file: '"@tax_form.pdf"', purpose: 'check_image_front' }],
  },
)

export type CreateAFileParameters = Static<typeof CreateAFileParametersSchema>

export const CreateALimitParametersSchema = Type.Object(
  {
    interval: Type.Optional(
      Type.Union(
        [
          Type.Literal('transaction'),
          Type.Literal('day'),
          Type.Literal('week'),
          Type.Literal('month'),
          Type.Literal('year'),
          Type.Literal('all_time'),
        ],
        {
          description: 'The interval for the metric. Required if `metric` is `count` or `volume`.',
        },
      ),
    ),
    metric: Type.Union([Type.Literal('count'), Type.Literal('volume')], {
      description: 'The metric for the limit.',
    }),
    model_id: Type.String({
      minLength: 1,
      maxLength: 200,
      description:
        'The identifier of the Account or Account Number you wish to associate the limit with.',
    }),
    value: Type.Integer({ minimum: 0, description: 'The value to test the limit against.' }),
  },
  {
    ref: 'create_a_limit_parameters',
    examples: [
      {
        interval: 'month',
        metric: 'volume',
        model_id: 'account_in71c4amph0vgo2qllky',
        value: 1234,
      },
    ],
  },
)

export type CreateALimitParameters = Static<typeof CreateALimitParametersSchema>

export const CreateASupplementalDocumentForAnEntityParametersSchema = Type.Object(
  { file_id: Type.String({ description: 'The identifier of the File containing the document.' }) },
  {
    ref: 'create_a_supplemental_document_for_an_entity_parameters',
    examples: [{ file_id: 'file_makxrc67oh9l6sg7w9yc' }],
  },
)

export type CreateASupplementalDocumentForAnEntityParameters = Static<
  typeof CreateASupplementalDocumentForAnEntityParametersSchema
>

export const CreateAWireDrawdownRequestParametersSchema = Type.Object(
  {
    account_number_id: Type.String({
      description: 'The Account Number to which the recipient should send funds.',
    }),
    amount: Type.Integer({
      minimum: 1,
      description: 'The amount requested from the recipient, in cents.',
    }),
    message_to_recipient: Type.String({
      minLength: 1,
      maxLength: 140,
      description: 'A message the recipient will see as part of the request.',
    }),
    recipient_account_number: Type.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's recipient's account number.",
    }),
    recipient_address_line1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 1 of the drawdown request's recipient's address.",
      }),
    ),
    recipient_address_line2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 2 of the drawdown request's recipient's address.",
      }),
    ),
    recipient_address_line3: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 3 of the drawdown request's recipient's address.",
      }),
    ),
    recipient_name: Type.String({
      minLength: 1,
      maxLength: 35,
      description: "The drawdown request's recipient's name.",
    }),
    recipient_routing_number: Type.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's recipient's routing number.",
    }),
  },
  {
    ref: 'create_a_wire_drawdown_request_parameters',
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
  },
)

export type CreateAWireDrawdownRequestParameters = Static<
  typeof CreateAWireDrawdownRequestParametersSchema
>

export const CreateAWireTransferParametersSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier for the account that will send the transfer.',
    }),
    account_number: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'The account number for the destination account.',
      }),
    ),
    amount: Type.Integer({ minimum: 1, description: 'The transfer amount in cents.' }),
    beneficiary_address_line1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: "The beneficiary's address line 1.",
      }),
    ),
    beneficiary_address_line2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: "The beneficiary's address line 2.",
      }),
    ),
    beneficiary_address_line3: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: "The beneficiary's address line 3.",
      }),
    ),
    beneficiary_name: Type.String({
      minLength: 1,
      maxLength: 200,
      description: "The beneficiary's name.",
    }),
    external_account_id: Type.Optional(
      Type.String({
        description:
          'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number` and `routing_number` must be absent.',
      }),
    ),
    message_to_recipient: Type.String({
      minLength: 1,
      maxLength: 200,
      description: "The message that will show on the recipient's bank statement.",
    }),
    require_approval: Type.Optional(
      Type.Boolean({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      }),
    ),
    routing_number: Type.Optional(
      Type.String({
        minLength: 9,
        maxLength: 9,
        description:
          "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
      }),
    ),
  },
  {
    ref: 'create_a_wire_transfer_parameters',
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
  },
)

export type CreateAWireTransferParameters = Static<typeof CreateAWireTransferParametersSchema>

export const CreateAnAccountNumberParametersSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The Account the Account Number should belong to.' }),
    name: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'The name you choose for the Account Number.',
    }),
  },
  {
    ref: 'create_an_account_number_parameters',
    examples: [{ account_id: 'account_in71c4amph0vgo2qllky', name: 'Rent payments' }],
  },
)

export type CreateAnAccountNumberParameters = Static<typeof CreateAnAccountNumberParametersSchema>

export const CreateAnAccountParametersSchema = Type.Object(
  {
    entity_id: Type.Optional(
      Type.String({ description: 'The identifier for the Entity that will own the Account.' }),
    ),
    informational_entity_id: Type.Optional(
      Type.String({
        description:
          'The identifier of an Entity that, while not owning the Account, is associated with its activity. Its relationship to your group must be `informational`.',
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'The name you choose for the Account.',
    }),
  },
  { ref: 'create_an_account_parameters', examples: [{ name: 'New Account!' }] },
)

export type CreateAnAccountParameters = Static<typeof CreateAnAccountParametersSchema>

export const CreateAnAccountTransferParametersSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier for the account that will send the transfer.',
    }),
    amount: Type.Integer({
      minimum: 1,
      description:
        'The transfer amount in the minor unit of the account currency. For dollars, for example, this is cents.',
    }),
    description: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'The description you choose to give the transfer.',
    }),
    destination_account_id: Type.String({
      description: 'The identifier for the account that will receive the transfer.',
    }),
    require_approval: Type.Optional(
      Type.Boolean({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      }),
    ),
  },
  {
    ref: 'create_an_account_transfer_parameters',
    examples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        description: 'Creating liquidity',
        destination_account_id: 'account_uf16sut2ct5bevmq3eh',
      },
    ],
  },
)

export type CreateAnAccountTransferParameters = Static<
  typeof CreateAnAccountTransferParametersSchema
>

export const CreateAnAchPrenotificationParametersSchema = Type.Object(
  {
    account_number: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'The account number for the destination account.',
    }),
    addendum: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 80,
        description: 'Additional information that will be sent to the recipient.',
      }),
    ),
    company_descriptive_date: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 6,
        description: 'The description of the date of the transfer.',
      }),
    ),
    company_discretionary_data: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 20,
        description: 'The data you choose to associate with the transfer.',
      }),
    ),
    company_entry_description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 10,
        description: 'The description of the transfer you wish to be shown to the recipient.',
      }),
    ),
    company_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description: 'The name by which the recipient knows you.',
      }),
    ),
    credit_debit_indicator: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
        description: 'Whether the Prenotification is for a future debit or credit.',
      }),
    ),
    effective_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    individual_id: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 22,
        description: 'Your identifer for the transfer recipient.',
      }),
    ),
    individual_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 22,
        description:
          "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
      }),
    ),
    routing_number: Type.String({
      minLength: 9,
      maxLength: 9,
      description:
        "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
    }),
    standard_entry_class_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('corporate_credit_or_debit'),
          Type.Literal('prearranged_payments_and_deposit'),
          Type.Literal('internet_initiated'),
        ],
        { description: 'The Standard Entry Class (SEC) code to use for the ACH Prenotification.' },
      ),
    ),
  },
  {
    ref: 'create_an_ach_prenotification_parameters',
    examples: [{ account_number: '987654321', routing_number: '101050001' }],
  },
)

export type CreateAnAchPrenotificationParameters = Static<
  typeof CreateAnAchPrenotificationParametersSchema
>

export const CreateAnAchReturnParametersSchema = Type.Object(
  {
    reason: Type.Union(
      [
        Type.Literal('authorization_revoked_by_customer'),
        Type.Literal('payment_stopped'),
        Type.Literal('customer_advised_unauthorized_improper_ineligible_or_incomplete'),
        Type.Literal('representative_payee_deceased_or_unable_to_continue_in_that_capacity'),
        Type.Literal('beneficiary_or_account_holder_deceased'),
        Type.Literal('credit_entry_refused_by_receiver'),
        Type.Literal('duplicate_entry'),
        Type.Literal('corporate_customer_advised_not_authorized'),
      ],
      {
        description:
          'The reason why this transfer will be returned. The most usual return codes are `payment_stopped` for debits and `credit_entry_refused_by_receiver` for credits.',
      },
    ),
    transaction_id: Type.String({
      description:
        'The transaction identifier of the Inbound ACH Transfer to return to the originating financial institution.',
    }),
  },
  {
    ref: 'create_an_ach_return_parameters',
    examples: [{ reason: 'payment_stopped', transaction_id: 'transaction_uyrp7fld2ium70oa7oi' }],
  },
)

export type CreateAnAchReturnParameters = Static<typeof CreateAnAchReturnParametersSchema>

export const CreateAnAchTransferParametersSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The Increase identifier for the account that will send the transfer.',
    }),
    account_number: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 17,
        description: 'The account number for the destination account.',
      }),
    ),
    addendum: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 80,
        description:
          'Additional information that will be sent to the recipient. This is included in the transfer data sent to the receiving bank.',
      }),
    ),
    amount: Type.Integer({
      description:
        'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
    }),
    company_descriptive_date: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 6,
        description:
          'The description of the date of the transfer, usually in the format `YYYYMMDD`. This is included in the transfer data sent to the receiving bank.',
      }),
    ),
    company_discretionary_data: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 20,
        description:
          'The data you choose to associate with the transfer. This is included in the transfer data sent to the receiving bank.',
      }),
    ),
    company_entry_description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 10,
        description:
          'A description of the transfer. This is included in the transfer data sent to the receiving bank.',
      }),
    ),
    company_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 16,
        description:
          'The name by which the recipient knows you. This is included in the transfer data sent to the receiving bank.',
      }),
    ),
    effective_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    external_account_id: Type.Optional(
      Type.String({
        description:
          'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number`, `routing_number`, and `funding` must be absent.',
      }),
    ),
    funding: Type.Optional(
      Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
        description: 'The type of the account to which the transfer will be sent.',
      }),
    ),
    individual_id: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 15,
        description: 'Your identifer for the transfer recipient.',
      }),
    ),
    individual_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 22,
        description:
          "The name of the transfer recipient. This value is informational and not verified by the recipient's bank.",
      }),
    ),
    require_approval: Type.Optional(
      Type.Boolean({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      }),
    ),
    routing_number: Type.Optional(
      Type.String({
        minLength: 9,
        maxLength: 9,
        description:
          "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
      }),
    ),
    standard_entry_class_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('corporate_credit_or_debit'),
          Type.Literal('prearranged_payments_and_deposit'),
          Type.Literal('internet_initiated'),
        ],
        { description: 'The Standard Entry Class (SEC) code to use for the transfer.' },
      ),
    ),
    statement_descriptor: Type.String({
      minLength: 1,
      maxLength: 200,
      description:
        'A description you choose to give the transfer. This will be saved with the transfer details, displayed in the dashboard, and returned by the API. If `individual_name` and `company_name` are not explicitly set by this API, the `statement_descriptor` will be sent in those fields to the receiving bank to help the customer recognize the transfer. You are highly encouraged to pass `individual_name` and `company_name` instead of relying on this fallback.',
    }),
  },
  {
    ref: 'create_an_ach_transfer_parameters',
    examples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        account_number: '987654321',
        amount: 100,
        routing_number: '101050001',
        statement_descriptor: 'New ACH transfer',
      },
    ],
  },
)

export type CreateAnAchTransferParameters = Static<typeof CreateAnAchTransferParametersSchema>

export const CreateAnEntityParametersSchema = Type.Object(
  {
    corporation: Type.Optional(
      Type.Object(
        {
          address: Type.Object(
            {
              city: Type.String({
                minLength: 1,
                maxLength: 200,
                description: 'The city of the address.',
              }),
              line1: Type.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The first line of the address. This is usually the street number and street.',
              }),
              line2: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 200,
                  description:
                    'The second line of the address. This might be the floor or room number.',
                }),
              ),
              state: Type.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: Type.String({
                minLength: 1,
                maxLength: 200,
                description: 'The ZIP code of the address.',
              }),
            },
            { description: "The corporation's address." },
          ),
          beneficial_owners: Type.Array(
            Type.Object({
              company_title: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 200,
                  description: "This person's role or title within the entity.",
                }),
              ),
              individual: Type.Object(
                {
                  address: Type.Object(
                    {
                      city: Type.String({
                        minLength: 1,
                        maxLength: 200,
                        description: 'The city of the address.',
                      }),
                      line1: Type.String({
                        minLength: 1,
                        maxLength: 200,
                        description:
                          'The first line of the address. This is usually the street number and street.',
                      }),
                      line2: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 200,
                          description:
                            'The second line of the address. This might be the floor or room number.',
                        }),
                      ),
                      state: Type.String({
                        minLength: 1,
                        maxLength: 200,
                        description:
                          'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                      }),
                      zip: Type.String({
                        minLength: 1,
                        maxLength: 200,
                        description: 'The ZIP code of the address.',
                      }),
                    },
                    { description: "The individual's address." },
                  ),
                  confirmed_no_us_tax_id: Type.Optional(
                    Type.Boolean({
                      description:
                        "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                    }),
                  ),
                  date_of_birth: Type.String({
                    format: 'date',
                    description: "The person's date of birth in YYYY-MM-DD format.",
                  }),
                  identification: Type.Object(
                    {
                      drivers_license: Type.Optional(
                        Type.Object(
                          {
                            expiration_date: Type.String({
                              format: 'date',
                              description:
                                "The driver's license's expiration date in YYYY-MM-DD format.",
                            }),
                            file_id: Type.String({
                              description:
                                "The identifier of the File containing the driver's license.",
                            }),
                            state: Type.String({
                              minLength: 1,
                              maxLength: 200,
                              description: "The state that issued the provided driver's license.",
                            }),
                          },
                          {
                            description:
                              "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                          },
                        ),
                      ),
                      method: Type.Union(
                        [
                          Type.Literal('social_security_number'),
                          Type.Literal('individual_taxpayer_identification_number'),
                          Type.Literal('passport'),
                          Type.Literal('drivers_license'),
                          Type.Literal('other'),
                        ],
                        {
                          description:
                            "A method that can be used to verify the individual's identity.",
                        },
                      ),
                      number: Type.String({
                        minLength: 4,
                        maxLength: 200,
                        description:
                          "An identification number that can be used to verify the individual's identity, such as a social security number.",
                      }),
                      other: Type.Optional(
                        Type.Object(
                          {
                            country: Type.String({
                              minLength: 1,
                              maxLength: 200,
                              description:
                                'The two-character ISO 3166-1 code representing the country that issued the document.',
                            }),
                            description: Type.String({
                              minLength: 1,
                              maxLength: 200,
                              description: 'A description of the document submitted.',
                            }),
                            expiration_date: Type.Optional(
                              Type.String({
                                format: 'date',
                                description: "The document's expiration date in YYYY-MM-DD format.",
                              }),
                            ),
                            file_id: Type.String({
                              description: 'The identifier of the File containing the document.',
                            }),
                          },
                          {
                            description:
                              'Information about the identification document provided. Required if `method` is equal to `other`.',
                          },
                        ),
                      ),
                      passport: Type.Optional(
                        Type.Object(
                          {
                            country: Type.String({
                              minLength: 1,
                              maxLength: 200,
                              description: 'The country that issued the passport.',
                            }),
                            expiration_date: Type.String({
                              format: 'date',
                              description: "The passport's expiration date in YYYY-MM-DD format.",
                            }),
                            file_id: Type.String({
                              description: 'The identifier of the File containing the passport.',
                            }),
                          },
                          {
                            description:
                              'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                          },
                        ),
                      ),
                    },
                    { description: "A means of verifying the person's identity." },
                  ),
                  name: Type.String({
                    minLength: 1,
                    maxLength: 200,
                    description: "The person's legal name.",
                  }),
                },
                { description: 'Personal details for the beneficial owner.' },
              ),
              prong: Type.Union([Type.Literal('ownership'), Type.Literal('control')], {
                description: 'Why this person is considered a beneficial owner of the entity.',
              }),
            }),
            {
              description:
                'The identifying details of anyone controlling or owning 25% or more of the corporation.',
            },
          ),
          incorporation_state: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description:
                "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
            }),
          ),
          name: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The legal name of the corporation.',
          }),
          tax_identifier: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The Employer Identification Number (EIN) for the corporation.',
          }),
          website: Type.Optional(Type.String({ description: 'The website of the corporation.' })),
        },
        {
          description:
            'Details of the corporation entity to create. Required if `structure` is equal to `corporation`.',
        },
      ),
    ),
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'The description you choose to give the entity.',
      }),
    ),
    joint: Type.Optional(
      Type.Object(
        {
          individuals: Type.Array(
            Type.Object({
              address: Type.Object(
                {
                  city: Type.String({
                    minLength: 1,
                    maxLength: 200,
                    description: 'The city of the address.',
                  }),
                  line1: Type.String({
                    minLength: 1,
                    maxLength: 200,
                    description:
                      'The first line of the address. This is usually the street number and street.',
                  }),
                  line2: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 200,
                      description:
                        'The second line of the address. This might be the floor or room number.',
                    }),
                  ),
                  state: Type.String({
                    minLength: 1,
                    maxLength: 200,
                    description:
                      'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                  }),
                  zip: Type.String({
                    minLength: 1,
                    maxLength: 200,
                    description: 'The ZIP code of the address.',
                  }),
                },
                { description: "The individual's address." },
              ),
              confirmed_no_us_tax_id: Type.Optional(
                Type.Boolean({
                  description:
                    "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                }),
              ),
              date_of_birth: Type.String({
                format: 'date',
                description: "The person's date of birth in YYYY-MM-DD format.",
              }),
              identification: Type.Object(
                {
                  drivers_license: Type.Optional(
                    Type.Object(
                      {
                        expiration_date: Type.String({
                          format: 'date',
                          description:
                            "The driver's license's expiration date in YYYY-MM-DD format.",
                        }),
                        file_id: Type.String({
                          description:
                            "The identifier of the File containing the driver's license.",
                        }),
                        state: Type.String({
                          minLength: 1,
                          maxLength: 200,
                          description: "The state that issued the provided driver's license.",
                        }),
                      },
                      {
                        description:
                          "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                      },
                    ),
                  ),
                  method: Type.Union(
                    [
                      Type.Literal('social_security_number'),
                      Type.Literal('individual_taxpayer_identification_number'),
                      Type.Literal('passport'),
                      Type.Literal('drivers_license'),
                      Type.Literal('other'),
                    ],
                    {
                      description: "A method that can be used to verify the individual's identity.",
                    },
                  ),
                  number: Type.String({
                    minLength: 4,
                    maxLength: 200,
                    description:
                      "An identification number that can be used to verify the individual's identity, such as a social security number.",
                  }),
                  other: Type.Optional(
                    Type.Object(
                      {
                        country: Type.String({
                          minLength: 1,
                          maxLength: 200,
                          description:
                            'The two-character ISO 3166-1 code representing the country that issued the document.',
                        }),
                        description: Type.String({
                          minLength: 1,
                          maxLength: 200,
                          description: 'A description of the document submitted.',
                        }),
                        expiration_date: Type.Optional(
                          Type.String({
                            format: 'date',
                            description: "The document's expiration date in YYYY-MM-DD format.",
                          }),
                        ),
                        file_id: Type.String({
                          description: 'The identifier of the File containing the document.',
                        }),
                      },
                      {
                        description:
                          'Information about the identification document provided. Required if `method` is equal to `other`.',
                      },
                    ),
                  ),
                  passport: Type.Optional(
                    Type.Object(
                      {
                        country: Type.String({
                          minLength: 1,
                          maxLength: 200,
                          description: 'The country that issued the passport.',
                        }),
                        expiration_date: Type.String({
                          format: 'date',
                          description: "The passport's expiration date in YYYY-MM-DD format.",
                        }),
                        file_id: Type.String({
                          description: 'The identifier of the File containing the passport.',
                        }),
                      },
                      {
                        description:
                          'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                      },
                    ),
                  ),
                },
                { description: "A means of verifying the person's identity." },
              ),
              name: Type.String({
                minLength: 1,
                maxLength: 200,
                description: "The person's legal name.",
              }),
            }),
            { description: 'The two individuals that share control of the entity.' },
          ),
          name: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description: 'The name of the joint entity.',
            }),
          ),
        },
        {
          description:
            'Details of the joint entity to create. Required if `structure` is equal to `joint`.',
        },
      ),
    ),
    natural_person: Type.Optional(
      Type.Object(
        {
          address: Type.Object(
            {
              city: Type.String({
                minLength: 1,
                maxLength: 200,
                description: 'The city of the address.',
              }),
              line1: Type.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The first line of the address. This is usually the street number and street.',
              }),
              line2: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 200,
                  description:
                    'The second line of the address. This might be the floor or room number.',
                }),
              ),
              state: Type.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: Type.String({
                minLength: 1,
                maxLength: 200,
                description: 'The ZIP code of the address.',
              }),
            },
            { description: "The individual's address." },
          ),
          confirmed_no_us_tax_id: Type.Optional(
            Type.Boolean({
              description:
                "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
            }),
          ),
          date_of_birth: Type.String({
            format: 'date',
            description: "The person's date of birth in YYYY-MM-DD format.",
          }),
          identification: Type.Object(
            {
              drivers_license: Type.Optional(
                Type.Object(
                  {
                    expiration_date: Type.String({
                      format: 'date',
                      description: "The driver's license's expiration date in YYYY-MM-DD format.",
                    }),
                    file_id: Type.String({
                      description: "The identifier of the File containing the driver's license.",
                    }),
                    state: Type.String({
                      minLength: 1,
                      maxLength: 200,
                      description: "The state that issued the provided driver's license.",
                    }),
                  },
                  {
                    description:
                      "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                  },
                ),
              ),
              method: Type.Union(
                [
                  Type.Literal('social_security_number'),
                  Type.Literal('individual_taxpayer_identification_number'),
                  Type.Literal('passport'),
                  Type.Literal('drivers_license'),
                  Type.Literal('other'),
                ],
                { description: "A method that can be used to verify the individual's identity." },
              ),
              number: Type.String({
                minLength: 4,
                maxLength: 200,
                description:
                  "An identification number that can be used to verify the individual's identity, such as a social security number.",
              }),
              other: Type.Optional(
                Type.Object(
                  {
                    country: Type.String({
                      minLength: 1,
                      maxLength: 200,
                      description:
                        'The two-character ISO 3166-1 code representing the country that issued the document.',
                    }),
                    description: Type.String({
                      minLength: 1,
                      maxLength: 200,
                      description: 'A description of the document submitted.',
                    }),
                    expiration_date: Type.Optional(
                      Type.String({
                        format: 'date',
                        description: "The document's expiration date in YYYY-MM-DD format.",
                      }),
                    ),
                    file_id: Type.String({
                      description: 'The identifier of the File containing the document.',
                    }),
                  },
                  {
                    description:
                      'Information about the identification document provided. Required if `method` is equal to `other`.',
                  },
                ),
              ),
              passport: Type.Optional(
                Type.Object(
                  {
                    country: Type.String({
                      minLength: 1,
                      maxLength: 200,
                      description: 'The country that issued the passport.',
                    }),
                    expiration_date: Type.String({
                      format: 'date',
                      description: "The passport's expiration date in YYYY-MM-DD format.",
                    }),
                    file_id: Type.String({
                      description: 'The identifier of the File containing the passport.',
                    }),
                  },
                  {
                    description:
                      'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                  },
                ),
              ),
            },
            { description: "A means of verifying the person's identity." },
          ),
          name: Type.String({
            minLength: 1,
            maxLength: 200,
            description: "The person's legal name.",
          }),
        },
        {
          description:
            'Details of the natural person entity to create. Required if `structure` is equal to `natural_person`. Natural people entities should be submitted with `social_security_number` or `individual_taxpayer_identification_number` identification methods.',
        },
      ),
    ),
    relationship: Type.Union(
      [Type.Literal('affiliated'), Type.Literal('informational'), Type.Literal('unaffiliated')],
      { description: 'The relationship between your group and the entity.' },
    ),
    structure: Type.Union(
      [
        Type.Literal('corporation'),
        Type.Literal('natural_person'),
        Type.Literal('joint'),
        Type.Literal('trust'),
      ],
      { description: 'The type of Entity to create.' },
    ),
    supplemental_documents: Type.Optional(
      Type.Array(
        Type.Object({
          file_id: Type.String({
            description: 'The identifier of the File containing the document.',
          }),
        }),
        { description: 'Additional documentation associated with the entity.' },
      ),
    ),
    trust: Type.Optional(
      Type.Object(
        {
          address: Type.Object(
            {
              city: Type.String({
                minLength: 1,
                maxLength: 200,
                description: 'The city of the address.',
              }),
              line1: Type.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The first line of the address. This is usually the street number and street.',
              }),
              line2: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 200,
                  description:
                    'The second line of the address. This might be the floor or room number.',
                }),
              ),
              state: Type.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: Type.String({
                minLength: 1,
                maxLength: 200,
                description: 'The ZIP code of the address.',
              }),
            },
            { description: "The trust's address." },
          ),
          category: Type.Union([Type.Literal('revocable'), Type.Literal('irrevocable')], {
            description:
              'Whether the trust is `revocable` or `irrevocable`. Irrevocable trusts require their own Employer Identification Number. Revocable trusts require information about the individual `grantor` who created the trust.',
          }),
          formation_document_file_id: Type.Optional(
            Type.String({
              description:
                'The identifier of the File containing the formation document of the trust.',
            }),
          ),
          formation_state: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description:
                'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
            }),
          ),
          grantor: Type.Optional(
            Type.Object(
              {
                address: Type.Object(
                  {
                    city: Type.String({
                      minLength: 1,
                      maxLength: 200,
                      description: 'The city of the address.',
                    }),
                    line1: Type.String({
                      minLength: 1,
                      maxLength: 200,
                      description:
                        'The first line of the address. This is usually the street number and street.',
                    }),
                    line2: Type.Optional(
                      Type.String({
                        minLength: 1,
                        maxLength: 200,
                        description:
                          'The second line of the address. This might be the floor or room number.',
                      }),
                    ),
                    state: Type.String({
                      minLength: 1,
                      maxLength: 200,
                      description:
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                    }),
                    zip: Type.String({
                      minLength: 1,
                      maxLength: 200,
                      description: 'The ZIP code of the address.',
                    }),
                  },
                  { description: "The individual's address." },
                ),
                confirmed_no_us_tax_id: Type.Optional(
                  Type.Boolean({
                    description:
                      "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                  }),
                ),
                date_of_birth: Type.String({
                  format: 'date',
                  description: "The person's date of birth in YYYY-MM-DD format.",
                }),
                identification: Type.Object(
                  {
                    drivers_license: Type.Optional(
                      Type.Object(
                        {
                          expiration_date: Type.String({
                            format: 'date',
                            description:
                              "The driver's license's expiration date in YYYY-MM-DD format.",
                          }),
                          file_id: Type.String({
                            description:
                              "The identifier of the File containing the driver's license.",
                          }),
                          state: Type.String({
                            minLength: 1,
                            maxLength: 200,
                            description: "The state that issued the provided driver's license.",
                          }),
                        },
                        {
                          description:
                            "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                        },
                      ),
                    ),
                    method: Type.Union(
                      [
                        Type.Literal('social_security_number'),
                        Type.Literal('individual_taxpayer_identification_number'),
                        Type.Literal('passport'),
                        Type.Literal('drivers_license'),
                        Type.Literal('other'),
                      ],
                      {
                        description:
                          "A method that can be used to verify the individual's identity.",
                      },
                    ),
                    number: Type.String({
                      minLength: 4,
                      maxLength: 200,
                      description:
                        "An identification number that can be used to verify the individual's identity, such as a social security number.",
                    }),
                    other: Type.Optional(
                      Type.Object(
                        {
                          country: Type.String({
                            minLength: 1,
                            maxLength: 200,
                            description:
                              'The two-character ISO 3166-1 code representing the country that issued the document.',
                          }),
                          description: Type.String({
                            minLength: 1,
                            maxLength: 200,
                            description: 'A description of the document submitted.',
                          }),
                          expiration_date: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: "The document's expiration date in YYYY-MM-DD format.",
                            }),
                          ),
                          file_id: Type.String({
                            description: 'The identifier of the File containing the document.',
                          }),
                        },
                        {
                          description:
                            'Information about the identification document provided. Required if `method` is equal to `other`.',
                        },
                      ),
                    ),
                    passport: Type.Optional(
                      Type.Object(
                        {
                          country: Type.String({
                            minLength: 1,
                            maxLength: 200,
                            description: 'The country that issued the passport.',
                          }),
                          expiration_date: Type.String({
                            format: 'date',
                            description: "The passport's expiration date in YYYY-MM-DD format.",
                          }),
                          file_id: Type.String({
                            description: 'The identifier of the File containing the passport.',
                          }),
                        },
                        {
                          description:
                            'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                        },
                      ),
                    ),
                  },
                  { description: "A means of verifying the person's identity." },
                ),
                name: Type.String({
                  minLength: 1,
                  maxLength: 200,
                  description: "The person's legal name.",
                }),
              },
              {
                description:
                  'The grantor of the trust. Required if `category` is equal to `revocable`.',
              },
            ),
          ),
          name: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The legal name of the trust.',
          }),
          tax_identifier: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description:
                'The Employer Identification Number (EIN) for the trust. Required if `category` is equal to `irrevocable`.',
            }),
          ),
          trustees: Type.Array(
            Type.Object({
              individual: Type.Optional(
                Type.Object(
                  {
                    address: Type.Object(
                      {
                        city: Type.String({
                          minLength: 1,
                          maxLength: 200,
                          description: 'The city of the address.',
                        }),
                        line1: Type.String({
                          minLength: 1,
                          maxLength: 200,
                          description:
                            'The first line of the address. This is usually the street number and street.',
                        }),
                        line2: Type.Optional(
                          Type.String({
                            minLength: 1,
                            maxLength: 200,
                            description:
                              'The second line of the address. This might be the floor or room number.',
                          }),
                        ),
                        state: Type.String({
                          minLength: 1,
                          maxLength: 200,
                          description:
                            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                        }),
                        zip: Type.String({
                          minLength: 1,
                          maxLength: 200,
                          description: 'The ZIP code of the address.',
                        }),
                      },
                      { description: "The individual's address." },
                    ),
                    confirmed_no_us_tax_id: Type.Optional(
                      Type.Boolean({
                        description:
                          "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                      }),
                    ),
                    date_of_birth: Type.String({
                      format: 'date',
                      description: "The person's date of birth in YYYY-MM-DD format.",
                    }),
                    identification: Type.Object(
                      {
                        drivers_license: Type.Optional(
                          Type.Object(
                            {
                              expiration_date: Type.String({
                                format: 'date',
                                description:
                                  "The driver's license's expiration date in YYYY-MM-DD format.",
                              }),
                              file_id: Type.String({
                                description:
                                  "The identifier of the File containing the driver's license.",
                              }),
                              state: Type.String({
                                minLength: 1,
                                maxLength: 200,
                                description: "The state that issued the provided driver's license.",
                              }),
                            },
                            {
                              description:
                                "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                            },
                          ),
                        ),
                        method: Type.Union(
                          [
                            Type.Literal('social_security_number'),
                            Type.Literal('individual_taxpayer_identification_number'),
                            Type.Literal('passport'),
                            Type.Literal('drivers_license'),
                            Type.Literal('other'),
                          ],
                          {
                            description:
                              "A method that can be used to verify the individual's identity.",
                          },
                        ),
                        number: Type.String({
                          minLength: 4,
                          maxLength: 200,
                          description:
                            "An identification number that can be used to verify the individual's identity, such as a social security number.",
                        }),
                        other: Type.Optional(
                          Type.Object(
                            {
                              country: Type.String({
                                minLength: 1,
                                maxLength: 200,
                                description:
                                  'The two-character ISO 3166-1 code representing the country that issued the document.',
                              }),
                              description: Type.String({
                                minLength: 1,
                                maxLength: 200,
                                description: 'A description of the document submitted.',
                              }),
                              expiration_date: Type.Optional(
                                Type.String({
                                  format: 'date',
                                  description:
                                    "The document's expiration date in YYYY-MM-DD format.",
                                }),
                              ),
                              file_id: Type.String({
                                description: 'The identifier of the File containing the document.',
                              }),
                            },
                            {
                              description:
                                'Information about the identification document provided. Required if `method` is equal to `other`.',
                            },
                          ),
                        ),
                        passport: Type.Optional(
                          Type.Object(
                            {
                              country: Type.String({
                                minLength: 1,
                                maxLength: 200,
                                description: 'The country that issued the passport.',
                              }),
                              expiration_date: Type.String({
                                format: 'date',
                                description: "The passport's expiration date in YYYY-MM-DD format.",
                              }),
                              file_id: Type.String({
                                description: 'The identifier of the File containing the passport.',
                              }),
                            },
                            {
                              description:
                                'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                            },
                          ),
                        ),
                      },
                      { description: "A means of verifying the person's identity." },
                    ),
                    name: Type.String({
                      minLength: 1,
                      maxLength: 200,
                      description: "The person's legal name.",
                    }),
                  },
                  {
                    description:
                      'Details of the individual trustee. Required when the trustee `structure` is equal to `individual`.',
                  },
                ),
              ),
              structure: Type.Literal('individual', {
                description: 'The structure of the trustee.',
              }),
            }),
            { description: 'The trustees of the trust.' },
          ),
        },
        {
          description:
            'Details of the trust entity to create. Required if `structure` is equal to `trust`.',
        },
      ),
    ),
  },
  {
    ref: 'create_an_entity_parameters',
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
  },
)

export type CreateAnEntityParameters = Static<typeof CreateAnEntityParametersSchema>

export const CreateAnEventSubscriptionParametersSchema = Type.Object(
  {
    selected_event_category: Type.Optional(
      Type.Union(
        [
          Type.Literal('account.created'),
          Type.Literal('account.updated'),
          Type.Literal('account_number.created'),
          Type.Literal('account_number.updated'),
          Type.Literal('account_statement.created'),
          Type.Literal('account_transfer.created'),
          Type.Literal('account_transfer.updated'),
          Type.Literal('ach_prenotification.created'),
          Type.Literal('ach_prenotification.updated'),
          Type.Literal('ach_transfer.created'),
          Type.Literal('ach_transfer.updated'),
          Type.Literal('card.created'),
          Type.Literal('card.updated'),
          Type.Literal('card_dispute.created'),
          Type.Literal('card_dispute.updated'),
          Type.Literal('check_deposit.created'),
          Type.Literal('check_deposit.updated'),
          Type.Literal('check_transfer.created'),
          Type.Literal('check_transfer.updated'),
          Type.Literal('declined_transaction.created'),
          Type.Literal('digital_wallet_token.created'),
          Type.Literal('digital_wallet_token.updated'),
          Type.Literal('document.created'),
          Type.Literal('entity.created'),
          Type.Literal('entity.updated'),
          Type.Literal('external_account.created'),
          Type.Literal('file.created'),
          Type.Literal('group.updated'),
          Type.Literal('group.heartbeat'),
          Type.Literal('inbound_ach_transfer_return.created'),
          Type.Literal('inbound_ach_transfer_return.updated'),
          Type.Literal('inbound_wire_drawdown_request.created'),
          Type.Literal('oauth_connection.created'),
          Type.Literal('oauth_connection.deactivated'),
          Type.Literal('pending_transaction.created'),
          Type.Literal('pending_transaction.updated'),
          Type.Literal('real_time_decision.card_authorization_requested'),
          Type.Literal('real_time_decision.digital_wallet_token_requested'),
          Type.Literal('real_time_decision.digital_wallet_authentication_requested'),
          Type.Literal('real_time_payments_transfer.created'),
          Type.Literal('real_time_payments_transfer.updated'),
          Type.Literal('real_time_payments_request_for_payment.created'),
          Type.Literal('real_time_payments_request_for_payment.updated'),
          Type.Literal('transaction.created'),
          Type.Literal('wire_drawdown_request.created'),
          Type.Literal('wire_drawdown_request.updated'),
          Type.Literal('wire_transfer.created'),
          Type.Literal('wire_transfer.updated'),
        ],
        {
          description:
            'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
        },
      ),
    ),
    shared_secret: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 100,
        description:
          'The key that will be used to sign webhooks. If no value is passed, a random string will be used as default.',
      }),
    ),
    url: Type.String({ description: "The URL you'd like us to send webhooks to." }),
  },
  {
    ref: 'create_an_event_subscription_parameters',
    examples: [{ url: 'https://website.com/webhooks' }],
  },
)

export type CreateAnEventSubscriptionParameters = Static<
  typeof CreateAnEventSubscriptionParametersSchema
>

export const CreateAnExternalAccountParametersSchema = Type.Object(
  {
    account_number: Type.String({
      minLength: 1,
      maxLength: 17,
      description: 'The account number for the destination account.',
    }),
    description: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'The name you choose for the Account.',
    }),
    funding: Type.Optional(
      Type.Union([Type.Literal('checking'), Type.Literal('savings'), Type.Literal('other')], {
        description: 'The type of the destination account. Defaults to `checking`.',
      }),
    ),
    routing_number: Type.String({
      minLength: 9,
      maxLength: 9,
      description:
        "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
    }),
  },
  {
    ref: 'create_an_external_account_parameters',
    examples: [
      { account_number: '987654321', description: 'Landlord', routing_number: '101050001' },
    ],
  },
)

export type CreateAnExternalAccountParameters = Static<
  typeof CreateAnExternalAccountParametersSchema
>

export const DeclinedTransactionSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier for the Account the Declined Transaction belongs to.',
    }),
    amount: Type.Integer({
      description:
        'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
    }),
    currency: Type.Union(
      [
        Type.Literal('CAD'),
        Type.Literal('CHF'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('JPY'),
        Type.Literal('USD'),
      ],
      {
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
      },
    ),
    description: Type.String({ description: 'This is the description the vendor provides.' }),
    id: Type.String({ description: 'The Declined Transaction identifier.' }),
    route_id: Type.Union([
      Type.String({
        description:
          'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
      }),
      Type.Null(),
    ]),
    route_type: Type.Union([
      Type.String({ description: 'The type of the route this Declined Transaction came through.' }),
      Type.Null(),
    ]),
    source: Type.Object(
      {
        ach_decline: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              originator_company_descriptive_date: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_company_discretionary_data: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_company_id: Type.String({ description: '' }),
              originator_company_name: Type.String({ description: '' }),
              reason: Type.Union(
                [
                  Type.Literal('ach_route_canceled'),
                  Type.Literal('ach_route_disabled'),
                  Type.Literal('breaches_limit'),
                  Type.Literal('credit_entry_refused_by_receiver'),
                  Type.Literal('duplicate_return'),
                  Type.Literal('entity_not_active'),
                  Type.Literal('transaction_not_allowed'),
                  Type.Literal('group_locked'),
                  Type.Literal('insufficient_funds'),
                  Type.Literal('no_ach_route'),
                  Type.Literal('originator_request'),
                ],
                { description: 'Why the ACH transfer was declined.' },
              ),
              receiver_id_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
              receiver_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
              trace_number: Type.String({ description: '' }),
            },
            {
              description:
                'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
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
            },
          ),
          Type.Null(),
        ]),
        card_decline: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                },
              ),
              digital_wallet_token_id: Type.Union([
                Type.String({
                  description:
                    'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                }),
                Type.Null(),
              ]),
              merchant_acceptor_id: Type.String({
                description:
                  'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
              }),
              merchant_category_code: Type.Union([
                Type.String({
                  description:
                    'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                }),
                Type.Null(),
              ]),
              merchant_city: Type.Union([
                Type.String({ description: 'The city the merchant resides in.' }),
                Type.Null(),
              ]),
              merchant_country: Type.Union([
                Type.String({ description: 'The country the merchant resides in.' }),
                Type.Null(),
              ]),
              merchant_descriptor: Type.String({
                description:
                  'The merchant descriptor of the merchant the card is transacting with.',
              }),
              merchant_state: Type.Union([
                Type.String({ description: 'The state the merchant resides in.' }),
                Type.Null(),
              ]),
              network: Type.Literal('visa', {
                description: 'The payment network used to process this card authorization',
              }),
              network_details: Type.Object(
                {
                  visa: Type.Object(
                    {
                      electronic_commerce_indicator: Type.Union([
                        Type.Union(
                          [
                            Type.Literal('mail_phone_order'),
                            Type.Literal('recurring'),
                            Type.Literal('installment'),
                            Type.Literal('unknown_mail_phone_order'),
                            Type.Literal('secure_electronic_commerce'),
                            Type.Literal(
                              'non_authenticated_security_transaction_at_3ds_capable_merchant',
                            ),
                            Type.Literal('non_authenticated_security_transaction'),
                            Type.Literal('non_secure_transaction'),
                          ],
                          {
                            description:
                              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                          },
                        ),
                        Type.Null(),
                      ]),
                      point_of_service_entry_mode: Type.Union([
                        Type.Union(
                          [
                            Type.Literal('manual'),
                            Type.Literal('magnetic_stripe_no_cvv'),
                            Type.Literal('optical_code'),
                            Type.Literal('integrated_circuit_card'),
                            Type.Literal('contactless'),
                            Type.Literal('credential_on_file'),
                            Type.Literal('magnetic_stripe'),
                            Type.Literal('contactless_magnetic_stripe'),
                            Type.Literal('integrated_circuit_card_no_cvv'),
                          ],
                          {
                            description:
                              "The method used to enter the cardholder's primary account number and card expiration date",
                          },
                        ),
                        Type.Null(),
                      ]),
                    },
                    { description: 'Fields specific to the `visa` network' },
                  ),
                },
                { description: 'Fields specific to the `network`' },
              ),
              real_time_decision_id: Type.Union([
                Type.String({
                  description:
                    'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                }),
                Type.Null(),
              ]),
              reason: Type.Union(
                [
                  Type.Literal('card_not_active'),
                  Type.Literal('entity_not_active'),
                  Type.Literal('group_locked'),
                  Type.Literal('insufficient_funds'),
                  Type.Literal('cvv2_mismatch'),
                  Type.Literal('transaction_not_allowed'),
                  Type.Literal('breaches_limit'),
                  Type.Literal('webhook_declined'),
                  Type.Literal('webhook_timed_out'),
                  Type.Literal('declined_by_stand_in_processing'),
                ],
                { description: 'Why the transaction was declined.' },
              ),
            },
            {
              description:
                'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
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
            },
          ),
          Type.Null(),
        ]),
        card_route_decline: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                },
              ),
              merchant_acceptor_id: Type.String({ description: '' }),
              merchant_category_code: Type.Union([Type.String({ description: '' }), Type.Null()]),
              merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
              merchant_country: Type.String({ description: '' }),
              merchant_descriptor: Type.String({ description: '' }),
              merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
            },
            {
              description:
                'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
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
            },
          ),
          Type.Null(),
        ]),
        category: Type.Union(
          [
            Type.Literal('ach_decline'),
            Type.Literal('card_decline'),
            Type.Literal('check_decline'),
            Type.Literal('inbound_real_time_payments_transfer_decline'),
            Type.Literal('international_ach_decline'),
            Type.Literal('card_route_decline'),
            Type.Literal('other'),
          ],
          {
            description:
              'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          },
        ),
        check_decline: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              auxiliary_on_us: Type.Union([Type.String({ description: '' }), Type.Null()]),
              reason: Type.Union(
                [
                  Type.Literal('ach_route_canceled'),
                  Type.Literal('ach_route_disabled'),
                  Type.Literal('breaches_limit'),
                  Type.Literal('entity_not_active'),
                  Type.Literal('group_locked'),
                  Type.Literal('insufficient_funds'),
                  Type.Literal('unable_to_locate_account'),
                  Type.Literal('unable_to_process'),
                  Type.Literal('refer_to_image'),
                  Type.Literal('stop_payment_requested'),
                  Type.Literal('returned'),
                ],
                { description: 'Why the check was declined.' },
              ),
            },
            {
              description:
                'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
              examples: [{ amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' }],
            },
          ),
          Type.Null(),
        ]),
        inbound_real_time_payments_transfer_decline: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              creditor_name: Type.String({
                description:
                  'The name the sender of the transfer specified as the recipient of the transfer.',
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                },
              ),
              debtor_account_number: Type.String({
                description: 'The account number of the account that sent the transfer.',
              }),
              debtor_name: Type.String({
                description: 'The name provided by the sender of the transfer.',
              }),
              debtor_routing_number: Type.String({
                description: 'The routing number of the account that sent the transfer.',
              }),
              reason: Type.Union(
                [
                  Type.Literal('account_number_canceled'),
                  Type.Literal('account_number_disabled'),
                  Type.Literal('group_locked'),
                  Type.Literal('entity_not_active'),
                  Type.Literal('real_time_payments_not_enabled'),
                ],
                { description: 'Why the transfer was declined.' },
              ),
              remittance_information: Type.Union([
                Type.String({ description: 'Additional information included with the transfer.' }),
                Type.Null(),
              ]),
              transaction_identification: Type.String({
                description:
                  'The Real Time Payments network identification of the declined transfer.',
              }),
            },
            {
              description:
                'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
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
            },
          ),
          Type.Null(),
        ]),
        international_ach_decline: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              destination_country_code: Type.String({ description: '' }),
              destination_currency_code: Type.String({ description: '' }),
              foreign_exchange_indicator: Type.String({ description: '' }),
              foreign_exchange_reference: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              foreign_exchange_reference_indicator: Type.String({ description: '' }),
              foreign_payment_amount: Type.Integer({ description: '' }),
              foreign_trace_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
              international_transaction_type_code: Type.String({ description: '' }),
              originating_currency_code: Type.String({ description: '' }),
              originating_depository_financial_institution_branch_country: Type.String({
                description: '',
              }),
              originating_depository_financial_institution_id: Type.String({ description: '' }),
              originating_depository_financial_institution_id_qualifier: Type.String({
                description: '',
              }),
              originating_depository_financial_institution_name: Type.String({ description: '' }),
              originator_city: Type.String({ description: '' }),
              originator_company_entry_description: Type.String({ description: '' }),
              originator_country: Type.String({ description: '' }),
              originator_identification: Type.String({ description: '' }),
              originator_name: Type.String({ description: '' }),
              originator_postal_code: Type.Union([Type.String({ description: '' }), Type.Null()]),
              originator_state_or_province: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_street_address: Type.String({ description: '' }),
              payment_related_information: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              payment_related_information2: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              receiver_city: Type.String({ description: '' }),
              receiver_country: Type.String({ description: '' }),
              receiver_identification_number: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              receiver_postal_code: Type.Union([Type.String({ description: '' }), Type.Null()]),
              receiver_state_or_province: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              receiver_street_address: Type.String({ description: '' }),
              receiving_company_or_individual_name: Type.String({ description: '' }),
              receiving_depository_financial_institution_country: Type.String({ description: '' }),
              receiving_depository_financial_institution_id: Type.String({ description: '' }),
              receiving_depository_financial_institution_id_qualifier: Type.String({
                description: '',
              }),
              receiving_depository_financial_institution_name: Type.String({ description: '' }),
              trace_number: Type.String({ description: '' }),
            },
            {
              description:
                'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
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
            },
          ),
          Type.Null(),
        ]),
      },
      {
        description:
          "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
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
      },
    ),
    type: Type.Literal('declined_transaction', {
      description:
        "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
    }),
  },
  {
    ref: 'declined_transaction',
    description:
      'Declined Transactions are refused additions and removals of money from your bank account. For example, Declined Transactions are caused when your Account has an insufficient balance or your Limits are triggered.',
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
  },
)

export type DeclinedTransaction = Static<typeof DeclinedTransactionSchema>

export const DeclinedTransactionListSchema = Type.Object(
  {
    data: Type.Array(DeclinedTransactionSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'declined_transaction_list',
    description: 'A list of Declined Transaction objects',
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
  },
)

export type DeclinedTransactionList = Static<typeof DeclinedTransactionListSchema>

export const DigitalWalletTokenSchema = Type.Object(
  {
    card_id: Type.String({
      description: 'The identifier for the Card this Digital Wallet Token belongs to.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
    }),
    id: Type.String({ description: 'The Digital Wallet Token identifier.' }),
    status: Type.Union(
      [
        Type.Literal('active'),
        Type.Literal('inactive'),
        Type.Literal('suspended'),
        Type.Literal('deactivated'),
      ],
      { description: 'This indicates if payments can be made with the Digital Wallet Token.' },
    ),
    token_requestor: Type.Union([Type.Literal('apple_pay'), Type.Literal('google_pay')], {
      description: 'The digital wallet app being used.',
    }),
    type: Type.Literal('digital_wallet_token', {
      description:
        "A constant representing the object's type. For this resource it will always be `digital_wallet_token`.",
    }),
  },
  {
    ref: 'digital_wallet_token',
    description:
      'A Digital Wallet Token is created when a user adds a Card to their Apple Pay or Google Pay app. The Digital Wallet Token can be used for purchases just like a Card.',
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
  },
)

export type DigitalWalletToken = Static<typeof DigitalWalletTokenSchema>

export const DigitalWalletTokenListSchema = Type.Object(
  {
    data: Type.Array(DigitalWalletTokenSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'digital_wallet_token_list',
    description: 'A list of Digital Wallet Token objects',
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
  },
)

export type DigitalWalletTokenList = Static<typeof DigitalWalletTokenListSchema>

export const DocumentSchema = Type.Object(
  {
    category: Type.Literal('form_1099_int', { description: 'The type of document.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Document was created.',
    }),
    entity_id: Type.Union([
      Type.String({ description: 'The identifier of the Entity the document was generated for.' }),
      Type.Null(),
    ]),
    file_id: Type.String({
      description: "The identifier of the File containing the Document's contents.",
    }),
    id: Type.String({ description: 'The Document identifier.' }),
    type: Type.Literal('document', {
      description:
        "A constant representing the object's type. For this resource it will always be `document`.",
    }),
  },
  {
    ref: 'document',
    description:
      'Increase generates certain documents / forms automatically for your application; they can be listed here. Currently the only supported document type is IRS Form 1099-INT.',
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
  },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentListSchema = Type.Object(
  {
    data: Type.Array(DocumentSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'document_list',
    description: 'A list of Document objects',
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
  },
)

export type DocumentList = Static<typeof DocumentListSchema>

export const EntitySchema = Type.Object(
  {
    corporation: Type.Union([
      Type.Object(
        {
          address: Type.Object(
            {
              city: Type.String({ description: 'The city of the address.' }),
              line1: Type.String({ description: 'The first line of the address.' }),
              line2: Type.Union([
                Type.String({ description: 'The second line of the address.' }),
                Type.Null(),
              ]),
              state: Type.String({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: Type.String({ description: 'The ZIP code of the address.' }),
            },
            {
              description: "The corporation's address.",
              examples: [
                {
                  city: 'New York',
                  line1: '33 Liberty Street',
                  line2: null,
                  state: 'NY',
                  zip: '10045',
                },
              ],
            },
          ),
          beneficial_owners: Type.Array(
            Type.Object({
              company_title: Type.Union([
                Type.String({ description: "This person's role or title within the entity." }),
                Type.Null(),
              ]),
              individual: Type.Object(
                {
                  address: Type.Object(
                    {
                      city: Type.String({ description: 'The city of the address.' }),
                      line1: Type.String({ description: 'The first line of the address.' }),
                      line2: Type.Union([
                        Type.String({ description: 'The second line of the address.' }),
                        Type.Null(),
                      ]),
                      state: Type.String({
                        description:
                          'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                      }),
                      zip: Type.String({ description: 'The ZIP code of the address.' }),
                    },
                    {
                      description: "The person's address.",
                      examples: [
                        {
                          city: 'New York',
                          line1: '33 Liberty Street',
                          line2: null,
                          state: 'NY',
                          zip: '10045',
                        },
                      ],
                    },
                  ),
                  date_of_birth: Type.String({
                    format: 'date',
                    description: "The person's date of birth in YYYY-MM-DD format.",
                  }),
                  identification: Type.Object(
                    {
                      method: Type.Union(
                        [
                          Type.Literal('social_security_number'),
                          Type.Literal('individual_taxpayer_identification_number'),
                          Type.Literal('passport'),
                          Type.Literal('drivers_license'),
                          Type.Literal('other'),
                        ],
                        {
                          description:
                            "A method that can be used to verify the individual's identity.",
                        },
                      ),
                      number_last4: Type.String({
                        description:
                          "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                      }),
                    },
                    { description: "A means of verifying the person's identity." },
                  ),
                  name: Type.String({ description: "The person's legal name." }),
                },
                { description: 'Personal details for the beneficial owner.' },
              ),
              prong: Type.Union([Type.Literal('ownership'), Type.Literal('control')], {
                description: 'Why this person is considered a beneficial owner of the entity.',
              }),
            }),
            {
              description:
                'The identifying details of anyone controlling or owning 25% or more of the corporation.',
            },
          ),
          incorporation_state: Type.Union([
            Type.String({
              description:
                "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
            }),
            Type.Null(),
          ]),
          name: Type.String({ description: 'The legal name of the corporation.' }),
          tax_identifier: Type.Union([
            Type.String({
              description: 'The Employer Identification Number (EIN) for the corporation.',
            }),
            Type.Null(),
          ]),
          website: Type.Union([
            Type.String({ description: 'The website of the corporation.' }),
            Type.Null(),
          ]),
        },
        {
          description:
            'Details of the corporation entity. Will be present if `structure` is equal to `corporation`.',
        },
      ),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({ description: "The entity's description for display purposes." }),
      Type.Null(),
    ]),
    id: Type.String({ description: "The entity's identifier." }),
    joint: Type.Union([
      Type.Object(
        {
          individuals: Type.Array(
            Type.Object({
              address: Type.Object(
                {
                  city: Type.String({ description: 'The city of the address.' }),
                  line1: Type.String({ description: 'The first line of the address.' }),
                  line2: Type.Union([
                    Type.String({ description: 'The second line of the address.' }),
                    Type.Null(),
                  ]),
                  state: Type.String({
                    description:
                      'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                  }),
                  zip: Type.String({ description: 'The ZIP code of the address.' }),
                },
                {
                  description: "The person's address.",
                  examples: [
                    {
                      city: 'New York',
                      line1: '33 Liberty Street',
                      line2: null,
                      state: 'NY',
                      zip: '10045',
                    },
                  ],
                },
              ),
              date_of_birth: Type.String({
                format: 'date',
                description: "The person's date of birth in YYYY-MM-DD format.",
              }),
              identification: Type.Object(
                {
                  method: Type.Union(
                    [
                      Type.Literal('social_security_number'),
                      Type.Literal('individual_taxpayer_identification_number'),
                      Type.Literal('passport'),
                      Type.Literal('drivers_license'),
                      Type.Literal('other'),
                    ],
                    {
                      description: "A method that can be used to verify the individual's identity.",
                    },
                  ),
                  number_last4: Type.String({
                    description:
                      "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                  }),
                },
                { description: "A means of verifying the person's identity." },
              ),
              name: Type.String({ description: "The person's legal name." }),
            }),
            { description: 'The two individuals that share control of the entity.' },
          ),
          name: Type.String({ description: "The entity's name." }),
        },
        {
          description:
            'Details of the joint entity. Will be present if `structure` is equal to `joint`.',
        },
      ),
      Type.Null(),
    ]),
    natural_person: Type.Union([
      Type.Object(
        {
          address: Type.Object(
            {
              city: Type.String({ description: 'The city of the address.' }),
              line1: Type.String({ description: 'The first line of the address.' }),
              line2: Type.Union([
                Type.String({ description: 'The second line of the address.' }),
                Type.Null(),
              ]),
              state: Type.String({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: Type.String({ description: 'The ZIP code of the address.' }),
            },
            {
              description: "The person's address.",
              examples: [
                {
                  city: 'New York',
                  line1: '33 Liberty Street',
                  line2: null,
                  state: 'NY',
                  zip: '10045',
                },
              ],
            },
          ),
          date_of_birth: Type.String({
            format: 'date',
            description: "The person's date of birth in YYYY-MM-DD format.",
          }),
          identification: Type.Object(
            {
              method: Type.Union(
                [
                  Type.Literal('social_security_number'),
                  Type.Literal('individual_taxpayer_identification_number'),
                  Type.Literal('passport'),
                  Type.Literal('drivers_license'),
                  Type.Literal('other'),
                ],
                { description: "A method that can be used to verify the individual's identity." },
              ),
              number_last4: Type.String({
                description:
                  "The last 4 digits of the identification number that can be used to verify the individual's identity.",
              }),
            },
            { description: "A means of verifying the person's identity." },
          ),
          name: Type.String({ description: "The person's legal name." }),
        },
        {
          description:
            'Details of the natural person entity. Will be present if `structure` is equal to `natural_person`.',
        },
      ),
      Type.Null(),
    ]),
    relationship: Type.Union(
      [Type.Literal('affiliated'), Type.Literal('informational'), Type.Literal('unaffiliated')],
      { description: 'The relationship between your group and the entity.' },
    ),
    structure: Type.Union(
      [
        Type.Literal('corporation'),
        Type.Literal('natural_person'),
        Type.Literal('joint'),
        Type.Literal('trust'),
      ],
      { description: "The entity's legal structure." },
    ),
    supplemental_documents: Type.Array(
      Type.Object({ file_id: Type.String({ description: 'The File containing the document.' }) }),
      { description: 'Additional documentation associated with the entity.' },
    ),
    trust: Type.Union([
      Type.Object(
        {
          address: Type.Object(
            {
              city: Type.String({ description: 'The city of the address.' }),
              line1: Type.String({ description: 'The first line of the address.' }),
              line2: Type.Union([
                Type.String({ description: 'The second line of the address.' }),
                Type.Null(),
              ]),
              state: Type.String({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: Type.String({ description: 'The ZIP code of the address.' }),
            },
            {
              description: "The trust's address.",
              examples: [
                {
                  city: 'New York',
                  line1: '33 Liberty Street',
                  line2: null,
                  state: 'NY',
                  zip: '10045',
                },
              ],
            },
          ),
          category: Type.Union([Type.Literal('revocable'), Type.Literal('irrevocable')], {
            description: 'Whether the trust is `revocable` or `irrevocable`.',
          }),
          formation_document_file_id: Type.Union([
            Type.String({
              description: 'The ID for the File containing the formation document of the trust.',
            }),
            Type.Null(),
          ]),
          formation_state: Type.Union([
            Type.String({
              description:
                'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
            }),
            Type.Null(),
          ]),
          grantor: Type.Union([
            Type.Object(
              {
                address: Type.Object(
                  {
                    city: Type.String({ description: 'The city of the address.' }),
                    line1: Type.String({ description: 'The first line of the address.' }),
                    line2: Type.Union([
                      Type.String({ description: 'The second line of the address.' }),
                      Type.Null(),
                    ]),
                    state: Type.String({
                      description:
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                    }),
                    zip: Type.String({ description: 'The ZIP code of the address.' }),
                  },
                  {
                    description: "The person's address.",
                    examples: [
                      {
                        city: 'New York',
                        line1: '33 Liberty Street',
                        line2: null,
                        state: 'NY',
                        zip: '10045',
                      },
                    ],
                  },
                ),
                date_of_birth: Type.String({
                  format: 'date',
                  description: "The person's date of birth in YYYY-MM-DD format.",
                }),
                identification: Type.Object(
                  {
                    method: Type.Union(
                      [
                        Type.Literal('social_security_number'),
                        Type.Literal('individual_taxpayer_identification_number'),
                        Type.Literal('passport'),
                        Type.Literal('drivers_license'),
                        Type.Literal('other'),
                      ],
                      {
                        description:
                          "A method that can be used to verify the individual's identity.",
                      },
                    ),
                    number_last4: Type.String({
                      description:
                        "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                    }),
                  },
                  { description: "A means of verifying the person's identity." },
                ),
                name: Type.String({ description: "The person's legal name." }),
              },
              {
                description:
                  'The grantor of the trust. Will be present if the `category` is `revocable`.',
              },
            ),
            Type.Null(),
          ]),
          name: Type.String({ description: "The trust's name" }),
          tax_identifier: Type.Union([
            Type.String({
              description: 'The Employer Identification Number (EIN) of the trust itself.',
            }),
            Type.Null(),
          ]),
          trustees: Type.Array(
            Type.Object({
              individual: Type.Union([
                Type.Object(
                  {
                    address: Type.Object(
                      {
                        city: Type.String({ description: 'The city of the address.' }),
                        line1: Type.String({ description: 'The first line of the address.' }),
                        line2: Type.Union([
                          Type.String({ description: 'The second line of the address.' }),
                          Type.Null(),
                        ]),
                        state: Type.String({
                          description:
                            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                        }),
                        zip: Type.String({ description: 'The ZIP code of the address.' }),
                      },
                      {
                        description: "The person's address.",
                        examples: [
                          {
                            city: 'New York',
                            line1: '33 Liberty Street',
                            line2: null,
                            state: 'NY',
                            zip: '10045',
                          },
                        ],
                      },
                    ),
                    date_of_birth: Type.String({
                      format: 'date',
                      description: "The person's date of birth in YYYY-MM-DD format.",
                    }),
                    identification: Type.Object(
                      {
                        method: Type.Union(
                          [
                            Type.Literal('social_security_number'),
                            Type.Literal('individual_taxpayer_identification_number'),
                            Type.Literal('passport'),
                            Type.Literal('drivers_license'),
                            Type.Literal('other'),
                          ],
                          {
                            description:
                              "A method that can be used to verify the individual's identity.",
                          },
                        ),
                        number_last4: Type.String({
                          description:
                            "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                        }),
                      },
                      { description: "A means of verifying the person's identity." },
                    ),
                    name: Type.String({ description: "The person's legal name." }),
                  },
                  {
                    description:
                      "The individual trustee of the trust. Will be present if the trustee's `structure` is equal to `individual`.",
                  },
                ),
                Type.Null(),
              ]),
              structure: Type.Literal('individual', {
                description: 'The structure of the trustee. Will always be equal to `individual`.',
              }),
            }),
            { description: 'The trustees of the trust.' },
          ),
        },
        {
          description:
            'Details of the trust entity. Will be present if `structure` is equal to `trust`.',
        },
      ),
      Type.Null(),
    ]),
    type: Type.Literal('entity', {
      description:
        "A constant representing the object's type. For this resource it will always be `entity`.",
    }),
  },
  {
    ref: 'entity',
    description:
      'Entities are the legal entities that own accounts. They can be people, corporations, partnerships, or trusts.',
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
  },
)

export type Entity = Static<typeof EntitySchema>

export const EntityListSchema = Type.Object(
  {
    data: Type.Array(EntitySchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'entity_list',
    description: 'A list of Entity objects',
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
  },
)

export type EntityList = Static<typeof EntityListSchema>

export const ErrorSchema = Type.Union(
  [
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(404),
      title: Type.String(),
      type: Type.Literal('api_method_not_found_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(403),
      title: Type.String(),
      type: Type.Literal('environment_mismatch_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(409),
      title: Type.String(),
      type: Type.Literal('idempotency_conflict_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(422),
      title: Type.String(),
      type: Type.Literal('idempotency_unprocessable_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(403),
      title: Type.String(),
      type: Type.Literal('insufficient_permissions_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(500),
      title: Type.String(),
      type: Type.Literal('internal_server_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(401),
      title: Type.String(),
      type: Type.Literal('invalid_api_key_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(409),
      title: Type.String(),
      type: Type.Literal('invalid_operation_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      errors: Type.Optional(
        Type.Array(Type.Object({}), {
          description: 'All errors related to parsing the request parameters.',
        }),
      ),
      status: Type.Literal(400),
      title: Type.String(),
      type: Type.Literal('invalid_parameters_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(400),
      title: Type.String(),
      type: Type.Literal('malformed_request_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(404),
      title: Type.String(),
      type: Type.Literal('object_not_found_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      status: Type.Literal(403),
      title: Type.String(),
      type: Type.Literal('private_feature_error'),
    }),
    Type.Object({
      detail: Type.Union([Type.String(), Type.Null()]),
      retry_after: Type.Optional(Type.Union([Type.Integer({ description: '' }), Type.Null()])),
      status: Type.Literal(429),
      title: Type.String(),
      type: Type.Literal('rate_limited_error'),
    }),
  ],
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const EventSchema = Type.Object(
  {
    associated_object_id: Type.String({
      description: 'The identifier of the object that generated this Event.',
    }),
    associated_object_type: Type.String({
      description: 'The type of the object that generated this Event.',
    }),
    category: Type.Union(
      [
        Type.Literal('account.created'),
        Type.Literal('account.updated'),
        Type.Literal('account_number.created'),
        Type.Literal('account_number.updated'),
        Type.Literal('account_statement.created'),
        Type.Literal('account_transfer.created'),
        Type.Literal('account_transfer.updated'),
        Type.Literal('ach_prenotification.created'),
        Type.Literal('ach_prenotification.updated'),
        Type.Literal('ach_transfer.created'),
        Type.Literal('ach_transfer.updated'),
        Type.Literal('card.created'),
        Type.Literal('card.updated'),
        Type.Literal('card_dispute.created'),
        Type.Literal('card_dispute.updated'),
        Type.Literal('check_deposit.created'),
        Type.Literal('check_deposit.updated'),
        Type.Literal('check_transfer.created'),
        Type.Literal('check_transfer.updated'),
        Type.Literal('declined_transaction.created'),
        Type.Literal('digital_wallet_token.created'),
        Type.Literal('digital_wallet_token.updated'),
        Type.Literal('document.created'),
        Type.Literal('entity.created'),
        Type.Literal('entity.updated'),
        Type.Literal('external_account.created'),
        Type.Literal('file.created'),
        Type.Literal('group.updated'),
        Type.Literal('group.heartbeat'),
        Type.Literal('inbound_ach_transfer_return.created'),
        Type.Literal('inbound_ach_transfer_return.updated'),
        Type.Literal('inbound_wire_drawdown_request.created'),
        Type.Literal('oauth_connection.created'),
        Type.Literal('oauth_connection.deactivated'),
        Type.Literal('pending_transaction.created'),
        Type.Literal('pending_transaction.updated'),
        Type.Literal('real_time_decision.card_authorization_requested'),
        Type.Literal('real_time_decision.digital_wallet_token_requested'),
        Type.Literal('real_time_decision.digital_wallet_authentication_requested'),
        Type.Literal('real_time_payments_transfer.created'),
        Type.Literal('real_time_payments_transfer.updated'),
        Type.Literal('real_time_payments_request_for_payment.created'),
        Type.Literal('real_time_payments_request_for_payment.updated'),
        Type.Literal('transaction.created'),
        Type.Literal('wire_drawdown_request.created'),
        Type.Literal('wire_drawdown_request.updated'),
        Type.Literal('wire_transfer.created'),
        Type.Literal('wire_transfer.updated'),
      ],
      {
        description:
          'The category of the Event. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The time the Event was created.',
    }),
    id: Type.String({ description: 'The Event identifier.' }),
    type: Type.Literal('event', {
      description:
        "A constant representing the object's type. For this resource it will always be `event`.",
    }),
  },
  {
    ref: 'event',
    description:
      'Events are records of things that happened to objects in the API. They also result in webhooks being generated.',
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
  },
)

export type Event = Static<typeof EventSchema>

export const EventListSchema = Type.Object(
  {
    data: Type.Array(EventSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'event_list',
    description: 'A list of Event objects',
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
  },
)

export type EventList = Static<typeof EventListSchema>

export const EventSubscriptionSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'The time the event subscription was created.',
    }),
    id: Type.String({ description: 'The event subscription identifier.' }),
    selected_event_category: Type.Union([
      Type.Union(
        [
          Type.Literal('account.created'),
          Type.Literal('account.updated'),
          Type.Literal('account_number.created'),
          Type.Literal('account_number.updated'),
          Type.Literal('account_statement.created'),
          Type.Literal('account_transfer.created'),
          Type.Literal('account_transfer.updated'),
          Type.Literal('ach_prenotification.created'),
          Type.Literal('ach_prenotification.updated'),
          Type.Literal('ach_transfer.created'),
          Type.Literal('ach_transfer.updated'),
          Type.Literal('card.created'),
          Type.Literal('card.updated'),
          Type.Literal('card_dispute.created'),
          Type.Literal('card_dispute.updated'),
          Type.Literal('check_deposit.created'),
          Type.Literal('check_deposit.updated'),
          Type.Literal('check_transfer.created'),
          Type.Literal('check_transfer.updated'),
          Type.Literal('declined_transaction.created'),
          Type.Literal('digital_wallet_token.created'),
          Type.Literal('digital_wallet_token.updated'),
          Type.Literal('document.created'),
          Type.Literal('entity.created'),
          Type.Literal('entity.updated'),
          Type.Literal('external_account.created'),
          Type.Literal('file.created'),
          Type.Literal('group.updated'),
          Type.Literal('group.heartbeat'),
          Type.Literal('inbound_ach_transfer_return.created'),
          Type.Literal('inbound_ach_transfer_return.updated'),
          Type.Literal('inbound_wire_drawdown_request.created'),
          Type.Literal('oauth_connection.created'),
          Type.Literal('oauth_connection.deactivated'),
          Type.Literal('pending_transaction.created'),
          Type.Literal('pending_transaction.updated'),
          Type.Literal('real_time_decision.card_authorization_requested'),
          Type.Literal('real_time_decision.digital_wallet_token_requested'),
          Type.Literal('real_time_decision.digital_wallet_authentication_requested'),
          Type.Literal('real_time_payments_transfer.created'),
          Type.Literal('real_time_payments_transfer.updated'),
          Type.Literal('real_time_payments_request_for_payment.created'),
          Type.Literal('real_time_payments_request_for_payment.updated'),
          Type.Literal('transaction.created'),
          Type.Literal('wire_drawdown_request.created'),
          Type.Literal('wire_drawdown_request.updated'),
          Type.Literal('wire_transfer.created'),
          Type.Literal('wire_transfer.updated'),
        ],
        {
          description:
            'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
        },
      ),
      Type.Null(),
    ]),
    shared_secret: Type.String({ description: 'The key that will be used to sign webhooks.' }),
    status: Type.Union(
      [
        Type.Literal('active'),
        Type.Literal('disabled'),
        Type.Literal('deleted'),
        Type.Literal('requires_attention'),
      ],
      { description: "This indicates if we'll send notifications to this subscription." },
    ),
    type: Type.Literal('event_subscription', {
      description:
        "A constant representing the object's type. For this resource it will always be `event_subscription`.",
    }),
    url: Type.String({ description: "The webhook url where we'll send notifications." }),
  },
  {
    ref: 'event_subscription',
    description:
      'Webhooks are event notifications we send to you by HTTPS POST requests. Event Subscriptions are how you configure your application to listen for them. You can create an Event Subscription through your [developer dashboard](https://dashboard.increase.com/developers/webhooks) or the API. For more information, see our [webhooks guide](https://increase.com/documentation/webhooks).',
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
  },
)

export type EventSubscription = Static<typeof EventSubscriptionSchema>

export const EventSubscriptionListSchema = Type.Object(
  {
    data: Type.Array(EventSubscriptionSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'event_subscription_list',
    description: 'A list of Event Subscription objects',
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
  },
)

export type EventSubscriptionList = Static<typeof EventSubscriptionListSchema>

export const ExternalAccountSchema = Type.Object(
  {
    account_number: Type.String({ description: 'The destination account number.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the External Account was created.',
    }),
    description: Type.String({
      description: "The External Account's description for display purposes.",
    }),
    funding: Type.Union(
      [Type.Literal('checking'), Type.Literal('savings'), Type.Literal('other')],
      { description: 'The type of the account to which the transfer will be sent.' },
    ),
    id: Type.String({ description: "The External Account's identifier." }),
    routing_number: Type.String({
      description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
    }),
    status: Type.Union([Type.Literal('active'), Type.Literal('archived')], {
      description: "The External Account's status.",
    }),
    type: Type.Literal('external_account', {
      description:
        "A constant representing the object's type. For this resource it will always be `external_account`.",
    }),
    verification_status: Type.Union(
      [Type.Literal('unverified'), Type.Literal('pending'), Type.Literal('verified')],
      { description: 'If you have verified ownership of the External Account.' },
    ),
  },
  {
    ref: 'external_account',
    description:
      'External Accounts represent accounts at financial institutions other than Increase. You can use this API to store their details for reuse.',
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
  },
)

export type ExternalAccount = Static<typeof ExternalAccountSchema>

export const ExternalAccountListSchema = Type.Object(
  {
    data: Type.Array(ExternalAccountSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'external_account_list',
    description: 'A list of External Account objects',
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
  },
)

export type ExternalAccountList = Static<typeof ExternalAccountListSchema>

export const FileSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time', description: 'The time the File was created.' }),
    description: Type.Union([
      Type.String({ description: 'A description of the File.' }),
      Type.Null(),
    ]),
    direction: Type.Union([Type.Literal('to_increase'), Type.Literal('from_increase')], {
      description: 'Whether the File was generated by Increase or by you and sent to Increase.',
    }),
    download_url: Type.Union([
      Type.String({
        description:
          'A URL from where the File can be downloaded at this point in time. The location of this URL may change over time.',
      }),
      Type.Null(),
    ]),
    filename: Type.Union([
      Type.String({
        description: 'The filename that was provided upon upload or generated by Increase.',
      }),
      Type.Null(),
    ]),
    id: Type.String({ description: "The File's identifier." }),
    purpose: Type.Union(
      [
        Type.Literal('check_image_front'),
        Type.Literal('check_image_back'),
        Type.Literal('form_1099_int'),
        Type.Literal('form_ss_4'),
        Type.Literal('identity_document'),
        Type.Literal('increase_statement'),
        Type.Literal('other'),
        Type.Literal('trust_formation_document'),
        Type.Literal('digital_wallet_artwork'),
        Type.Literal('digital_wallet_app_icon'),
        Type.Literal('entity_supplemental_document'),
      ],
      {
        description:
          'What the File will be used for. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
      },
    ),
    type: Type.Literal('file', {
      description:
        "A constant representing the object's type. For this resource it will always be `file`.",
    }),
  },
  {
    ref: 'file',
    description:
      "Files are objects that represent a file hosted on Increase's servers. The file may have been uploaded by you (for example, when uploading a check image) or it may have been created by Increase (for example, an autogenerated statement PDF).",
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
  },
)

export type File = Static<typeof FileSchema>

export const FileListSchema = Type.Object(
  {
    data: Type.Array(FileSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'file_list',
    description: 'A list of File objects',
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
  },
)

export type FileList = Static<typeof FileListSchema>

export const GroupSchema = Type.Object(
  {
    ach_debit_status: Type.Union([Type.Literal('disabled'), Type.Literal('enabled')], {
      description: 'If the Group is allowed to create ACH debits.',
    }),
    activation_status: Type.Union([Type.Literal('unactivated'), Type.Literal('activated')], {
      description: 'If the Group is activated or not.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Group was created.',
    }),
    id: Type.String({ description: 'The Group identifier.' }),
    type: Type.Literal('group', {
      description:
        "A constant representing the object's type. For this resource it will always be `group`.",
    }),
  },
  {
    ref: 'group',
    description:
      'Groups represent organizations using Increase. You can retrieve information about your own organization via the API, or (more commonly) OAuth platforms can retrieve information about the organizations that have granted them access.',
    examples: [
      {
        ach_debit_status: 'disabled',
        activation_status: 'activated',
        created_at: '2020-01-31T23:59:59Z',
        id: 'group_1g4mhziu6kvrs3vz35um',
        type: 'group',
      },
    ],
  },
)

export type Group = Static<typeof GroupSchema>

export const InboundAchTransferReturnSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the Inbound ACH Transfer Return.' }),
    inbound_ach_transfer_transaction_id: Type.String({
      description: 'The ID for the Transaction that is being returned.',
    }),
    reason: Type.Union(
      [
        Type.Literal('authorization_revoked_by_customer'),
        Type.Literal('payment_stopped'),
        Type.Literal('customer_advised_unauthorized_improper_ineligible_or_incomplete'),
        Type.Literal('representative_payee_deceased_or_unable_to_continue_in_that_capacity'),
        Type.Literal('beneficiary_or_account_holder_deceased'),
        Type.Literal('credit_entry_refused_by_receiver'),
        Type.Literal('duplicate_entry'),
        Type.Literal('corporate_customer_advised_not_authorized'),
      ],
      {
        description:
          'The reason why this transfer will be returned. This is sent to the initiating bank.',
      },
    ),
    status: Type.Union([Type.Literal('pending_submitting'), Type.Literal('submitted')], {
      description: 'The lifecycle status of the transfer.',
    }),
    submission: Type.Union([
      Type.Object(
        {
          submitted_at: Type.String({
            format: 'date-time',
            description: 'When the ACH transfer return was sent to FedACH.',
          }),
          trace_number: Type.String({ description: 'The trace number for the submission.' }),
        },
        {
          description:
            'After the return is submitted to FedACH, this will contain supplemental details.',
          examples: [{ submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' }],
        },
      ),
      Type.Null(),
    ]),
    transaction_id: Type.Union([
      Type.String({ description: 'The ID for the transaction refunding the transfer.' }),
      Type.Null(),
    ]),
    type: Type.Literal('inbound_ach_transfer_return', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_return`.",
    }),
  },
  {
    ref: 'inbound_ach_transfer_return',
    description:
      "If unauthorized activity occurs via ACH, you can create an Inbound ACH Transfer Return and we'll reverse the transaction. You can create an Inbound ACH Transfer return the first two days after receiving an Inbound ACH Transfer.",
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
  },
)

export type InboundAchTransferReturn = Static<typeof InboundAchTransferReturnSchema>

export const InboundAchTransferReturnListSchema = Type.Object(
  {
    data: Type.Array(InboundAchTransferReturnSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'inbound_ach_transfer_return_list',
    description: 'A list of Inbound ACH Transfer Return objects',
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
  },
)

export type InboundAchTransferReturnList = Static<typeof InboundAchTransferReturnListSchema>

export const InboundAchTransferSimulationResultSchema = Type.Object(
  {
    declined_transaction: Type.Union([
      Type.Object(
        {
          account_id: Type.String({
            description: 'The identifier for the Account the Declined Transaction belongs to.',
          }),
          amount: Type.Integer({
            description:
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
          currency: Type.Union(
            [
              Type.Literal('CAD'),
              Type.Literal('CHF'),
              Type.Literal('EUR'),
              Type.Literal('GBP'),
              Type.Literal('JPY'),
              Type.Literal('USD'),
            ],
            {
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
            },
          ),
          description: Type.String({ description: 'This is the description the vendor provides.' }),
          id: Type.String({ description: 'The Declined Transaction identifier.' }),
          route_id: Type.Union([
            Type.String({
              description:
                'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
            }),
            Type.Null(),
          ]),
          route_type: Type.Union([
            Type.String({
              description: 'The type of the route this Declined Transaction came through.',
            }),
            Type.Null(),
          ]),
          source: Type.Object(
            {
              ach_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    originator_company_descriptive_date: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_company_discretionary_data: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_company_id: Type.String({ description: '' }),
                    originator_company_name: Type.String({ description: '' }),
                    reason: Type.Union(
                      [
                        Type.Literal('ach_route_canceled'),
                        Type.Literal('ach_route_disabled'),
                        Type.Literal('breaches_limit'),
                        Type.Literal('credit_entry_refused_by_receiver'),
                        Type.Literal('duplicate_return'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('transaction_not_allowed'),
                        Type.Literal('group_locked'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('no_ach_route'),
                        Type.Literal('originator_request'),
                      ],
                      { description: 'Why the ACH transfer was declined.' },
                    ),
                    receiver_id_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    receiver_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    trace_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      },
                    ),
                    digital_wallet_token_id: Type.Union([
                      Type.String({
                        description:
                          'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      }),
                      Type.Null(),
                    ]),
                    merchant_acceptor_id: Type.String({
                      description:
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                    }),
                    merchant_category_code: Type.Union([
                      Type.String({
                        description:
                          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([
                      Type.String({ description: 'The city the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    merchant_country: Type.Union([
                      Type.String({ description: 'The country the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    merchant_descriptor: Type.String({
                      description:
                        'The merchant descriptor of the merchant the card is transacting with.',
                    }),
                    merchant_state: Type.Union([
                      Type.String({ description: 'The state the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    network: Type.Literal('visa', {
                      description: 'The payment network used to process this card authorization',
                    }),
                    network_details: Type.Object(
                      {
                        visa: Type.Object(
                          {
                            electronic_commerce_indicator: Type.Union([
                              Type.Union(
                                [
                                  Type.Literal('mail_phone_order'),
                                  Type.Literal('recurring'),
                                  Type.Literal('installment'),
                                  Type.Literal('unknown_mail_phone_order'),
                                  Type.Literal('secure_electronic_commerce'),
                                  Type.Literal(
                                    'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  ),
                                  Type.Literal('non_authenticated_security_transaction'),
                                  Type.Literal('non_secure_transaction'),
                                ],
                                {
                                  description:
                                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                                },
                              ),
                              Type.Null(),
                            ]),
                            point_of_service_entry_mode: Type.Union([
                              Type.Union(
                                [
                                  Type.Literal('manual'),
                                  Type.Literal('magnetic_stripe_no_cvv'),
                                  Type.Literal('optical_code'),
                                  Type.Literal('integrated_circuit_card'),
                                  Type.Literal('contactless'),
                                  Type.Literal('credential_on_file'),
                                  Type.Literal('magnetic_stripe'),
                                  Type.Literal('contactless_magnetic_stripe'),
                                  Type.Literal('integrated_circuit_card_no_cvv'),
                                ],
                                {
                                  description:
                                    "The method used to enter the cardholder's primary account number and card expiration date",
                                },
                              ),
                              Type.Null(),
                            ]),
                          },
                          { description: 'Fields specific to the `visa` network' },
                        ),
                      },
                      { description: 'Fields specific to the `network`' },
                    ),
                    real_time_decision_id: Type.Union([
                      Type.String({
                        description:
                          'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      }),
                      Type.Null(),
                    ]),
                    reason: Type.Union(
                      [
                        Type.Literal('card_not_active'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('group_locked'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('cvv2_mismatch'),
                        Type.Literal('transaction_not_allowed'),
                        Type.Literal('breaches_limit'),
                        Type.Literal('webhook_declined'),
                        Type.Literal('webhook_timed_out'),
                        Type.Literal('declined_by_stand_in_processing'),
                      ],
                      { description: 'Why the transaction was declined.' },
                    ),
                  },
                  {
                    description:
                      'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_route_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      },
                    ),
                    merchant_acceptor_id: Type.String({ description: '' }),
                    merchant_category_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_country: Type.String({ description: '' }),
                    merchant_descriptor: Type.String({ description: '' }),
                    merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  },
                  {
                    description:
                      'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              category: Type.Union(
                [
                  Type.Literal('ach_decline'),
                  Type.Literal('card_decline'),
                  Type.Literal('check_decline'),
                  Type.Literal('inbound_real_time_payments_transfer_decline'),
                  Type.Literal('international_ach_decline'),
                  Type.Literal('card_route_decline'),
                  Type.Literal('other'),
                ],
                {
                  description:
                    'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                },
              ),
              check_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    auxiliary_on_us: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    reason: Type.Union(
                      [
                        Type.Literal('ach_route_canceled'),
                        Type.Literal('ach_route_disabled'),
                        Type.Literal('breaches_limit'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('group_locked'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('unable_to_locate_account'),
                        Type.Literal('unable_to_process'),
                        Type.Literal('refer_to_image'),
                        Type.Literal('stop_payment_requested'),
                        Type.Literal('returned'),
                      ],
                      { description: 'Why the check was declined.' },
                    ),
                  },
                  {
                    description:
                      'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                    examples: [
                      { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_real_time_payments_transfer_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    creditor_name: Type.String({
                      description:
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      },
                    ),
                    debtor_account_number: Type.String({
                      description: 'The account number of the account that sent the transfer.',
                    }),
                    debtor_name: Type.String({
                      description: 'The name provided by the sender of the transfer.',
                    }),
                    debtor_routing_number: Type.String({
                      description: 'The routing number of the account that sent the transfer.',
                    }),
                    reason: Type.Union(
                      [
                        Type.Literal('account_number_canceled'),
                        Type.Literal('account_number_disabled'),
                        Type.Literal('group_locked'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('real_time_payments_not_enabled'),
                      ],
                      { description: 'Why the transfer was declined.' },
                    ),
                    remittance_information: Type.Union([
                      Type.String({
                        description: 'Additional information included with the transfer.',
                      }),
                      Type.Null(),
                    ]),
                    transaction_identification: Type.String({
                      description:
                        'The Real Time Payments network identification of the declined transfer.',
                    }),
                  },
                  {
                    description:
                      'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              international_ach_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    destination_country_code: Type.String({ description: '' }),
                    destination_currency_code: Type.String({ description: '' }),
                    foreign_exchange_indicator: Type.String({ description: '' }),
                    foreign_exchange_reference: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    foreign_exchange_reference_indicator: Type.String({ description: '' }),
                    foreign_payment_amount: Type.Integer({ description: '' }),
                    foreign_trace_number: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    international_transaction_type_code: Type.String({ description: '' }),
                    originating_currency_code: Type.String({ description: '' }),
                    originating_depository_financial_institution_branch_country: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id_qualifier: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_name: Type.String({
                      description: '',
                    }),
                    originator_city: Type.String({ description: '' }),
                    originator_company_entry_description: Type.String({ description: '' }),
                    originator_country: Type.String({ description: '' }),
                    originator_identification: Type.String({ description: '' }),
                    originator_name: Type.String({ description: '' }),
                    originator_postal_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_state_or_province: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_street_address: Type.String({ description: '' }),
                    payment_related_information: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    payment_related_information2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_city: Type.String({ description: '' }),
                    receiver_country: Type.String({ description: '' }),
                    receiver_identification_number: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_postal_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_state_or_province: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_street_address: Type.String({ description: '' }),
                    receiving_company_or_individual_name: Type.String({ description: '' }),
                    receiving_depository_financial_institution_country: Type.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_id: Type.String({ description: '' }),
                    receiving_depository_financial_institution_id_qualifier: Type.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_name: Type.String({
                      description: '',
                    }),
                    trace_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
            },
            {
              description:
                "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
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
            },
          ),
          type: Type.Literal('declined_transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
          }),
        },
        {
          description:
            "If the ACH Transfer attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: inbound_ach_transfer`.",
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
        },
      ),
      Type.Null(),
    ]),
    transaction: Type.Union([
      Type.Object(
        {
          account_id: Type.String({
            description: 'The identifier for the Account the Transaction belongs to.',
          }),
          amount: Type.Integer({
            description:
              'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
          currency: Type.Union(
            [
              Type.Literal('CAD'),
              Type.Literal('CHF'),
              Type.Literal('EUR'),
              Type.Literal('GBP'),
              Type.Literal('JPY'),
              Type.Literal('USD'),
            ],
            {
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
            },
          ),
          description: Type.String({
            description:
              'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
          }),
          id: Type.String({ description: 'The Transaction identifier.' }),
          route_id: Type.Union([
            Type.String({
              description:
                'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
            }),
            Type.Null(),
          ]),
          route_type: Type.Union([
            Type.String({ description: 'The type of the route this Transaction came through.' }),
            Type.Null(),
          ]),
          source: Type.Object(
            {
              account_transfer_intention: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      },
                    ),
                    description: Type.String({
                      description: 'The description you chose to give the transfer.',
                    }),
                    destination_account_id: Type.String({
                      description:
                        'The identifier of the Account to where the Account Transfer was sent.',
                    }),
                    source_account_id: Type.String({
                      description:
                        'The identifier of the Account from where the Account Transfer was sent.',
                    }),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the Account Transfer that led to this Pending Transaction.',
                    }),
                  },
                  {
                    description:
                      'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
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
                  },
                ),
                Type.Null(),
              ]),
              ach_check_conversion: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    file_id: Type.String({
                      description:
                        'The identifier of the File containing an image of the returned check.',
                    }),
                  },
                  {
                    description:
                      'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                    examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
                  },
                ),
                Type.Null(),
              ]),
              ach_check_conversion_return: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    return_reason_code: Type.String({
                      description: 'Why the transfer was returned.',
                    }),
                  },
                  {
                    description:
                      'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                    examples: [{ amount: 100, return_reason_code: '' }],
                  },
                ),
                Type.Null(),
              ]),
              ach_transfer_intention: Type.Union([
                Type.Object(
                  {
                    account_number: Type.String({ description: '' }),
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    routing_number: Type.String({ description: '' }),
                    statement_descriptor: Type.String({ description: '' }),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the ACH Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    description:
                      'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
                    examples: [
                      {
                        account_number: '987654321',
                        amount: 100,
                        routing_number: '101050001',
                        statement_descriptor: 'Frederick S. Holmes',
                        transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              ach_transfer_rejection: Type.Union([
                Type.Object(
                  {
                    transfer_id: Type.String({
                      description:
                        'The identifier of the ACH Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    description:
                      'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                    examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
                  },
                ),
                Type.Null(),
              ]),
              ach_transfer_return: Type.Union([
                Type.Object(
                  {
                    created_at: Type.String({
                      format: 'date-time',
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                    }),
                    return_reason_code: Type.Union(
                      [
                        Type.Literal('insufficient_fund'),
                        Type.Literal('no_account'),
                        Type.Literal('account_closed'),
                        Type.Literal('invalid_account_number_structure'),
                        Type.Literal('account_frozen_entry_returned_per_ofac_instruction'),
                        Type.Literal('credit_entry_refused_by_receiver'),
                        Type.Literal(
                          'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
                        ),
                        Type.Literal('corporate_customer_advised_not_authorized'),
                        Type.Literal('payment_stopped'),
                        Type.Literal('non_transaction_account'),
                        Type.Literal('uncollected_funds'),
                        Type.Literal('routing_number_check_digit_error'),
                        Type.Literal(
                          'customer_advised_unauthorized_improper_ineligible_or_incomplete',
                        ),
                        Type.Literal('amount_field_error'),
                        Type.Literal('authorization_revoked_by_customer'),
                        Type.Literal('invalid_ach_routing_number'),
                        Type.Literal('file_record_edit_criteria'),
                        Type.Literal('enr_invalid_individual_name'),
                        Type.Literal('returned_per_odfi_request'),
                        Type.Literal('addenda_error'),
                        Type.Literal('limited_participation_dfi'),
                        Type.Literal('incorrectly_coded_outbound_international_payment'),
                        Type.Literal('other'),
                      ],
                      { description: 'Why the ACH Transfer was returned.' },
                    ),
                    transaction_id: Type.String({
                      description:
                        'The identifier of the Tranasaction associated with this return.',
                    }),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the ACH Transfer associated with this return.',
                    }),
                  },
                  {
                    description:
                      'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
                    examples: [
                      {
                        created_at: '2020-01-31T23:59:59Z',
                        return_reason_code: 'insufficient_fund',
                        transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                        transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              card_dispute_acceptance: Type.Union([
                Type.Object(
                  {
                    accepted_at: Type.String({
                      format: 'date-time',
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                    }),
                    card_dispute_id: Type.String({
                      description: 'The identifier of the Card Dispute that was accepted.',
                    }),
                    transaction_id: Type.Union([
                      Type.String({
                        description:
                          'The identifier of the Transaction that was created to return the disputed funds to your account.',
                      }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                    examples: [
                      {
                        accepted_at: '2020-01-31T23:59:59Z',
                        card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                        transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              card_refund: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    card_settlement_transaction_id: Type.Union([
                      Type.String({
                        description: 'The identifier for the Transaction this refunds, if any.',
                      }),
                      Type.Null(),
                    ]),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    type: Type.Literal('card_refund', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `card_refund`.",
                    }),
                  },
                  {
                    description:
                      'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
                    examples: [
                      {
                        amount: 100,
                        card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                        currency: 'USD',
                        type: 'card_refund',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              card_route_refund: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                      },
                    ),
                    merchant_acceptor_id: Type.String({ description: '' }),
                    merchant_category_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_country: Type.String({ description: '' }),
                    merchant_descriptor: Type.String({ description: '' }),
                    merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  },
                  {
                    description:
                      'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_route_settlement: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                      },
                    ),
                    merchant_acceptor_id: Type.String({ description: '' }),
                    merchant_category_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_country: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_descriptor: Type.String({ description: '' }),
                    merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  },
                  {
                    description:
                      'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_settlement: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                      },
                    ),
                    merchant_category_code: Type.String({ description: '' }),
                    merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_country: Type.String({ description: '' }),
                    merchant_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    pending_transaction_id: Type.Union([
                      Type.String({
                        description:
                          'The identifier of the Pending Transaction associated with this Transaction.',
                      }),
                      Type.Null(),
                    ]),
                    presentment_amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's presentment currency.",
                    }),
                    presentment_currency: Type.String({
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                    }),
                    type: Type.Literal('card_settlement', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                    }),
                  },
                  {
                    description:
                      'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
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
                  },
                ),
                Type.Null(),
              ]),
              category: Type.Union(
                [
                  Type.Literal('account_transfer_intention'),
                  Type.Literal('ach_check_conversion_return'),
                  Type.Literal('ach_check_conversion'),
                  Type.Literal('ach_transfer_intention'),
                  Type.Literal('ach_transfer_rejection'),
                  Type.Literal('ach_transfer_return'),
                  Type.Literal('card_dispute_acceptance'),
                  Type.Literal('card_refund'),
                  Type.Literal('card_settlement'),
                  Type.Literal('check_deposit_acceptance'),
                  Type.Literal('check_deposit_return'),
                  Type.Literal('check_transfer_intention'),
                  Type.Literal('check_transfer_return'),
                  Type.Literal('check_transfer_rejection'),
                  Type.Literal('check_transfer_stop_payment_request'),
                  Type.Literal('dispute_resolution'),
                  Type.Literal('empyreal_cash_deposit'),
                  Type.Literal('inbound_ach_transfer'),
                  Type.Literal('inbound_ach_transfer_return_intention'),
                  Type.Literal('inbound_check'),
                  Type.Literal('inbound_international_ach_transfer'),
                  Type.Literal('inbound_real_time_payments_transfer_confirmation'),
                  Type.Literal('inbound_wire_drawdown_payment_reversal'),
                  Type.Literal('inbound_wire_drawdown_payment'),
                  Type.Literal('inbound_wire_reversal'),
                  Type.Literal('inbound_wire_transfer'),
                  Type.Literal('interest_payment'),
                  Type.Literal('internal_general_ledger_transaction'),
                  Type.Literal('internal_source'),
                  Type.Literal('card_route_refund'),
                  Type.Literal('card_route_settlement'),
                  Type.Literal('real_time_payments_transfer_acknowledgement'),
                  Type.Literal('sample_funds'),
                  Type.Literal('wire_drawdown_payment_intention'),
                  Type.Literal('wire_drawdown_payment_rejection'),
                  Type.Literal('wire_transfer_intention'),
                  Type.Literal('wire_transfer_rejection'),
                  Type.Literal('other'),
                ],
                {
                  description:
                    'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                },
              ),
              check_deposit_acceptance: Type.Union([
                Type.Object(
                  {
                    account_number: Type.String({
                      description: 'The account number printed on the check.',
                    }),
                    amount: Type.Integer({
                      description:
                        "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    auxiliary_on_us: Type.Union([
                      Type.String({
                        description:
                          'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                      }),
                      Type.Null(),
                    ]),
                    check_deposit_id: Type.String({
                      description: 'The ID of the Check Deposit that was accepted.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    routing_number: Type.String({
                      description: 'The routing number printed on the check.',
                    }),
                    serial_number: Type.Union([
                      Type.String({
                        description:
                          'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                      }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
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
                  },
                ),
                Type.Null(),
              ]),
              check_deposit_return: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    check_deposit_id: Type.String({
                      description: 'The identifier of the Check Deposit that was returned.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    return_reason: Type.Union(
                      [
                        Type.Literal('ach_conversion_not_supported'),
                        Type.Literal('closed_account'),
                        Type.Literal('duplicate_submission'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('no_account'),
                        Type.Literal('not_authorized'),
                        Type.Literal('stale_dated'),
                        Type.Literal('stop_payment'),
                        Type.Literal('unknown_reason'),
                        Type.Literal('unmatched_details'),
                        Type.Literal('unreadable_image'),
                      ],
                      { description: '' },
                    ),
                    returned_at: Type.String({
                      format: 'date-time',
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                    }),
                    transaction_id: Type.String({
                      description:
                        'The identifier of the transaction that reversed the original check deposit transaction.',
                    }),
                  },
                  {
                    description:
                      'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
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
                  },
                ),
                Type.Null(),
              ]),
              check_transfer_intention: Type.Union([
                Type.Object(
                  {
                    address_city: Type.String({
                      description: "The city of the check's destination.",
                    }),
                    address_line1: Type.String({
                      description: "The street address of the check's destination.",
                    }),
                    address_line2: Type.Union([
                      Type.String({
                        description: "The second line of the address of the check's destination.",
                      }),
                      Type.Null(),
                    ]),
                    address_state: Type.String({
                      description: "The state of the check's destination.",
                    }),
                    address_zip: Type.String({
                      description: "The postal code of the check's destination.",
                    }),
                    amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                      },
                    ),
                    recipient_name: Type.String({
                      description: 'The name that will be printed on the check.',
                    }),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the Check Transfer with which this is associated.',
                    }),
                  },
                  {
                    description:
                      'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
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
                  },
                ),
                Type.Null(),
              ]),
              check_transfer_rejection: Type.Union([
                Type.Object(
                  {
                    transfer_id: Type.String({
                      description:
                        'The identifier of the Check Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    description:
                      'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                    examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
                  },
                ),
                Type.Null(),
              ]),
              check_transfer_return: Type.Union([
                Type.Object(
                  {
                    file_id: Type.Union([
                      Type.String({
                        description:
                          'If available, a document with additional information about the return.',
                      }),
                      Type.Null(),
                    ]),
                    transfer_id: Type.String({
                      description: 'The identifier of the returned Check Transfer.',
                    }),
                  },
                  {
                    description:
                      'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                    examples: [
                      { file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              check_transfer_stop_payment_request: Type.Union([
                Type.Object(
                  {
                    requested_at: Type.String({
                      format: 'date-time',
                      description: 'The time the stop-payment was requested.',
                    }),
                    transaction_id: Type.String({
                      description: 'The transaction ID of the corresponding credit transaction.',
                    }),
                    transfer_id: Type.String({
                      description: 'The ID of the check transfer that was stopped.',
                    }),
                    type: Type.Literal('check_transfer_stop_payment_request', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                    }),
                  },
                  {
                    description:
                      'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
                    examples: [
                      {
                        requested_at: '2020-01-31T23:59:59Z',
                        transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                        transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                        type: 'check_transfer_stop_payment_request',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              dispute_resolution: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    disputed_transaction_id: Type.String({
                      description: 'The identifier of the Transaction that was disputed.',
                    }),
                  },
                  {
                    description:
                      'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                    examples: [
                      {
                        amount: 100,
                        currency: 'USD',
                        disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              empyreal_cash_deposit: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    bag_id: Type.String({ description: '' }),
                    deposit_date: Type.String({ format: 'date-time', description: '' }),
                  },
                  {
                    description:
                      'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                    examples: [
                      { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_ach_transfer: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    originator_company_descriptive_date: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_company_discretionary_data: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_company_entry_description: Type.String({ description: '' }),
                    originator_company_id: Type.String({ description: '' }),
                    originator_company_name: Type.String({ description: '' }),
                    receiver_id_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    receiver_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    trace_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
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
                  },
                ),
                Type.Null(),
              ]),
              inbound_check: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    check_front_image_file_id: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    check_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    check_rear_image_file_id: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                  },
                  {
                    description:
                      'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
                    examples: [
                      {
                        amount: 100,
                        check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                        check_number: '       00000123',
                        check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                        currency: 'USD',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_international_ach_transfer: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    destination_country_code: Type.String({ description: '' }),
                    destination_currency_code: Type.String({ description: '' }),
                    foreign_exchange_indicator: Type.String({ description: '' }),
                    foreign_exchange_reference: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    foreign_exchange_reference_indicator: Type.String({ description: '' }),
                    foreign_payment_amount: Type.Integer({ description: '' }),
                    foreign_trace_number: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    international_transaction_type_code: Type.String({ description: '' }),
                    originating_currency_code: Type.String({ description: '' }),
                    originating_depository_financial_institution_branch_country: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id_qualifier: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_name: Type.String({
                      description: '',
                    }),
                    originator_city: Type.String({ description: '' }),
                    originator_company_entry_description: Type.String({ description: '' }),
                    originator_country: Type.String({ description: '' }),
                    originator_identification: Type.String({ description: '' }),
                    originator_name: Type.String({ description: '' }),
                    originator_postal_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_state_or_province: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_street_address: Type.String({ description: '' }),
                    payment_related_information: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    payment_related_information2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_city: Type.String({ description: '' }),
                    receiver_country: Type.String({ description: '' }),
                    receiver_identification_number: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_postal_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_state_or_province: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_street_address: Type.String({ description: '' }),
                    receiving_company_or_individual_name: Type.String({ description: '' }),
                    receiving_depository_financial_institution_country: Type.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_id: Type.String({ description: '' }),
                    receiving_depository_financial_institution_id_qualifier: Type.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_name: Type.String({
                      description: '',
                    }),
                    trace_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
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
                  },
                ),
                Type.Null(),
              ]),
              inbound_real_time_payments_transfer_confirmation: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                    }),
                    creditor_name: Type.String({
                      description:
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      },
                    ),
                    debtor_account_number: Type.String({
                      description: 'The account number of the account that sent the transfer.',
                    }),
                    debtor_name: Type.String({
                      description: 'The name provided by the sender of the transfer.',
                    }),
                    debtor_routing_number: Type.String({
                      description: 'The routing number of the account that sent the transfer.',
                    }),
                    remittance_information: Type.Union([
                      Type.String({
                        description: 'Additional information included with the transfer.',
                      }),
                      Type.Null(),
                    ]),
                    transaction_identification: Type.String({
                      description: 'The Real Time Payments network identification of the transfer',
                    }),
                  },
                  {
                    description:
                      'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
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
                  },
                ),
                Type.Null(),
              ]),
              inbound_wire_drawdown_payment: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    beneficiary_address_line1: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_address_line2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_address_line3: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    beneficiary_reference: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    description: Type.String({ description: '' }),
                    input_message_accountability_data: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line1: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line3: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    originator_to_beneficiary_information: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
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
                  },
                ),
                Type.Null(),
              ]),
              inbound_wire_drawdown_payment_reversal: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({ description: 'The amount that was reversed.' }),
                    description: Type.String({
                      description: 'The description on the reversal message from Fedwire.',
                    }),
                    input_cycle_date: Type.String({
                      format: 'date',
                      description: 'The Fedwire cycle date for the wire reversal.',
                    }),
                    input_message_accountability_data: Type.String({
                      description: 'The Fedwire transaction identifier.',
                    }),
                    input_sequence_number: Type.String({
                      description: 'The Fedwire sequence number.',
                    }),
                    input_source: Type.String({
                      description: 'The Fedwire input source identifier.',
                    }),
                    previous_message_input_cycle_date: Type.String({
                      format: 'date',
                      description:
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                    }),
                    previous_message_input_message_accountability_data: Type.String({
                      description:
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                    }),
                    previous_message_input_sequence_number: Type.String({
                      description:
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                    }),
                    previous_message_input_source: Type.String({
                      description:
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                    }),
                  },
                  {
                    description:
                      'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
                    examples: [
                      {
                        amount: 12345,
                        description: 'Inbound wire reversal 2022021100335128',
                        input_cycle_date: '2022-02-11',
                        input_message_accountability_data: '20220211B6B7HU2R011023',
                        input_sequence_number: '11023',
                        input_source: 'B6B7HU2R',
                        previous_message_input_cycle_date: '2022-02-10',
                        previous_message_input_message_accountability_data:
                          '20220210MMQFMP0P000007',
                        previous_message_input_sequence_number: '3',
                        previous_message_input_source: 'MMQFMP0P',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_wire_reversal: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({ description: 'The amount that was reversed.' }),
                    description: Type.String({
                      description: 'The description on the reversal message from Fedwire.',
                    }),
                    financial_institution_to_financial_institution_information: Type.Union([
                      Type.String({
                        description:
                          'Additional financial institution information included in the wire reversal.',
                      }),
                      Type.Null(),
                    ]),
                    input_cycle_date: Type.String({
                      format: 'date',
                      description: 'The Fedwire cycle date for the wire reversal.',
                    }),
                    input_message_accountability_data: Type.String({
                      description: 'The Fedwire transaction identifier.',
                    }),
                    input_sequence_number: Type.String({
                      description: 'The Fedwire sequence number.',
                    }),
                    input_source: Type.String({
                      description: 'The Fedwire input source identifier.',
                    }),
                    previous_message_input_cycle_date: Type.String({
                      format: 'date',
                      description:
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                    }),
                    previous_message_input_message_accountability_data: Type.String({
                      description:
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                    }),
                    previous_message_input_sequence_number: Type.String({
                      description:
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                    }),
                    previous_message_input_source: Type.String({
                      description:
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                    }),
                    receiver_financial_institution_information: Type.Union([
                      Type.String({
                        description:
                          'Information included in the wire reversal for the receiving financial institution.',
                      }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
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
                        previous_message_input_message_accountability_data:
                          '20220210MMQFMP0P000007',
                        previous_message_input_sequence_number: '3',
                        previous_message_input_source: 'MMQFMP0P',
                        receiver_financial_institution_information: null,
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_wire_transfer: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    beneficiary_address_line1: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_address_line2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_address_line3: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    beneficiary_reference: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    description: Type.String({ description: '' }),
                    input_message_accountability_data: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line1: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line3: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    originator_to_beneficiary_information: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_to_beneficiary_information_line1: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_to_beneficiary_information_line2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_to_beneficiary_information_line3: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_to_beneficiary_information_line4: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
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
                  },
                ),
                Type.Null(),
              ]),
              interest_payment: Type.Union([
                Type.Object(
                  {
                    accrued_on_account_id: Type.Union([
                      Type.String({
                        description: 'The account on which the interest was accrued.',
                      }),
                      Type.Null(),
                    ]),
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      },
                    ),
                    period_end: Type.String({
                      format: 'date-time',
                      description:
                        'The end of the period for which this transaction paid interest.',
                    }),
                    period_start: Type.String({
                      format: 'date-time',
                      description:
                        'The start of the period for which this transaction paid interest.',
                    }),
                  },
                  {
                    description:
                      'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
                    examples: [
                      {
                        accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                        amount: 100,
                        currency: 'USD',
                        period_end: '2023-03-31T23:59:59Z',
                        period_start: '2023-03-01T00:00:00Z',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              internal_source: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      },
                    ),
                    reason: Type.Union(
                      [
                        Type.Literal('bank_migration'),
                        Type.Literal('cashback'),
                        Type.Literal('empyreal_adjustment'),
                        Type.Literal('error'),
                        Type.Literal('error_correction'),
                        Type.Literal('fees'),
                        Type.Literal('interest'),
                        Type.Literal('sample_funds'),
                        Type.Literal('sample_funds_return'),
                      ],
                      { description: '' },
                    ),
                  },
                  {
                    description:
                      'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                    examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
                  },
                ),
                Type.Null(),
              ]),
              sample_funds: Type.Union([
                Type.Object(
                  { originator: Type.String({ description: 'Where the sample funds came from.' }) },
                  {
                    description:
                      'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                    examples: [{ originator: 'dashboard' }],
                  },
                ),
                Type.Null(),
              ]),
              wire_drawdown_payment_intention: Type.Union([
                Type.Object(
                  {
                    account_number: Type.String({ description: '' }),
                    amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
                    message_to_recipient: Type.String({ description: '' }),
                    routing_number: Type.String({ description: '' }),
                    transfer_id: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
                    examples: [
                      {
                        account_number: '987654321',
                        amount: 100,
                        message_to_recipient: 'HELLO',
                        routing_number: '101050001',
                        transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              wire_drawdown_payment_rejection: Type.Union([
                Type.Object(
                  { transfer_id: Type.String({ description: '' }) },
                  {
                    description:
                      'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                    examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
                  },
                ),
                Type.Null(),
              ]),
              wire_transfer_intention: Type.Union([
                Type.Object(
                  {
                    account_number: Type.String({ description: 'The destination account number.' }),
                    amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
                    message_to_recipient: Type.String({
                      description: "The message that will show on the recipient's bank statement.",
                    }),
                    routing_number: Type.String({
                      description:
                        "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                    }),
                    transfer_id: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
                    examples: [
                      {
                        account_number: '987654321',
                        amount: 100,
                        message_to_recipient: 'HELLO',
                        routing_number: '101050001',
                        transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              wire_transfer_rejection: Type.Union([
                Type.Object(
                  { transfer_id: Type.String({ description: '' }) },
                  {
                    description:
                      'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                    examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
                  },
                ),
                Type.Null(),
              ]),
            },
            {
              description:
                'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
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
            },
          ),
          type: Type.Literal('transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `transaction`.",
          }),
        },
        {
          description:
            "If the ACH Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_ach_transfer`.",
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
        },
      ),
      Type.Null(),
    ]),
    type: Type.Literal('inbound_ach_transfer_simulation_result', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_simulation_result`.",
    }),
  },
  {
    ref: 'inbound_ach_transfer_simulation_result',
    description: 'The results of an inbound ACH Transfer simulation.',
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
  },
)

export type InboundAchTransferSimulationResult = Static<
  typeof InboundAchTransferSimulationResultSchema
>

export const InboundCardAuthorizationSimulationResultSchema = Type.Object(
  {
    declined_transaction: Type.Union([
      Type.Object(
        {
          account_id: Type.String({
            description: 'The identifier for the Account the Declined Transaction belongs to.',
          }),
          amount: Type.Integer({
            description:
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
          currency: Type.Union(
            [
              Type.Literal('CAD'),
              Type.Literal('CHF'),
              Type.Literal('EUR'),
              Type.Literal('GBP'),
              Type.Literal('JPY'),
              Type.Literal('USD'),
            ],
            {
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
            },
          ),
          description: Type.String({ description: 'This is the description the vendor provides.' }),
          id: Type.String({ description: 'The Declined Transaction identifier.' }),
          route_id: Type.Union([
            Type.String({
              description:
                'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
            }),
            Type.Null(),
          ]),
          route_type: Type.Union([
            Type.String({
              description: 'The type of the route this Declined Transaction came through.',
            }),
            Type.Null(),
          ]),
          source: Type.Object(
            {
              ach_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    originator_company_descriptive_date: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_company_discretionary_data: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_company_id: Type.String({ description: '' }),
                    originator_company_name: Type.String({ description: '' }),
                    reason: Type.Union(
                      [
                        Type.Literal('ach_route_canceled'),
                        Type.Literal('ach_route_disabled'),
                        Type.Literal('breaches_limit'),
                        Type.Literal('credit_entry_refused_by_receiver'),
                        Type.Literal('duplicate_return'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('transaction_not_allowed'),
                        Type.Literal('group_locked'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('no_ach_route'),
                        Type.Literal('originator_request'),
                      ],
                      { description: 'Why the ACH transfer was declined.' },
                    ),
                    receiver_id_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    receiver_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    trace_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      },
                    ),
                    digital_wallet_token_id: Type.Union([
                      Type.String({
                        description:
                          'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      }),
                      Type.Null(),
                    ]),
                    merchant_acceptor_id: Type.String({
                      description:
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                    }),
                    merchant_category_code: Type.Union([
                      Type.String({
                        description:
                          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([
                      Type.String({ description: 'The city the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    merchant_country: Type.Union([
                      Type.String({ description: 'The country the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    merchant_descriptor: Type.String({
                      description:
                        'The merchant descriptor of the merchant the card is transacting with.',
                    }),
                    merchant_state: Type.Union([
                      Type.String({ description: 'The state the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    network: Type.Literal('visa', {
                      description: 'The payment network used to process this card authorization',
                    }),
                    network_details: Type.Object(
                      {
                        visa: Type.Object(
                          {
                            electronic_commerce_indicator: Type.Union([
                              Type.Union(
                                [
                                  Type.Literal('mail_phone_order'),
                                  Type.Literal('recurring'),
                                  Type.Literal('installment'),
                                  Type.Literal('unknown_mail_phone_order'),
                                  Type.Literal('secure_electronic_commerce'),
                                  Type.Literal(
                                    'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  ),
                                  Type.Literal('non_authenticated_security_transaction'),
                                  Type.Literal('non_secure_transaction'),
                                ],
                                {
                                  description:
                                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                                },
                              ),
                              Type.Null(),
                            ]),
                            point_of_service_entry_mode: Type.Union([
                              Type.Union(
                                [
                                  Type.Literal('manual'),
                                  Type.Literal('magnetic_stripe_no_cvv'),
                                  Type.Literal('optical_code'),
                                  Type.Literal('integrated_circuit_card'),
                                  Type.Literal('contactless'),
                                  Type.Literal('credential_on_file'),
                                  Type.Literal('magnetic_stripe'),
                                  Type.Literal('contactless_magnetic_stripe'),
                                  Type.Literal('integrated_circuit_card_no_cvv'),
                                ],
                                {
                                  description:
                                    "The method used to enter the cardholder's primary account number and card expiration date",
                                },
                              ),
                              Type.Null(),
                            ]),
                          },
                          { description: 'Fields specific to the `visa` network' },
                        ),
                      },
                      { description: 'Fields specific to the `network`' },
                    ),
                    real_time_decision_id: Type.Union([
                      Type.String({
                        description:
                          'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      }),
                      Type.Null(),
                    ]),
                    reason: Type.Union(
                      [
                        Type.Literal('card_not_active'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('group_locked'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('cvv2_mismatch'),
                        Type.Literal('transaction_not_allowed'),
                        Type.Literal('breaches_limit'),
                        Type.Literal('webhook_declined'),
                        Type.Literal('webhook_timed_out'),
                        Type.Literal('declined_by_stand_in_processing'),
                      ],
                      { description: 'Why the transaction was declined.' },
                    ),
                  },
                  {
                    description:
                      'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_route_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      },
                    ),
                    merchant_acceptor_id: Type.String({ description: '' }),
                    merchant_category_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_country: Type.String({ description: '' }),
                    merchant_descriptor: Type.String({ description: '' }),
                    merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  },
                  {
                    description:
                      'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              category: Type.Union(
                [
                  Type.Literal('ach_decline'),
                  Type.Literal('card_decline'),
                  Type.Literal('check_decline'),
                  Type.Literal('inbound_real_time_payments_transfer_decline'),
                  Type.Literal('international_ach_decline'),
                  Type.Literal('card_route_decline'),
                  Type.Literal('other'),
                ],
                {
                  description:
                    'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                },
              ),
              check_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    auxiliary_on_us: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    reason: Type.Union(
                      [
                        Type.Literal('ach_route_canceled'),
                        Type.Literal('ach_route_disabled'),
                        Type.Literal('breaches_limit'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('group_locked'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('unable_to_locate_account'),
                        Type.Literal('unable_to_process'),
                        Type.Literal('refer_to_image'),
                        Type.Literal('stop_payment_requested'),
                        Type.Literal('returned'),
                      ],
                      { description: 'Why the check was declined.' },
                    ),
                  },
                  {
                    description:
                      'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                    examples: [
                      { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_real_time_payments_transfer_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    creditor_name: Type.String({
                      description:
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      },
                    ),
                    debtor_account_number: Type.String({
                      description: 'The account number of the account that sent the transfer.',
                    }),
                    debtor_name: Type.String({
                      description: 'The name provided by the sender of the transfer.',
                    }),
                    debtor_routing_number: Type.String({
                      description: 'The routing number of the account that sent the transfer.',
                    }),
                    reason: Type.Union(
                      [
                        Type.Literal('account_number_canceled'),
                        Type.Literal('account_number_disabled'),
                        Type.Literal('group_locked'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('real_time_payments_not_enabled'),
                      ],
                      { description: 'Why the transfer was declined.' },
                    ),
                    remittance_information: Type.Union([
                      Type.String({
                        description: 'Additional information included with the transfer.',
                      }),
                      Type.Null(),
                    ]),
                    transaction_identification: Type.String({
                      description:
                        'The Real Time Payments network identification of the declined transfer.',
                    }),
                  },
                  {
                    description:
                      'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              international_ach_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    destination_country_code: Type.String({ description: '' }),
                    destination_currency_code: Type.String({ description: '' }),
                    foreign_exchange_indicator: Type.String({ description: '' }),
                    foreign_exchange_reference: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    foreign_exchange_reference_indicator: Type.String({ description: '' }),
                    foreign_payment_amount: Type.Integer({ description: '' }),
                    foreign_trace_number: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    international_transaction_type_code: Type.String({ description: '' }),
                    originating_currency_code: Type.String({ description: '' }),
                    originating_depository_financial_institution_branch_country: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id_qualifier: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_name: Type.String({
                      description: '',
                    }),
                    originator_city: Type.String({ description: '' }),
                    originator_company_entry_description: Type.String({ description: '' }),
                    originator_country: Type.String({ description: '' }),
                    originator_identification: Type.String({ description: '' }),
                    originator_name: Type.String({ description: '' }),
                    originator_postal_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_state_or_province: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_street_address: Type.String({ description: '' }),
                    payment_related_information: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    payment_related_information2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_city: Type.String({ description: '' }),
                    receiver_country: Type.String({ description: '' }),
                    receiver_identification_number: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_postal_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_state_or_province: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_street_address: Type.String({ description: '' }),
                    receiving_company_or_individual_name: Type.String({ description: '' }),
                    receiving_depository_financial_institution_country: Type.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_id: Type.String({ description: '' }),
                    receiving_depository_financial_institution_id_qualifier: Type.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_name: Type.String({
                      description: '',
                    }),
                    trace_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
            },
            {
              description:
                "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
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
            },
          ),
          type: Type.Literal('declined_transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
          }),
        },
        {
          description:
            "If the authorization attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: card_decline`.",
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
        },
      ),
      Type.Null(),
    ]),
    pending_transaction: Type.Union([
      Type.Object(
        {
          account_id: Type.String({
            description: 'The identifier for the account this Pending Transaction belongs to.',
          }),
          amount: Type.Integer({
            description:
              'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
          }),
          currency: Type.Union(
            [
              Type.Literal('CAD'),
              Type.Literal('CHF'),
              Type.Literal('EUR'),
              Type.Literal('GBP'),
              Type.Literal('JPY'),
              Type.Literal('USD'),
            ],
            {
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
            },
          ),
          description: Type.String({
            description:
              'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
          }),
          id: Type.String({ description: 'The Pending Transaction identifier.' }),
          route_id: Type.Union([
            Type.String({
              description:
                'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
            }),
            Type.Null(),
          ]),
          route_type: Type.Union([
            Type.String({
              description: 'The type of the route this Pending Transaction came through.',
            }),
            Type.Null(),
          ]),
          source: Type.Object(
            {
              account_transfer_instruction: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      },
                    ),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the Account Transfer that led to this Pending Transaction.',
                    }),
                  },
                  {
                    description:
                      'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
                    examples: [
                      {
                        amount: 100,
                        currency: 'USD',
                        transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              ach_transfer_instruction: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the ACH Transfer that led to this Pending Transaction.',
                    }),
                  },
                  {
                    description:
                      'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
                    examples: [{ amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' }],
                  },
                ),
                Type.Null(),
              ]),
              card_authorization: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    digital_wallet_token_id: Type.Union([
                      Type.String({
                        description:
                          'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      }),
                      Type.Null(),
                    ]),
                    merchant_acceptor_id: Type.String({
                      description:
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                    }),
                    merchant_category_code: Type.Union([
                      Type.String({
                        description:
                          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([
                      Type.String({ description: 'The city the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    merchant_country: Type.Union([
                      Type.String({ description: 'The country the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    merchant_descriptor: Type.String({
                      description:
                        'The merchant descriptor of the merchant the card is transacting with.',
                    }),
                    network: Type.Literal('visa', {
                      description: 'The payment network used to process this card authorization',
                    }),
                    network_details: Type.Object(
                      {
                        visa: Type.Object(
                          {
                            electronic_commerce_indicator: Type.Union([
                              Type.Union(
                                [
                                  Type.Literal('mail_phone_order'),
                                  Type.Literal('recurring'),
                                  Type.Literal('installment'),
                                  Type.Literal('unknown_mail_phone_order'),
                                  Type.Literal('secure_electronic_commerce'),
                                  Type.Literal(
                                    'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  ),
                                  Type.Literal('non_authenticated_security_transaction'),
                                  Type.Literal('non_secure_transaction'),
                                ],
                                {
                                  description:
                                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                                },
                              ),
                              Type.Null(),
                            ]),
                            point_of_service_entry_mode: Type.Union([
                              Type.Union(
                                [
                                  Type.Literal('manual'),
                                  Type.Literal('magnetic_stripe_no_cvv'),
                                  Type.Literal('optical_code'),
                                  Type.Literal('integrated_circuit_card'),
                                  Type.Literal('contactless'),
                                  Type.Literal('credential_on_file'),
                                  Type.Literal('magnetic_stripe'),
                                  Type.Literal('contactless_magnetic_stripe'),
                                  Type.Literal('integrated_circuit_card_no_cvv'),
                                ],
                                {
                                  description:
                                    "The method used to enter the cardholder's primary account number and card expiration date",
                                },
                              ),
                              Type.Null(),
                            ]),
                          },
                          { description: 'Fields specific to the `visa` network' },
                        ),
                      },
                      { description: 'Fields specific to the `network`' },
                    ),
                    real_time_decision_id: Type.Union([
                      Type.String({
                        description:
                          'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_authorization`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_route_authorization: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    merchant_acceptor_id: Type.String({ description: '' }),
                    merchant_category_code: Type.String({ description: '' }),
                    merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_country: Type.String({ description: '' }),
                    merchant_descriptor: Type.String({ description: '' }),
                    merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  },
                  {
                    description:
                      'A Deprecated Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_route_authorization`.',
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
                  },
                ),
                Type.Null(),
              ]),
              category: Type.Union(
                [
                  Type.Literal('account_transfer_instruction'),
                  Type.Literal('ach_transfer_instruction'),
                  Type.Literal('card_authorization'),
                  Type.Literal('check_deposit_instruction'),
                  Type.Literal('check_transfer_instruction'),
                  Type.Literal('inbound_funds_hold'),
                  Type.Literal('card_route_authorization'),
                  Type.Literal('real_time_payments_transfer_instruction'),
                  Type.Literal('wire_drawdown_payment_instruction'),
                  Type.Literal('wire_transfer_instruction'),
                  Type.Literal('other'),
                ],
                {
                  description:
                    'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                },
              ),
              check_deposit_instruction: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    back_image_file_id: Type.Union([
                      Type.String({
                        description:
                          'The identifier of the File containing the image of the back of the check that was deposited.',
                      }),
                      Type.Null(),
                    ]),
                    check_deposit_id: Type.Union([
                      Type.String({ description: 'The identifier of the Check Deposit.' }),
                      Type.Null(),
                    ]),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    front_image_file_id: Type.String({
                      description:
                        'The identifier of the File containing the image of the front of the check that was deposited.',
                    }),
                  },
                  {
                    description:
                      'A Check Deposit Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_instruction`.',
                    examples: [
                      {
                        amount: 100,
                        back_image_file_id: 'file_26khfk98mzfz90a11oqx',
                        check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                        currency: 'USD',
                        front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              check_transfer_instruction: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                      },
                    ),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the Check Transfer that led to this Pending Transaction.',
                    }),
                  },
                  {
                    description:
                      'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
                    examples: [
                      {
                        amount: 100,
                        currency: 'USD',
                        transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_funds_hold: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
                    }),
                    automatically_releases_at: Type.String({
                      format: 'date-time',
                      description:
                        'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
                      },
                    ),
                    held_transaction_id: Type.Union([
                      Type.String({
                        description: 'The ID of the Transaction for which funds were held.',
                      }),
                      Type.Null(),
                    ]),
                    released_at: Type.Union([
                      Type.String({
                        format: 'date-time',
                        description: 'When the hold was released (if it has been released).',
                      }),
                      Type.Null(),
                    ]),
                    status: Type.Union([Type.Literal('held'), Type.Literal('complete')], {
                      description: 'The status of the hold.',
                    }),
                  },
                  {
                    description:
                      'A Inbound Funds Hold object. This field will be present in the JSON response if and only if `category` is equal to `inbound_funds_hold`.',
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
                  },
                ),
                Type.Null(),
              ]),
              wire_drawdown_payment_instruction: Type.Union([
                Type.Object(
                  {
                    account_number: Type.String({ description: '' }),
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    message_to_recipient: Type.String({ description: '' }),
                    routing_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A Wire Drawdown Payment Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_instruction`.',
                    examples: [
                      {
                        account_number: '987654321',
                        amount: 100,
                        message_to_recipient: 'HELLO',
                        routing_number: '101050001',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              wire_transfer_instruction: Type.Union([
                Type.Object(
                  {
                    account_number: Type.String({ description: '' }),
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    message_to_recipient: Type.String({ description: '' }),
                    routing_number: Type.String({ description: '' }),
                    transfer_id: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A Wire Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_instruction`.',
                    examples: [
                      {
                        account_number: '987654321',
                        amount: 100,
                        message_to_recipient: 'HELLO',
                        routing_number: '101050001',
                        transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
            },
            {
              description:
                "This is an object giving more details on the network-level event that caused the Pending Transaction. For example, for a card transaction this lists the merchant's industry and location.",
              examples: [
                {
                  ach_transfer_instruction: {
                    amount: 100,
                    transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                  },
                  category: 'ach_transfer_instruction',
                },
              ],
            },
          ),
          status: Type.Union([Type.Literal('pending'), Type.Literal('complete')], {
            description:
              'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
          }),
          type: Type.Literal('pending_transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
          }),
        },
        {
          description:
            "If the authorization attempt succeeds, this will contain the resulting Pending Transaction object. The Pending Transaction's `source` will be of `category: card_authorization`.",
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
        },
      ),
      Type.Null(),
    ]),
    type: Type.Literal('inbound_card_authorization_simulation_result', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_card_authorization_simulation_result`.",
    }),
  },
  {
    ref: 'inbound_card_authorization_simulation_result',
    description: 'The results of a Card Authorization simulation.',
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
  },
)

export type InboundCardAuthorizationSimulationResult = Static<
  typeof InboundCardAuthorizationSimulationResultSchema
>

export const InboundDigitalWalletTokenRequestSimulationResultSchema = Type.Object(
  {
    decline_reason: Type.Union([
      Type.Union(
        [
          Type.Literal('card_not_active'),
          Type.Literal('no_verification_method'),
          Type.Literal('webhook_timed_out'),
          Type.Literal('webhook_declined'),
        ],
        {
          description:
            'If the simulated tokenization attempt was declined, this field contains details as to why.',
        },
      ),
      Type.Null(),
    ]),
    digital_wallet_token_id: Type.Union([
      Type.String({
        description:
          'If the simulated tokenization attempt was accepted, this field contains the id of the Digital Wallet Token that was created.',
      }),
      Type.Null(),
    ]),
    type: Type.Literal('inbound_digital_wallet_token_request_simulation_result', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_digital_wallet_token_request_simulation_result`.",
    }),
  },
  {
    ref: 'inbound_digital_wallet_token_request_simulation_result',
    description: 'The results of a Digital Wallet Token simulation.',
    examples: [
      {
        decline_reason: null,
        digital_wallet_token_id: 'digital_wallet_token_izi62go3h51p369jrie0',
        type: 'inbound_digital_wallet_token_request_simulation_result',
      },
    ],
  },
)

export type InboundDigitalWalletTokenRequestSimulationResult = Static<
  typeof InboundDigitalWalletTokenRequestSimulationResultSchema
>

export const InboundRealTimePaymentsTransferSimulationResultSchema = Type.Object(
  {
    declined_transaction: Type.Union([
      Type.Object(
        {
          account_id: Type.String({
            description: 'The identifier for the Account the Declined Transaction belongs to.',
          }),
          amount: Type.Integer({
            description:
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
          currency: Type.Union(
            [
              Type.Literal('CAD'),
              Type.Literal('CHF'),
              Type.Literal('EUR'),
              Type.Literal('GBP'),
              Type.Literal('JPY'),
              Type.Literal('USD'),
            ],
            {
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
            },
          ),
          description: Type.String({ description: 'This is the description the vendor provides.' }),
          id: Type.String({ description: 'The Declined Transaction identifier.' }),
          route_id: Type.Union([
            Type.String({
              description:
                'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
            }),
            Type.Null(),
          ]),
          route_type: Type.Union([
            Type.String({
              description: 'The type of the route this Declined Transaction came through.',
            }),
            Type.Null(),
          ]),
          source: Type.Object(
            {
              ach_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    originator_company_descriptive_date: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_company_discretionary_data: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_company_id: Type.String({ description: '' }),
                    originator_company_name: Type.String({ description: '' }),
                    reason: Type.Union(
                      [
                        Type.Literal('ach_route_canceled'),
                        Type.Literal('ach_route_disabled'),
                        Type.Literal('breaches_limit'),
                        Type.Literal('credit_entry_refused_by_receiver'),
                        Type.Literal('duplicate_return'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('transaction_not_allowed'),
                        Type.Literal('group_locked'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('no_ach_route'),
                        Type.Literal('originator_request'),
                      ],
                      { description: 'Why the ACH transfer was declined.' },
                    ),
                    receiver_id_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    receiver_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    trace_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      },
                    ),
                    digital_wallet_token_id: Type.Union([
                      Type.String({
                        description:
                          'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      }),
                      Type.Null(),
                    ]),
                    merchant_acceptor_id: Type.String({
                      description:
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                    }),
                    merchant_category_code: Type.Union([
                      Type.String({
                        description:
                          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([
                      Type.String({ description: 'The city the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    merchant_country: Type.Union([
                      Type.String({ description: 'The country the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    merchant_descriptor: Type.String({
                      description:
                        'The merchant descriptor of the merchant the card is transacting with.',
                    }),
                    merchant_state: Type.Union([
                      Type.String({ description: 'The state the merchant resides in.' }),
                      Type.Null(),
                    ]),
                    network: Type.Literal('visa', {
                      description: 'The payment network used to process this card authorization',
                    }),
                    network_details: Type.Object(
                      {
                        visa: Type.Object(
                          {
                            electronic_commerce_indicator: Type.Union([
                              Type.Union(
                                [
                                  Type.Literal('mail_phone_order'),
                                  Type.Literal('recurring'),
                                  Type.Literal('installment'),
                                  Type.Literal('unknown_mail_phone_order'),
                                  Type.Literal('secure_electronic_commerce'),
                                  Type.Literal(
                                    'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  ),
                                  Type.Literal('non_authenticated_security_transaction'),
                                  Type.Literal('non_secure_transaction'),
                                ],
                                {
                                  description:
                                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                                },
                              ),
                              Type.Null(),
                            ]),
                            point_of_service_entry_mode: Type.Union([
                              Type.Union(
                                [
                                  Type.Literal('manual'),
                                  Type.Literal('magnetic_stripe_no_cvv'),
                                  Type.Literal('optical_code'),
                                  Type.Literal('integrated_circuit_card'),
                                  Type.Literal('contactless'),
                                  Type.Literal('credential_on_file'),
                                  Type.Literal('magnetic_stripe'),
                                  Type.Literal('contactless_magnetic_stripe'),
                                  Type.Literal('integrated_circuit_card_no_cvv'),
                                ],
                                {
                                  description:
                                    "The method used to enter the cardholder's primary account number and card expiration date",
                                },
                              ),
                              Type.Null(),
                            ]),
                          },
                          { description: 'Fields specific to the `visa` network' },
                        ),
                      },
                      { description: 'Fields specific to the `network`' },
                    ),
                    real_time_decision_id: Type.Union([
                      Type.String({
                        description:
                          'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      }),
                      Type.Null(),
                    ]),
                    reason: Type.Union(
                      [
                        Type.Literal('card_not_active'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('group_locked'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('cvv2_mismatch'),
                        Type.Literal('transaction_not_allowed'),
                        Type.Literal('breaches_limit'),
                        Type.Literal('webhook_declined'),
                        Type.Literal('webhook_timed_out'),
                        Type.Literal('declined_by_stand_in_processing'),
                      ],
                      { description: 'Why the transaction was declined.' },
                    ),
                  },
                  {
                    description:
                      'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_route_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      },
                    ),
                    merchant_acceptor_id: Type.String({ description: '' }),
                    merchant_category_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_country: Type.String({ description: '' }),
                    merchant_descriptor: Type.String({ description: '' }),
                    merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  },
                  {
                    description:
                      'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              category: Type.Union(
                [
                  Type.Literal('ach_decline'),
                  Type.Literal('card_decline'),
                  Type.Literal('check_decline'),
                  Type.Literal('inbound_real_time_payments_transfer_decline'),
                  Type.Literal('international_ach_decline'),
                  Type.Literal('card_route_decline'),
                  Type.Literal('other'),
                ],
                {
                  description:
                    'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                },
              ),
              check_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    auxiliary_on_us: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    reason: Type.Union(
                      [
                        Type.Literal('ach_route_canceled'),
                        Type.Literal('ach_route_disabled'),
                        Type.Literal('breaches_limit'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('group_locked'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('unable_to_locate_account'),
                        Type.Literal('unable_to_process'),
                        Type.Literal('refer_to_image'),
                        Type.Literal('stop_payment_requested'),
                        Type.Literal('returned'),
                      ],
                      { description: 'Why the check was declined.' },
                    ),
                  },
                  {
                    description:
                      'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                    examples: [
                      { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_real_time_payments_transfer_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    creditor_name: Type.String({
                      description:
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      },
                    ),
                    debtor_account_number: Type.String({
                      description: 'The account number of the account that sent the transfer.',
                    }),
                    debtor_name: Type.String({
                      description: 'The name provided by the sender of the transfer.',
                    }),
                    debtor_routing_number: Type.String({
                      description: 'The routing number of the account that sent the transfer.',
                    }),
                    reason: Type.Union(
                      [
                        Type.Literal('account_number_canceled'),
                        Type.Literal('account_number_disabled'),
                        Type.Literal('group_locked'),
                        Type.Literal('entity_not_active'),
                        Type.Literal('real_time_payments_not_enabled'),
                      ],
                      { description: 'Why the transfer was declined.' },
                    ),
                    remittance_information: Type.Union([
                      Type.String({
                        description: 'Additional information included with the transfer.',
                      }),
                      Type.Null(),
                    ]),
                    transaction_identification: Type.String({
                      description:
                        'The Real Time Payments network identification of the declined transfer.',
                    }),
                  },
                  {
                    description:
                      'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
              international_ach_decline: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    destination_country_code: Type.String({ description: '' }),
                    destination_currency_code: Type.String({ description: '' }),
                    foreign_exchange_indicator: Type.String({ description: '' }),
                    foreign_exchange_reference: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    foreign_exchange_reference_indicator: Type.String({ description: '' }),
                    foreign_payment_amount: Type.Integer({ description: '' }),
                    foreign_trace_number: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    international_transaction_type_code: Type.String({ description: '' }),
                    originating_currency_code: Type.String({ description: '' }),
                    originating_depository_financial_institution_branch_country: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id_qualifier: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_name: Type.String({
                      description: '',
                    }),
                    originator_city: Type.String({ description: '' }),
                    originator_company_entry_description: Type.String({ description: '' }),
                    originator_country: Type.String({ description: '' }),
                    originator_identification: Type.String({ description: '' }),
                    originator_name: Type.String({ description: '' }),
                    originator_postal_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_state_or_province: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_street_address: Type.String({ description: '' }),
                    payment_related_information: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    payment_related_information2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_city: Type.String({ description: '' }),
                    receiver_country: Type.String({ description: '' }),
                    receiver_identification_number: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_postal_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_state_or_province: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_street_address: Type.String({ description: '' }),
                    receiving_company_or_individual_name: Type.String({ description: '' }),
                    receiving_depository_financial_institution_country: Type.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_id: Type.String({ description: '' }),
                    receiving_depository_financial_institution_id_qualifier: Type.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_name: Type.String({
                      description: '',
                    }),
                    trace_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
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
                  },
                ),
                Type.Null(),
              ]),
            },
            {
              description:
                "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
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
            },
          ),
          type: Type.Literal('declined_transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
          }),
        },
        {
          description:
            "If the Real Time Payments Transfer attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: inbound_real_time_payments_transfer_decline`.",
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
        },
      ),
      Type.Null(),
    ]),
    transaction: Type.Union([
      Type.Object(
        {
          account_id: Type.String({
            description: 'The identifier for the Account the Transaction belongs to.',
          }),
          amount: Type.Integer({
            description:
              'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
          currency: Type.Union(
            [
              Type.Literal('CAD'),
              Type.Literal('CHF'),
              Type.Literal('EUR'),
              Type.Literal('GBP'),
              Type.Literal('JPY'),
              Type.Literal('USD'),
            ],
            {
              description:
                "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
            },
          ),
          description: Type.String({
            description:
              'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
          }),
          id: Type.String({ description: 'The Transaction identifier.' }),
          route_id: Type.Union([
            Type.String({
              description:
                'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
            }),
            Type.Null(),
          ]),
          route_type: Type.Union([
            Type.String({ description: 'The type of the route this Transaction came through.' }),
            Type.Null(),
          ]),
          source: Type.Object(
            {
              account_transfer_intention: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      },
                    ),
                    description: Type.String({
                      description: 'The description you chose to give the transfer.',
                    }),
                    destination_account_id: Type.String({
                      description:
                        'The identifier of the Account to where the Account Transfer was sent.',
                    }),
                    source_account_id: Type.String({
                      description:
                        'The identifier of the Account from where the Account Transfer was sent.',
                    }),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the Account Transfer that led to this Pending Transaction.',
                    }),
                  },
                  {
                    description:
                      'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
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
                  },
                ),
                Type.Null(),
              ]),
              ach_check_conversion: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    file_id: Type.String({
                      description:
                        'The identifier of the File containing an image of the returned check.',
                    }),
                  },
                  {
                    description:
                      'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                    examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
                  },
                ),
                Type.Null(),
              ]),
              ach_check_conversion_return: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    return_reason_code: Type.String({
                      description: 'Why the transfer was returned.',
                    }),
                  },
                  {
                    description:
                      'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                    examples: [{ amount: 100, return_reason_code: '' }],
                  },
                ),
                Type.Null(),
              ]),
              ach_transfer_intention: Type.Union([
                Type.Object(
                  {
                    account_number: Type.String({ description: '' }),
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    routing_number: Type.String({ description: '' }),
                    statement_descriptor: Type.String({ description: '' }),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the ACH Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    description:
                      'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
                    examples: [
                      {
                        account_number: '987654321',
                        amount: 100,
                        routing_number: '101050001',
                        statement_descriptor: 'Frederick S. Holmes',
                        transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              ach_transfer_rejection: Type.Union([
                Type.Object(
                  {
                    transfer_id: Type.String({
                      description:
                        'The identifier of the ACH Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    description:
                      'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                    examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
                  },
                ),
                Type.Null(),
              ]),
              ach_transfer_return: Type.Union([
                Type.Object(
                  {
                    created_at: Type.String({
                      format: 'date-time',
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                    }),
                    return_reason_code: Type.Union(
                      [
                        Type.Literal('insufficient_fund'),
                        Type.Literal('no_account'),
                        Type.Literal('account_closed'),
                        Type.Literal('invalid_account_number_structure'),
                        Type.Literal('account_frozen_entry_returned_per_ofac_instruction'),
                        Type.Literal('credit_entry_refused_by_receiver'),
                        Type.Literal(
                          'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
                        ),
                        Type.Literal('corporate_customer_advised_not_authorized'),
                        Type.Literal('payment_stopped'),
                        Type.Literal('non_transaction_account'),
                        Type.Literal('uncollected_funds'),
                        Type.Literal('routing_number_check_digit_error'),
                        Type.Literal(
                          'customer_advised_unauthorized_improper_ineligible_or_incomplete',
                        ),
                        Type.Literal('amount_field_error'),
                        Type.Literal('authorization_revoked_by_customer'),
                        Type.Literal('invalid_ach_routing_number'),
                        Type.Literal('file_record_edit_criteria'),
                        Type.Literal('enr_invalid_individual_name'),
                        Type.Literal('returned_per_odfi_request'),
                        Type.Literal('addenda_error'),
                        Type.Literal('limited_participation_dfi'),
                        Type.Literal('incorrectly_coded_outbound_international_payment'),
                        Type.Literal('other'),
                      ],
                      { description: 'Why the ACH Transfer was returned.' },
                    ),
                    transaction_id: Type.String({
                      description:
                        'The identifier of the Tranasaction associated with this return.',
                    }),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the ACH Transfer associated with this return.',
                    }),
                  },
                  {
                    description:
                      'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
                    examples: [
                      {
                        created_at: '2020-01-31T23:59:59Z',
                        return_reason_code: 'insufficient_fund',
                        transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                        transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              card_dispute_acceptance: Type.Union([
                Type.Object(
                  {
                    accepted_at: Type.String({
                      format: 'date-time',
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                    }),
                    card_dispute_id: Type.String({
                      description: 'The identifier of the Card Dispute that was accepted.',
                    }),
                    transaction_id: Type.Union([
                      Type.String({
                        description:
                          'The identifier of the Transaction that was created to return the disputed funds to your account.',
                      }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                    examples: [
                      {
                        accepted_at: '2020-01-31T23:59:59Z',
                        card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                        transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              card_refund: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    card_settlement_transaction_id: Type.Union([
                      Type.String({
                        description: 'The identifier for the Transaction this refunds, if any.',
                      }),
                      Type.Null(),
                    ]),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    type: Type.Literal('card_refund', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `card_refund`.",
                    }),
                  },
                  {
                    description:
                      'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
                    examples: [
                      {
                        amount: 100,
                        card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                        currency: 'USD',
                        type: 'card_refund',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              card_route_refund: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                      },
                    ),
                    merchant_acceptor_id: Type.String({ description: '' }),
                    merchant_category_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_country: Type.String({ description: '' }),
                    merchant_descriptor: Type.String({ description: '' }),
                    merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  },
                  {
                    description:
                      'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_route_settlement: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                      },
                    ),
                    merchant_acceptor_id: Type.String({ description: '' }),
                    merchant_category_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_country: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_descriptor: Type.String({ description: '' }),
                    merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  },
                  {
                    description:
                      'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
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
                  },
                ),
                Type.Null(),
              ]),
              card_settlement: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                      },
                    ),
                    merchant_category_code: Type.String({ description: '' }),
                    merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_country: Type.String({ description: '' }),
                    merchant_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    pending_transaction_id: Type.Union([
                      Type.String({
                        description:
                          'The identifier of the Pending Transaction associated with this Transaction.',
                      }),
                      Type.Null(),
                    ]),
                    presentment_amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's presentment currency.",
                    }),
                    presentment_currency: Type.String({
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                    }),
                    type: Type.Literal('card_settlement', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                    }),
                  },
                  {
                    description:
                      'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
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
                  },
                ),
                Type.Null(),
              ]),
              category: Type.Union(
                [
                  Type.Literal('account_transfer_intention'),
                  Type.Literal('ach_check_conversion_return'),
                  Type.Literal('ach_check_conversion'),
                  Type.Literal('ach_transfer_intention'),
                  Type.Literal('ach_transfer_rejection'),
                  Type.Literal('ach_transfer_return'),
                  Type.Literal('card_dispute_acceptance'),
                  Type.Literal('card_refund'),
                  Type.Literal('card_settlement'),
                  Type.Literal('check_deposit_acceptance'),
                  Type.Literal('check_deposit_return'),
                  Type.Literal('check_transfer_intention'),
                  Type.Literal('check_transfer_return'),
                  Type.Literal('check_transfer_rejection'),
                  Type.Literal('check_transfer_stop_payment_request'),
                  Type.Literal('dispute_resolution'),
                  Type.Literal('empyreal_cash_deposit'),
                  Type.Literal('inbound_ach_transfer'),
                  Type.Literal('inbound_ach_transfer_return_intention'),
                  Type.Literal('inbound_check'),
                  Type.Literal('inbound_international_ach_transfer'),
                  Type.Literal('inbound_real_time_payments_transfer_confirmation'),
                  Type.Literal('inbound_wire_drawdown_payment_reversal'),
                  Type.Literal('inbound_wire_drawdown_payment'),
                  Type.Literal('inbound_wire_reversal'),
                  Type.Literal('inbound_wire_transfer'),
                  Type.Literal('interest_payment'),
                  Type.Literal('internal_general_ledger_transaction'),
                  Type.Literal('internal_source'),
                  Type.Literal('card_route_refund'),
                  Type.Literal('card_route_settlement'),
                  Type.Literal('real_time_payments_transfer_acknowledgement'),
                  Type.Literal('sample_funds'),
                  Type.Literal('wire_drawdown_payment_intention'),
                  Type.Literal('wire_drawdown_payment_rejection'),
                  Type.Literal('wire_transfer_intention'),
                  Type.Literal('wire_transfer_rejection'),
                  Type.Literal('other'),
                ],
                {
                  description:
                    'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                },
              ),
              check_deposit_acceptance: Type.Union([
                Type.Object(
                  {
                    account_number: Type.String({
                      description: 'The account number printed on the check.',
                    }),
                    amount: Type.Integer({
                      description:
                        "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    auxiliary_on_us: Type.Union([
                      Type.String({
                        description:
                          'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                      }),
                      Type.Null(),
                    ]),
                    check_deposit_id: Type.String({
                      description: 'The ID of the Check Deposit that was accepted.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    routing_number: Type.String({
                      description: 'The routing number printed on the check.',
                    }),
                    serial_number: Type.Union([
                      Type.String({
                        description:
                          'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                      }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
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
                  },
                ),
                Type.Null(),
              ]),
              check_deposit_return: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    check_deposit_id: Type.String({
                      description: 'The identifier of the Check Deposit that was returned.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    return_reason: Type.Union(
                      [
                        Type.Literal('ach_conversion_not_supported'),
                        Type.Literal('closed_account'),
                        Type.Literal('duplicate_submission'),
                        Type.Literal('insufficient_funds'),
                        Type.Literal('no_account'),
                        Type.Literal('not_authorized'),
                        Type.Literal('stale_dated'),
                        Type.Literal('stop_payment'),
                        Type.Literal('unknown_reason'),
                        Type.Literal('unmatched_details'),
                        Type.Literal('unreadable_image'),
                      ],
                      { description: '' },
                    ),
                    returned_at: Type.String({
                      format: 'date-time',
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                    }),
                    transaction_id: Type.String({
                      description:
                        'The identifier of the transaction that reversed the original check deposit transaction.',
                    }),
                  },
                  {
                    description:
                      'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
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
                  },
                ),
                Type.Null(),
              ]),
              check_transfer_intention: Type.Union([
                Type.Object(
                  {
                    address_city: Type.String({
                      description: "The city of the check's destination.",
                    }),
                    address_line1: Type.String({
                      description: "The street address of the check's destination.",
                    }),
                    address_line2: Type.Union([
                      Type.String({
                        description: "The second line of the address of the check's destination.",
                      }),
                      Type.Null(),
                    ]),
                    address_state: Type.String({
                      description: "The state of the check's destination.",
                    }),
                    address_zip: Type.String({
                      description: "The postal code of the check's destination.",
                    }),
                    amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                      },
                    ),
                    recipient_name: Type.String({
                      description: 'The name that will be printed on the check.',
                    }),
                    transfer_id: Type.String({
                      description:
                        'The identifier of the Check Transfer with which this is associated.',
                    }),
                  },
                  {
                    description:
                      'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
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
                  },
                ),
                Type.Null(),
              ]),
              check_transfer_rejection: Type.Union([
                Type.Object(
                  {
                    transfer_id: Type.String({
                      description:
                        'The identifier of the Check Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    description:
                      'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                    examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
                  },
                ),
                Type.Null(),
              ]),
              check_transfer_return: Type.Union([
                Type.Object(
                  {
                    file_id: Type.Union([
                      Type.String({
                        description:
                          'If available, a document with additional information about the return.',
                      }),
                      Type.Null(),
                    ]),
                    transfer_id: Type.String({
                      description: 'The identifier of the returned Check Transfer.',
                    }),
                  },
                  {
                    description:
                      'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                    examples: [
                      { file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              check_transfer_stop_payment_request: Type.Union([
                Type.Object(
                  {
                    requested_at: Type.String({
                      format: 'date-time',
                      description: 'The time the stop-payment was requested.',
                    }),
                    transaction_id: Type.String({
                      description: 'The transaction ID of the corresponding credit transaction.',
                    }),
                    transfer_id: Type.String({
                      description: 'The ID of the check transfer that was stopped.',
                    }),
                    type: Type.Literal('check_transfer_stop_payment_request', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                    }),
                  },
                  {
                    description:
                      'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
                    examples: [
                      {
                        requested_at: '2020-01-31T23:59:59Z',
                        transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                        transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                        type: 'check_transfer_stop_payment_request',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              dispute_resolution: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                    disputed_transaction_id: Type.String({
                      description: 'The identifier of the Transaction that was disputed.',
                    }),
                  },
                  {
                    description:
                      'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                    examples: [
                      {
                        amount: 100,
                        currency: 'USD',
                        disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              empyreal_cash_deposit: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    bag_id: Type.String({ description: '' }),
                    deposit_date: Type.String({ format: 'date-time', description: '' }),
                  },
                  {
                    description:
                      'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                    examples: [
                      { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_ach_transfer: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    originator_company_descriptive_date: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_company_discretionary_data: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_company_entry_description: Type.String({ description: '' }),
                    originator_company_id: Type.String({ description: '' }),
                    originator_company_name: Type.String({ description: '' }),
                    receiver_id_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    receiver_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    trace_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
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
                  },
                ),
                Type.Null(),
              ]),
              inbound_check: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    check_front_image_file_id: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    check_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    check_rear_image_file_id: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      },
                    ),
                  },
                  {
                    description:
                      'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
                    examples: [
                      {
                        amount: 100,
                        check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                        check_number: '       00000123',
                        check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                        currency: 'USD',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_international_ach_transfer: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    destination_country_code: Type.String({ description: '' }),
                    destination_currency_code: Type.String({ description: '' }),
                    foreign_exchange_indicator: Type.String({ description: '' }),
                    foreign_exchange_reference: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    foreign_exchange_reference_indicator: Type.String({ description: '' }),
                    foreign_payment_amount: Type.Integer({ description: '' }),
                    foreign_trace_number: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    international_transaction_type_code: Type.String({ description: '' }),
                    originating_currency_code: Type.String({ description: '' }),
                    originating_depository_financial_institution_branch_country: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id_qualifier: Type.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_name: Type.String({
                      description: '',
                    }),
                    originator_city: Type.String({ description: '' }),
                    originator_company_entry_description: Type.String({ description: '' }),
                    originator_country: Type.String({ description: '' }),
                    originator_identification: Type.String({ description: '' }),
                    originator_name: Type.String({ description: '' }),
                    originator_postal_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_state_or_province: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_street_address: Type.String({ description: '' }),
                    payment_related_information: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    payment_related_information2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_city: Type.String({ description: '' }),
                    receiver_country: Type.String({ description: '' }),
                    receiver_identification_number: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_postal_code: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_state_or_province: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    receiver_street_address: Type.String({ description: '' }),
                    receiving_company_or_individual_name: Type.String({ description: '' }),
                    receiving_depository_financial_institution_country: Type.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_id: Type.String({ description: '' }),
                    receiving_depository_financial_institution_id_qualifier: Type.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_name: Type.String({
                      description: '',
                    }),
                    trace_number: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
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
                  },
                ),
                Type.Null(),
              ]),
              inbound_real_time_payments_transfer_confirmation: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                    }),
                    creditor_name: Type.String({
                      description:
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      },
                    ),
                    debtor_account_number: Type.String({
                      description: 'The account number of the account that sent the transfer.',
                    }),
                    debtor_name: Type.String({
                      description: 'The name provided by the sender of the transfer.',
                    }),
                    debtor_routing_number: Type.String({
                      description: 'The routing number of the account that sent the transfer.',
                    }),
                    remittance_information: Type.Union([
                      Type.String({
                        description: 'Additional information included with the transfer.',
                      }),
                      Type.Null(),
                    ]),
                    transaction_identification: Type.String({
                      description: 'The Real Time Payments network identification of the transfer',
                    }),
                  },
                  {
                    description:
                      'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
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
                  },
                ),
                Type.Null(),
              ]),
              inbound_wire_drawdown_payment: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    beneficiary_address_line1: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_address_line2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_address_line3: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    beneficiary_reference: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    description: Type.String({ description: '' }),
                    input_message_accountability_data: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line1: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line3: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    originator_to_beneficiary_information: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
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
                  },
                ),
                Type.Null(),
              ]),
              inbound_wire_drawdown_payment_reversal: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({ description: 'The amount that was reversed.' }),
                    description: Type.String({
                      description: 'The description on the reversal message from Fedwire.',
                    }),
                    input_cycle_date: Type.String({
                      format: 'date',
                      description: 'The Fedwire cycle date for the wire reversal.',
                    }),
                    input_message_accountability_data: Type.String({
                      description: 'The Fedwire transaction identifier.',
                    }),
                    input_sequence_number: Type.String({
                      description: 'The Fedwire sequence number.',
                    }),
                    input_source: Type.String({
                      description: 'The Fedwire input source identifier.',
                    }),
                    previous_message_input_cycle_date: Type.String({
                      format: 'date',
                      description:
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                    }),
                    previous_message_input_message_accountability_data: Type.String({
                      description:
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                    }),
                    previous_message_input_sequence_number: Type.String({
                      description:
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                    }),
                    previous_message_input_source: Type.String({
                      description:
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                    }),
                  },
                  {
                    description:
                      'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
                    examples: [
                      {
                        amount: 12345,
                        description: 'Inbound wire reversal 2022021100335128',
                        input_cycle_date: '2022-02-11',
                        input_message_accountability_data: '20220211B6B7HU2R011023',
                        input_sequence_number: '11023',
                        input_source: 'B6B7HU2R',
                        previous_message_input_cycle_date: '2022-02-10',
                        previous_message_input_message_accountability_data:
                          '20220210MMQFMP0P000007',
                        previous_message_input_sequence_number: '3',
                        previous_message_input_source: 'MMQFMP0P',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_wire_reversal: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({ description: 'The amount that was reversed.' }),
                    description: Type.String({
                      description: 'The description on the reversal message from Fedwire.',
                    }),
                    financial_institution_to_financial_institution_information: Type.Union([
                      Type.String({
                        description:
                          'Additional financial institution information included in the wire reversal.',
                      }),
                      Type.Null(),
                    ]),
                    input_cycle_date: Type.String({
                      format: 'date',
                      description: 'The Fedwire cycle date for the wire reversal.',
                    }),
                    input_message_accountability_data: Type.String({
                      description: 'The Fedwire transaction identifier.',
                    }),
                    input_sequence_number: Type.String({
                      description: 'The Fedwire sequence number.',
                    }),
                    input_source: Type.String({
                      description: 'The Fedwire input source identifier.',
                    }),
                    previous_message_input_cycle_date: Type.String({
                      format: 'date',
                      description:
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                    }),
                    previous_message_input_message_accountability_data: Type.String({
                      description:
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                    }),
                    previous_message_input_sequence_number: Type.String({
                      description:
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                    }),
                    previous_message_input_source: Type.String({
                      description:
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                    }),
                    receiver_financial_institution_information: Type.Union([
                      Type.String({
                        description:
                          'Information included in the wire reversal for the receiving financial institution.',
                      }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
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
                        previous_message_input_message_accountability_data:
                          '20220210MMQFMP0P000007',
                        previous_message_input_sequence_number: '3',
                        previous_message_input_source: 'MMQFMP0P',
                        receiver_financial_institution_information: null,
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              inbound_wire_transfer: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    beneficiary_address_line1: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_address_line2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_address_line3: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    beneficiary_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    beneficiary_reference: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    description: Type.String({ description: '' }),
                    input_message_accountability_data: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line1: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_address_line3: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                    originator_to_beneficiary_information: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_to_beneficiary_information_line1: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_to_beneficiary_information_line2: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_to_beneficiary_information_line3: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                    originator_to_beneficiary_information_line4: Type.Union([
                      Type.String({ description: '' }),
                      Type.Null(),
                    ]),
                  },
                  {
                    description:
                      'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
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
                  },
                ),
                Type.Null(),
              ]),
              interest_payment: Type.Union([
                Type.Object(
                  {
                    accrued_on_account_id: Type.Union([
                      Type.String({
                        description: 'The account on which the interest was accrued.',
                      }),
                      Type.Null(),
                    ]),
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      },
                    ),
                    period_end: Type.String({
                      format: 'date-time',
                      description:
                        'The end of the period for which this transaction paid interest.',
                    }),
                    period_start: Type.String({
                      format: 'date-time',
                      description:
                        'The start of the period for which this transaction paid interest.',
                    }),
                  },
                  {
                    description:
                      'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
                    examples: [
                      {
                        accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                        amount: 100,
                        currency: 'USD',
                        period_end: '2023-03-31T23:59:59Z',
                        period_start: '2023-03-01T00:00:00Z',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              internal_source: Type.Union([
                Type.Object(
                  {
                    amount: Type.Integer({
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: Type.Union(
                      [
                        Type.Literal('CAD'),
                        Type.Literal('CHF'),
                        Type.Literal('EUR'),
                        Type.Literal('GBP'),
                        Type.Literal('JPY'),
                        Type.Literal('USD'),
                      ],
                      {
                        description:
                          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      },
                    ),
                    reason: Type.Union(
                      [
                        Type.Literal('bank_migration'),
                        Type.Literal('cashback'),
                        Type.Literal('empyreal_adjustment'),
                        Type.Literal('error'),
                        Type.Literal('error_correction'),
                        Type.Literal('fees'),
                        Type.Literal('interest'),
                        Type.Literal('sample_funds'),
                        Type.Literal('sample_funds_return'),
                      ],
                      { description: '' },
                    ),
                  },
                  {
                    description:
                      'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                    examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
                  },
                ),
                Type.Null(),
              ]),
              sample_funds: Type.Union([
                Type.Object(
                  { originator: Type.String({ description: 'Where the sample funds came from.' }) },
                  {
                    description:
                      'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                    examples: [{ originator: 'dashboard' }],
                  },
                ),
                Type.Null(),
              ]),
              wire_drawdown_payment_intention: Type.Union([
                Type.Object(
                  {
                    account_number: Type.String({ description: '' }),
                    amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
                    message_to_recipient: Type.String({ description: '' }),
                    routing_number: Type.String({ description: '' }),
                    transfer_id: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
                    examples: [
                      {
                        account_number: '987654321',
                        amount: 100,
                        message_to_recipient: 'HELLO',
                        routing_number: '101050001',
                        transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              wire_drawdown_payment_rejection: Type.Union([
                Type.Object(
                  { transfer_id: Type.String({ description: '' }) },
                  {
                    description:
                      'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                    examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
                  },
                ),
                Type.Null(),
              ]),
              wire_transfer_intention: Type.Union([
                Type.Object(
                  {
                    account_number: Type.String({ description: 'The destination account number.' }),
                    amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
                    message_to_recipient: Type.String({
                      description: "The message that will show on the recipient's bank statement.",
                    }),
                    routing_number: Type.String({
                      description:
                        "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                    }),
                    transfer_id: Type.String({ description: '' }),
                  },
                  {
                    description:
                      'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
                    examples: [
                      {
                        account_number: '987654321',
                        amount: 100,
                        message_to_recipient: 'HELLO',
                        routing_number: '101050001',
                        transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                      },
                    ],
                  },
                ),
                Type.Null(),
              ]),
              wire_transfer_rejection: Type.Union([
                Type.Object(
                  { transfer_id: Type.String({ description: '' }) },
                  {
                    description:
                      'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                    examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
                  },
                ),
                Type.Null(),
              ]),
            },
            {
              description:
                'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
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
            },
          ),
          type: Type.Literal('transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `transaction`.",
          }),
        },
        {
          description:
            "If the Real Time Payments Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_real_time_payments_transfer_confirmation`.",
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
        },
      ),
      Type.Null(),
    ]),
    type: Type.Literal('inbound_real_time_payments_transfer_simulation_result', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_real_time_payments_transfer_simulation_result`.",
    }),
  },
  {
    ref: 'inbound_real_time_payments_transfer_simulation_result',
    description: 'The results of an inbound Real Time Payments Transfer simulation.',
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
  },
)

export type InboundRealTimePaymentsTransferSimulationResult = Static<
  typeof InboundRealTimePaymentsTransferSimulationResultSchema
>

export const InboundWireDrawdownRequestSchema = Type.Object(
  {
    amount: Type.Integer({ description: 'The amount being requested in cents.' }),
    beneficiary_account_number: Type.String({
      description: "The drawdown request's beneficiary's account number.",
    }),
    beneficiary_address_line1: Type.Union([
      Type.String({ description: "Line 1 of the drawdown request's beneficiary's address." }),
      Type.Null(),
    ]),
    beneficiary_address_line2: Type.Union([
      Type.String({ description: "Line 2 of the drawdown request's beneficiary's address." }),
      Type.Null(),
    ]),
    beneficiary_address_line3: Type.Union([
      Type.String({ description: "Line 3 of the drawdown request's beneficiary's address." }),
      Type.Null(),
    ]),
    beneficiary_name: Type.Union([
      Type.String({ description: "The drawdown request's beneficiary's name." }),
      Type.Null(),
    ]),
    beneficiary_routing_number: Type.String({
      description: "The drawdown request's beneficiary's routing number.",
    }),
    currency: Type.String({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
    }),
    id: Type.String({ description: 'The Wire drawdown request identifier.' }),
    message_to_recipient: Type.Union([
      Type.String({ description: "A message from the drawdown request's originator." }),
      Type.Null(),
    ]),
    originator_account_number: Type.String({
      description: "The drawdown request's originator's account number.",
    }),
    originator_address_line1: Type.Union([
      Type.String({ description: "Line 1 of the drawdown request's originator's address." }),
      Type.Null(),
    ]),
    originator_address_line2: Type.Union([
      Type.String({ description: "Line 2 of the drawdown request's originator's address." }),
      Type.Null(),
    ]),
    originator_address_line3: Type.Union([
      Type.String({ description: "Line 3 of the drawdown request's originator's address." }),
      Type.Null(),
    ]),
    originator_name: Type.Union([
      Type.String({ description: "The drawdown request's originator's name." }),
      Type.Null(),
    ]),
    originator_routing_number: Type.String({
      description: "The drawdown request's originator's routing number.",
    }),
    originator_to_beneficiary_information_line1: Type.Union([
      Type.String({
        description:
          'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
      }),
      Type.Null(),
    ]),
    originator_to_beneficiary_information_line2: Type.Union([
      Type.String({
        description:
          'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
      }),
      Type.Null(),
    ]),
    originator_to_beneficiary_information_line3: Type.Union([
      Type.String({
        description:
          'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
      }),
      Type.Null(),
    ]),
    originator_to_beneficiary_information_line4: Type.Union([
      Type.String({
        description:
          'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
      }),
      Type.Null(),
    ]),
    recipient_account_number_id: Type.String({
      description:
        'The Account Number from which the recipient of this request is being requested to send funds.',
    }),
    type: Type.Literal('inbound_wire_drawdown_request', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_wire_drawdown_request`.",
    }),
  },
  {
    ref: 'inbound_wire_drawdown_request',
    description:
      'Inbound wire drawdown requests are requests from someone else to send them a wire. This feature is in beta; reach out to [support@increase.com](mailto:support@increase.com) to learn more.',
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
  },
)

export type InboundWireDrawdownRequest = Static<typeof InboundWireDrawdownRequestSchema>

export const InboundWireDrawdownRequestListSchema = Type.Object(
  {
    data: Type.Array(InboundWireDrawdownRequestSchema, {
      description: 'The contents of the list.',
    }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'inbound_wire_drawdown_request_list',
    description: 'A list of Inbound Wire Drawdown Request objects',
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
  },
)

export type InboundWireDrawdownRequestList = Static<typeof InboundWireDrawdownRequestListSchema>

export const InboundWireTransferSimulationResultSchema = Type.Object(
  {
    transaction: Type.Object(
      {
        account_id: Type.String({
          description: 'The identifier for the Account the Transaction belongs to.',
        }),
        amount: Type.Integer({
          description:
            'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
        }),
        created_at: Type.String({
          format: 'date-time',
          description:
            'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
        }),
        currency: Type.Union(
          [
            Type.Literal('CAD'),
            Type.Literal('CHF'),
            Type.Literal('EUR'),
            Type.Literal('GBP'),
            Type.Literal('JPY'),
            Type.Literal('USD'),
          ],
          {
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
          },
        ),
        description: Type.String({
          description:
            'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
        }),
        id: Type.String({ description: 'The Transaction identifier.' }),
        route_id: Type.Union([
          Type.String({
            description:
              'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
          }),
          Type.Null(),
        ]),
        route_type: Type.Union([
          Type.String({ description: 'The type of the route this Transaction came through.' }),
          Type.Null(),
        ]),
        source: Type.Object(
          {
            account_transfer_intention: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                    },
                  ),
                  description: Type.String({
                    description: 'The description you chose to give the transfer.',
                  }),
                  destination_account_id: Type.String({
                    description:
                      'The identifier of the Account to where the Account Transfer was sent.',
                  }),
                  source_account_id: Type.String({
                    description:
                      'The identifier of the Account from where the Account Transfer was sent.',
                  }),
                  transfer_id: Type.String({
                    description:
                      'The identifier of the Account Transfer that led to this Pending Transaction.',
                  }),
                },
                {
                  description:
                    'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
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
                },
              ),
              Type.Null(),
            ]),
            ach_check_conversion: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  file_id: Type.String({
                    description:
                      'The identifier of the File containing an image of the returned check.',
                  }),
                },
                {
                  description:
                    'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                  examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
                },
              ),
              Type.Null(),
            ]),
            ach_check_conversion_return: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  return_reason_code: Type.String({
                    description: 'Why the transfer was returned.',
                  }),
                },
                {
                  description:
                    'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                  examples: [{ amount: 100, return_reason_code: '' }],
                },
              ),
              Type.Null(),
            ]),
            ach_transfer_intention: Type.Union([
              Type.Object(
                {
                  account_number: Type.String({ description: '' }),
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  routing_number: Type.String({ description: '' }),
                  statement_descriptor: Type.String({ description: '' }),
                  transfer_id: Type.String({
                    description: 'The identifier of the ACH Transfer that led to this Transaction.',
                  }),
                },
                {
                  description:
                    'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      routing_number: '101050001',
                      statement_descriptor: 'Frederick S. Holmes',
                      transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
            ach_transfer_rejection: Type.Union([
              Type.Object(
                {
                  transfer_id: Type.String({
                    description: 'The identifier of the ACH Transfer that led to this Transaction.',
                  }),
                },
                {
                  description:
                    'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                  examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
                },
              ),
              Type.Null(),
            ]),
            ach_transfer_return: Type.Union([
              Type.Object(
                {
                  created_at: Type.String({
                    format: 'date-time',
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                  }),
                  return_reason_code: Type.Union(
                    [
                      Type.Literal('insufficient_fund'),
                      Type.Literal('no_account'),
                      Type.Literal('account_closed'),
                      Type.Literal('invalid_account_number_structure'),
                      Type.Literal('account_frozen_entry_returned_per_ofac_instruction'),
                      Type.Literal('credit_entry_refused_by_receiver'),
                      Type.Literal(
                        'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
                      ),
                      Type.Literal('corporate_customer_advised_not_authorized'),
                      Type.Literal('payment_stopped'),
                      Type.Literal('non_transaction_account'),
                      Type.Literal('uncollected_funds'),
                      Type.Literal('routing_number_check_digit_error'),
                      Type.Literal(
                        'customer_advised_unauthorized_improper_ineligible_or_incomplete',
                      ),
                      Type.Literal('amount_field_error'),
                      Type.Literal('authorization_revoked_by_customer'),
                      Type.Literal('invalid_ach_routing_number'),
                      Type.Literal('file_record_edit_criteria'),
                      Type.Literal('enr_invalid_individual_name'),
                      Type.Literal('returned_per_odfi_request'),
                      Type.Literal('addenda_error'),
                      Type.Literal('limited_participation_dfi'),
                      Type.Literal('incorrectly_coded_outbound_international_payment'),
                      Type.Literal('other'),
                    ],
                    { description: 'Why the ACH Transfer was returned.' },
                  ),
                  transaction_id: Type.String({
                    description: 'The identifier of the Tranasaction associated with this return.',
                  }),
                  transfer_id: Type.String({
                    description: 'The identifier of the ACH Transfer associated with this return.',
                  }),
                },
                {
                  description:
                    'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
                  examples: [
                    {
                      created_at: '2020-01-31T23:59:59Z',
                      return_reason_code: 'insufficient_fund',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
            card_dispute_acceptance: Type.Union([
              Type.Object(
                {
                  accepted_at: Type.String({
                    format: 'date-time',
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                  }),
                  card_dispute_id: Type.String({
                    description: 'The identifier of the Card Dispute that was accepted.',
                  }),
                  transaction_id: Type.Union([
                    Type.String({
                      description:
                        'The identifier of the Transaction that was created to return the disputed funds to your account.',
                    }),
                    Type.Null(),
                  ]),
                },
                {
                  description:
                    'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                  examples: [
                    {
                      accepted_at: '2020-01-31T23:59:59Z',
                      card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
            card_refund: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  card_settlement_transaction_id: Type.Union([
                    Type.String({
                      description: 'The identifier for the Transaction this refunds, if any.',
                    }),
                    Type.Null(),
                  ]),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    },
                  ),
                  type: Type.Literal('card_refund', {
                    description:
                      "A constant representing the object's type. For this resource it will always be `card_refund`.",
                  }),
                },
                {
                  description:
                    'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
                  examples: [
                    {
                      amount: 100,
                      card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      currency: 'USD',
                      type: 'card_refund',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
            card_route_refund: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                  }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                    },
                  ),
                  merchant_acceptor_id: Type.String({ description: '' }),
                  merchant_category_code: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  merchant_country: Type.String({ description: '' }),
                  merchant_descriptor: Type.String({ description: '' }),
                  merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                },
                {
                  description:
                    'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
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
                },
              ),
              Type.Null(),
            ]),
            card_route_settlement: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                  }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                    },
                  ),
                  merchant_acceptor_id: Type.String({ description: '' }),
                  merchant_category_code: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  merchant_country: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  merchant_descriptor: Type.String({ description: '' }),
                  merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                },
                {
                  description:
                    'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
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
                },
              ),
              Type.Null(),
            ]),
            card_settlement: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                  }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                    },
                  ),
                  merchant_category_code: Type.String({ description: '' }),
                  merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  merchant_country: Type.String({ description: '' }),
                  merchant_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  pending_transaction_id: Type.Union([
                    Type.String({
                      description:
                        'The identifier of the Pending Transaction associated with this Transaction.',
                    }),
                    Type.Null(),
                  ]),
                  presentment_amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's presentment currency.",
                  }),
                  presentment_currency: Type.String({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                  }),
                  type: Type.Literal('card_settlement', {
                    description:
                      "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                  }),
                },
                {
                  description:
                    'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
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
                },
              ),
              Type.Null(),
            ]),
            category: Type.Union(
              [
                Type.Literal('account_transfer_intention'),
                Type.Literal('ach_check_conversion_return'),
                Type.Literal('ach_check_conversion'),
                Type.Literal('ach_transfer_intention'),
                Type.Literal('ach_transfer_rejection'),
                Type.Literal('ach_transfer_return'),
                Type.Literal('card_dispute_acceptance'),
                Type.Literal('card_refund'),
                Type.Literal('card_settlement'),
                Type.Literal('check_deposit_acceptance'),
                Type.Literal('check_deposit_return'),
                Type.Literal('check_transfer_intention'),
                Type.Literal('check_transfer_return'),
                Type.Literal('check_transfer_rejection'),
                Type.Literal('check_transfer_stop_payment_request'),
                Type.Literal('dispute_resolution'),
                Type.Literal('empyreal_cash_deposit'),
                Type.Literal('inbound_ach_transfer'),
                Type.Literal('inbound_ach_transfer_return_intention'),
                Type.Literal('inbound_check'),
                Type.Literal('inbound_international_ach_transfer'),
                Type.Literal('inbound_real_time_payments_transfer_confirmation'),
                Type.Literal('inbound_wire_drawdown_payment_reversal'),
                Type.Literal('inbound_wire_drawdown_payment'),
                Type.Literal('inbound_wire_reversal'),
                Type.Literal('inbound_wire_transfer'),
                Type.Literal('interest_payment'),
                Type.Literal('internal_general_ledger_transaction'),
                Type.Literal('internal_source'),
                Type.Literal('card_route_refund'),
                Type.Literal('card_route_settlement'),
                Type.Literal('real_time_payments_transfer_acknowledgement'),
                Type.Literal('sample_funds'),
                Type.Literal('wire_drawdown_payment_intention'),
                Type.Literal('wire_drawdown_payment_rejection'),
                Type.Literal('wire_transfer_intention'),
                Type.Literal('wire_transfer_rejection'),
                Type.Literal('other'),
              ],
              {
                description:
                  'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
              },
            ),
            check_deposit_acceptance: Type.Union([
              Type.Object(
                {
                  account_number: Type.String({
                    description: 'The account number printed on the check.',
                  }),
                  amount: Type.Integer({
                    description:
                      "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  auxiliary_on_us: Type.Union([
                    Type.String({
                      description:
                        'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                    }),
                    Type.Null(),
                  ]),
                  check_deposit_id: Type.String({
                    description: 'The ID of the Check Deposit that was accepted.',
                  }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    },
                  ),
                  routing_number: Type.String({
                    description: 'The routing number printed on the check.',
                  }),
                  serial_number: Type.Union([
                    Type.String({
                      description:
                        'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                    }),
                    Type.Null(),
                  ]),
                },
                {
                  description:
                    'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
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
                },
              ),
              Type.Null(),
            ]),
            check_deposit_return: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  check_deposit_id: Type.String({
                    description: 'The identifier of the Check Deposit that was returned.',
                  }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    },
                  ),
                  return_reason: Type.Union(
                    [
                      Type.Literal('ach_conversion_not_supported'),
                      Type.Literal('closed_account'),
                      Type.Literal('duplicate_submission'),
                      Type.Literal('insufficient_funds'),
                      Type.Literal('no_account'),
                      Type.Literal('not_authorized'),
                      Type.Literal('stale_dated'),
                      Type.Literal('stop_payment'),
                      Type.Literal('unknown_reason'),
                      Type.Literal('unmatched_details'),
                      Type.Literal('unreadable_image'),
                    ],
                    { description: '' },
                  ),
                  returned_at: Type.String({
                    format: 'date-time',
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                  }),
                  transaction_id: Type.String({
                    description:
                      'The identifier of the transaction that reversed the original check deposit transaction.',
                  }),
                },
                {
                  description:
                    'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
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
                },
              ),
              Type.Null(),
            ]),
            check_transfer_intention: Type.Union([
              Type.Object(
                {
                  address_city: Type.String({
                    description: "The city of the check's destination.",
                  }),
                  address_line1: Type.String({
                    description: "The street address of the check's destination.",
                  }),
                  address_line2: Type.Union([
                    Type.String({
                      description: "The second line of the address of the check's destination.",
                    }),
                    Type.Null(),
                  ]),
                  address_state: Type.String({
                    description: "The state of the check's destination.",
                  }),
                  address_zip: Type.String({
                    description: "The postal code of the check's destination.",
                  }),
                  amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                    },
                  ),
                  recipient_name: Type.String({
                    description: 'The name that will be printed on the check.',
                  }),
                  transfer_id: Type.String({
                    description:
                      'The identifier of the Check Transfer with which this is associated.',
                  }),
                },
                {
                  description:
                    'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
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
                },
              ),
              Type.Null(),
            ]),
            check_transfer_rejection: Type.Union([
              Type.Object(
                {
                  transfer_id: Type.String({
                    description:
                      'The identifier of the Check Transfer that led to this Transaction.',
                  }),
                },
                {
                  description:
                    'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                  examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
                },
              ),
              Type.Null(),
            ]),
            check_transfer_return: Type.Union([
              Type.Object(
                {
                  file_id: Type.Union([
                    Type.String({
                      description:
                        'If available, a document with additional information about the return.',
                    }),
                    Type.Null(),
                  ]),
                  transfer_id: Type.String({
                    description: 'The identifier of the returned Check Transfer.',
                  }),
                },
                {
                  description:
                    'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                  examples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
                },
              ),
              Type.Null(),
            ]),
            check_transfer_stop_payment_request: Type.Union([
              Type.Object(
                {
                  requested_at: Type.String({
                    format: 'date-time',
                    description: 'The time the stop-payment was requested.',
                  }),
                  transaction_id: Type.String({
                    description: 'The transaction ID of the corresponding credit transaction.',
                  }),
                  transfer_id: Type.String({
                    description: 'The ID of the check transfer that was stopped.',
                  }),
                  type: Type.Literal('check_transfer_stop_payment_request', {
                    description:
                      "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                  }),
                },
                {
                  description:
                    'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
                  examples: [
                    {
                      requested_at: '2020-01-31T23:59:59Z',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                      type: 'check_transfer_stop_payment_request',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
            dispute_resolution: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    },
                  ),
                  disputed_transaction_id: Type.String({
                    description: 'The identifier of the Transaction that was disputed.',
                  }),
                },
                {
                  description:
                    'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                  examples: [
                    {
                      amount: 100,
                      currency: 'USD',
                      disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
            empyreal_cash_deposit: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  bag_id: Type.String({ description: '' }),
                  deposit_date: Type.String({ format: 'date-time', description: '' }),
                },
                {
                  description:
                    'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                  examples: [
                    { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
                  ],
                },
              ),
              Type.Null(),
            ]),
            inbound_ach_transfer: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                  originator_company_descriptive_date: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_company_discretionary_data: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_company_entry_description: Type.String({ description: '' }),
                  originator_company_id: Type.String({ description: '' }),
                  originator_company_name: Type.String({ description: '' }),
                  receiver_id_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  receiver_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  trace_number: Type.String({ description: '' }),
                },
                {
                  description:
                    'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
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
                },
              ),
              Type.Null(),
            ]),
            inbound_check: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                  check_front_image_file_id: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  check_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  check_rear_image_file_id: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    },
                  ),
                },
                {
                  description:
                    'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
                  examples: [
                    {
                      amount: 100,
                      check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      check_number: '       00000123',
                      check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      currency: 'USD',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
            inbound_international_ach_transfer: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                  destination_country_code: Type.String({ description: '' }),
                  destination_currency_code: Type.String({ description: '' }),
                  foreign_exchange_indicator: Type.String({ description: '' }),
                  foreign_exchange_reference: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  foreign_exchange_reference_indicator: Type.String({ description: '' }),
                  foreign_payment_amount: Type.Integer({ description: '' }),
                  foreign_trace_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  international_transaction_type_code: Type.String({ description: '' }),
                  originating_currency_code: Type.String({ description: '' }),
                  originating_depository_financial_institution_branch_country: Type.String({
                    description: '',
                  }),
                  originating_depository_financial_institution_id: Type.String({ description: '' }),
                  originating_depository_financial_institution_id_qualifier: Type.String({
                    description: '',
                  }),
                  originating_depository_financial_institution_name: Type.String({
                    description: '',
                  }),
                  originator_city: Type.String({ description: '' }),
                  originator_company_entry_description: Type.String({ description: '' }),
                  originator_country: Type.String({ description: '' }),
                  originator_identification: Type.String({ description: '' }),
                  originator_name: Type.String({ description: '' }),
                  originator_postal_code: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_state_or_province: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_street_address: Type.String({ description: '' }),
                  payment_related_information: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  payment_related_information2: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  receiver_city: Type.String({ description: '' }),
                  receiver_country: Type.String({ description: '' }),
                  receiver_identification_number: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  receiver_postal_code: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  receiver_state_or_province: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  receiver_street_address: Type.String({ description: '' }),
                  receiving_company_or_individual_name: Type.String({ description: '' }),
                  receiving_depository_financial_institution_country: Type.String({
                    description: '',
                  }),
                  receiving_depository_financial_institution_id: Type.String({ description: '' }),
                  receiving_depository_financial_institution_id_qualifier: Type.String({
                    description: '',
                  }),
                  receiving_depository_financial_institution_name: Type.String({ description: '' }),
                  trace_number: Type.String({ description: '' }),
                },
                {
                  description:
                    'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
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
                },
              ),
              Type.Null(),
            ]),
            inbound_real_time_payments_transfer_confirmation: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                  }),
                  creditor_name: Type.String({
                    description:
                      'The name the sender of the transfer specified as the recipient of the transfer.',
                  }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                    },
                  ),
                  debtor_account_number: Type.String({
                    description: 'The account number of the account that sent the transfer.',
                  }),
                  debtor_name: Type.String({
                    description: 'The name provided by the sender of the transfer.',
                  }),
                  debtor_routing_number: Type.String({
                    description: 'The routing number of the account that sent the transfer.',
                  }),
                  remittance_information: Type.Union([
                    Type.String({
                      description: 'Additional information included with the transfer.',
                    }),
                    Type.Null(),
                  ]),
                  transaction_identification: Type.String({
                    description: 'The Real Time Payments network identification of the transfer',
                  }),
                },
                {
                  description:
                    'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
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
                },
              ),
              Type.Null(),
            ]),
            inbound_wire_drawdown_payment: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  beneficiary_address_line1: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  beneficiary_address_line2: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  beneficiary_address_line3: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  beneficiary_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  beneficiary_reference: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  description: Type.String({ description: '' }),
                  input_message_accountability_data: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_address_line1: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_address_line2: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_address_line3: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  originator_to_beneficiary_information: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                },
                {
                  description:
                    'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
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
                },
              ),
              Type.Null(),
            ]),
            inbound_wire_drawdown_payment_reversal: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({ description: 'The amount that was reversed.' }),
                  description: Type.String({
                    description: 'The description on the reversal message from Fedwire.',
                  }),
                  input_cycle_date: Type.String({
                    format: 'date',
                    description: 'The Fedwire cycle date for the wire reversal.',
                  }),
                  input_message_accountability_data: Type.String({
                    description: 'The Fedwire transaction identifier.',
                  }),
                  input_sequence_number: Type.String({
                    description: 'The Fedwire sequence number.',
                  }),
                  input_source: Type.String({
                    description: 'The Fedwire input source identifier.',
                  }),
                  previous_message_input_cycle_date: Type.String({
                    format: 'date',
                    description: 'The Fedwire cycle date for the wire transfer that was reversed.',
                  }),
                  previous_message_input_message_accountability_data: Type.String({
                    description:
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                  }),
                  previous_message_input_sequence_number: Type.String({
                    description:
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                  }),
                  previous_message_input_source: Type.String({
                    description:
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                  }),
                },
                {
                  description:
                    'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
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
                },
              ),
              Type.Null(),
            ]),
            inbound_wire_reversal: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({ description: 'The amount that was reversed.' }),
                  description: Type.String({
                    description: 'The description on the reversal message from Fedwire.',
                  }),
                  financial_institution_to_financial_institution_information: Type.Union([
                    Type.String({
                      description:
                        'Additional financial institution information included in the wire reversal.',
                    }),
                    Type.Null(),
                  ]),
                  input_cycle_date: Type.String({
                    format: 'date',
                    description: 'The Fedwire cycle date for the wire reversal.',
                  }),
                  input_message_accountability_data: Type.String({
                    description: 'The Fedwire transaction identifier.',
                  }),
                  input_sequence_number: Type.String({
                    description: 'The Fedwire sequence number.',
                  }),
                  input_source: Type.String({
                    description: 'The Fedwire input source identifier.',
                  }),
                  previous_message_input_cycle_date: Type.String({
                    format: 'date',
                    description: 'The Fedwire cycle date for the wire transfer that was reversed.',
                  }),
                  previous_message_input_message_accountability_data: Type.String({
                    description:
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                  }),
                  previous_message_input_sequence_number: Type.String({
                    description:
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                  }),
                  previous_message_input_source: Type.String({
                    description:
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                  }),
                  receiver_financial_institution_information: Type.Union([
                    Type.String({
                      description:
                        'Information included in the wire reversal for the receiving financial institution.',
                    }),
                    Type.Null(),
                  ]),
                },
                {
                  description:
                    'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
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
                },
              ),
              Type.Null(),
            ]),
            inbound_wire_transfer: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  beneficiary_address_line1: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  beneficiary_address_line2: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  beneficiary_address_line3: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  beneficiary_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  beneficiary_reference: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  description: Type.String({ description: '' }),
                  input_message_accountability_data: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_address_line1: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_address_line2: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_address_line3: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
                  originator_to_beneficiary_information: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_to_beneficiary_information_line1: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_to_beneficiary_information_line2: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_to_beneficiary_information_line3: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                  originator_to_beneficiary_information_line4: Type.Union([
                    Type.String({ description: '' }),
                    Type.Null(),
                  ]),
                },
                {
                  description:
                    'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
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
                },
              ),
              Type.Null(),
            ]),
            interest_payment: Type.Union([
              Type.Object(
                {
                  accrued_on_account_id: Type.Union([
                    Type.String({ description: 'The account on which the interest was accrued.' }),
                    Type.Null(),
                  ]),
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                    },
                  ),
                  period_end: Type.String({
                    format: 'date-time',
                    description: 'The end of the period for which this transaction paid interest.',
                  }),
                  period_start: Type.String({
                    format: 'date-time',
                    description:
                      'The start of the period for which this transaction paid interest.',
                  }),
                },
                {
                  description:
                    'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
                  examples: [
                    {
                      accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                      amount: 100,
                      currency: 'USD',
                      period_end: '2023-03-31T23:59:59Z',
                      period_start: '2023-03-01T00:00:00Z',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
            internal_source: Type.Union([
              Type.Object(
                {
                  amount: Type.Integer({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  currency: Type.Union(
                    [
                      Type.Literal('CAD'),
                      Type.Literal('CHF'),
                      Type.Literal('EUR'),
                      Type.Literal('GBP'),
                      Type.Literal('JPY'),
                      Type.Literal('USD'),
                    ],
                    {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                    },
                  ),
                  reason: Type.Union(
                    [
                      Type.Literal('bank_migration'),
                      Type.Literal('cashback'),
                      Type.Literal('empyreal_adjustment'),
                      Type.Literal('error'),
                      Type.Literal('error_correction'),
                      Type.Literal('fees'),
                      Type.Literal('interest'),
                      Type.Literal('sample_funds'),
                      Type.Literal('sample_funds_return'),
                    ],
                    { description: '' },
                  ),
                },
                {
                  description:
                    'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                  examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
                },
              ),
              Type.Null(),
            ]),
            sample_funds: Type.Union([
              Type.Object(
                { originator: Type.String({ description: 'Where the sample funds came from.' }) },
                {
                  description:
                    'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                  examples: [{ originator: 'dashboard' }],
                },
              ),
              Type.Null(),
            ]),
            wire_drawdown_payment_intention: Type.Union([
              Type.Object(
                {
                  account_number: Type.String({ description: '' }),
                  amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
                  message_to_recipient: Type.String({ description: '' }),
                  routing_number: Type.String({ description: '' }),
                  transfer_id: Type.String({ description: '' }),
                },
                {
                  description:
                    'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
            wire_drawdown_payment_rejection: Type.Union([
              Type.Object(
                { transfer_id: Type.String({ description: '' }) },
                {
                  description:
                    'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                  examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
                },
              ),
              Type.Null(),
            ]),
            wire_transfer_intention: Type.Union([
              Type.Object(
                {
                  account_number: Type.String({ description: 'The destination account number.' }),
                  amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
                  message_to_recipient: Type.String({
                    description: "The message that will show on the recipient's bank statement.",
                  }),
                  routing_number: Type.String({
                    description:
                      "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                  }),
                  transfer_id: Type.String({ description: '' }),
                },
                {
                  description:
                    'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
                  examples: [
                    {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                  ],
                },
              ),
              Type.Null(),
            ]),
            wire_transfer_rejection: Type.Union([
              Type.Object(
                { transfer_id: Type.String({ description: '' }) },
                {
                  description:
                    'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                  examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
                },
              ),
              Type.Null(),
            ]),
          },
          {
            description:
              'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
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
          },
        ),
        type: Type.Literal('transaction', {
          description:
            "A constant representing the object's type. For this resource it will always be `transaction`.",
        }),
      },
      {
        description:
          "If the Wire Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_wire_transfer`.",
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
      },
    ),
    type: Type.Literal('inbound_wire_transfer_simulation_result', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_wire_transfer_simulation_result`.",
    }),
  },
  {
    ref: 'inbound_wire_transfer_simulation_result',
    description: 'The results of an inbound Wire Transfer simulation.',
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
  },
)

export type InboundWireTransferSimulationResult = Static<
  typeof InboundWireTransferSimulationResultSchema
>

export const LimitSchema = Type.Object(
  {
    id: Type.String({ description: 'The Limit identifier.' }),
    interval: Type.Union([
      Type.Union(
        [
          Type.Literal('transaction'),
          Type.Literal('day'),
          Type.Literal('week'),
          Type.Literal('month'),
          Type.Literal('year'),
          Type.Literal('all_time'),
        ],
        {
          description:
            'The interval for the metric. This is required if `metric` is `count` or `volume`.',
        },
      ),
      Type.Null(),
    ]),
    metric: Type.Union([Type.Literal('count'), Type.Literal('volume')], {
      description: 'The metric for the Limit.',
    }),
    model_id: Type.String({
      description: 'The identifier of the Account Number, Account, or Card the Limit applies to.',
    }),
    model_type: Type.Union(
      [Type.Literal('account'), Type.Literal('account_number'), Type.Literal('card')],
      { description: 'The type of the model you wish to associate the Limit with.' },
    ),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: 'The current status of the Limit.',
    }),
    type: Type.Literal('limit', {
      description:
        "A constant representing the object's type. For this resource it will always be `limit`.",
    }),
    value: Type.Integer({ description: 'The value to evaluate the Limit against.' }),
  },
  {
    ref: 'limit',
    description:
      'You can set limits at the Account, Account Number, or Card level. Limits applied to Accounts will apply to all Account Numbers and Cards in the Account. You can specify any number of Limits and they will all be applied to inbound debits and card authorizations. Volume and count Limits are designed to prevent unauthorized debits.',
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
  },
)

export type Limit = Static<typeof LimitSchema>

export const LimitListSchema = Type.Object(
  {
    data: Type.Array(LimitSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'limit_list',
    description: 'A list of Limit objects',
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
  },
)

export type LimitList = Static<typeof LimitListSchema>

export const OauthConnectionSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the OAuth Connection was created.',
    }),
    group_id: Type.String({
      description: 'The identifier of the Group that has authorized your OAuth application.',
    }),
    id: Type.String({ description: "The OAuth Connection's identifier." }),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: 'Whether the connection is active.',
    }),
    type: Type.Literal('oauth_connection', {
      description:
        "A constant representing the object's type. For this resource it will always be `oauth_connection`.",
    }),
  },
  {
    ref: 'oauth_connection',
    description:
      'When a user authorizes your OAuth application, an OAuth Connection object is created.',
    examples: [
      {
        created_at: '2020-01-31T23:59:59Z',
        group_id: 'group_1g4mhziu6kvrs3vz35um',
        id: 'connection_dauknoksyr4wilz4e6my',
        status: 'active',
        type: 'oauth_connection',
      },
    ],
  },
)

export type OauthConnection = Static<typeof OauthConnectionSchema>

export const OauthConnectionListSchema = Type.Object(
  {
    data: Type.Array(OauthConnectionSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'oauth_connection_list',
    description: 'A list of OAuth Connection objects',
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
  },
)

export type OauthConnectionList = Static<typeof OauthConnectionListSchema>

export const PendingTransactionSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier for the account this Pending Transaction belongs to.',
    }),
    amount: Type.Integer({
      description:
        'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
    }),
    currency: Type.Union(
      [
        Type.Literal('CAD'),
        Type.Literal('CHF'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('JPY'),
        Type.Literal('USD'),
      ],
      {
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
      },
    ),
    description: Type.String({
      description:
        'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
    }),
    id: Type.String({ description: 'The Pending Transaction identifier.' }),
    route_id: Type.Union([
      Type.String({
        description:
          'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
      }),
      Type.Null(),
    ]),
    route_type: Type.Union([
      Type.String({ description: 'The type of the route this Pending Transaction came through.' }),
      Type.Null(),
    ]),
    source: Type.Object(
      {
        account_transfer_instruction: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                },
              ),
              transfer_id: Type.String({
                description:
                  'The identifier of the Account Transfer that led to this Pending Transaction.',
              }),
            },
            {
              description:
                'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
              examples: [
                {
                  amount: 100,
                  currency: 'USD',
                  transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        ach_transfer_instruction: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              transfer_id: Type.String({
                description:
                  'The identifier of the ACH Transfer that led to this Pending Transaction.',
              }),
            },
            {
              description:
                'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
              examples: [{ amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' }],
            },
          ),
          Type.Null(),
        ]),
        card_authorization: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                },
              ),
              digital_wallet_token_id: Type.Union([
                Type.String({
                  description:
                    'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                }),
                Type.Null(),
              ]),
              merchant_acceptor_id: Type.String({
                description:
                  'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
              }),
              merchant_category_code: Type.Union([
                Type.String({
                  description:
                    'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                }),
                Type.Null(),
              ]),
              merchant_city: Type.Union([
                Type.String({ description: 'The city the merchant resides in.' }),
                Type.Null(),
              ]),
              merchant_country: Type.Union([
                Type.String({ description: 'The country the merchant resides in.' }),
                Type.Null(),
              ]),
              merchant_descriptor: Type.String({
                description:
                  'The merchant descriptor of the merchant the card is transacting with.',
              }),
              network: Type.Literal('visa', {
                description: 'The payment network used to process this card authorization',
              }),
              network_details: Type.Object(
                {
                  visa: Type.Object(
                    {
                      electronic_commerce_indicator: Type.Union([
                        Type.Union(
                          [
                            Type.Literal('mail_phone_order'),
                            Type.Literal('recurring'),
                            Type.Literal('installment'),
                            Type.Literal('unknown_mail_phone_order'),
                            Type.Literal('secure_electronic_commerce'),
                            Type.Literal(
                              'non_authenticated_security_transaction_at_3ds_capable_merchant',
                            ),
                            Type.Literal('non_authenticated_security_transaction'),
                            Type.Literal('non_secure_transaction'),
                          ],
                          {
                            description:
                              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                          },
                        ),
                        Type.Null(),
                      ]),
                      point_of_service_entry_mode: Type.Union([
                        Type.Union(
                          [
                            Type.Literal('manual'),
                            Type.Literal('magnetic_stripe_no_cvv'),
                            Type.Literal('optical_code'),
                            Type.Literal('integrated_circuit_card'),
                            Type.Literal('contactless'),
                            Type.Literal('credential_on_file'),
                            Type.Literal('magnetic_stripe'),
                            Type.Literal('contactless_magnetic_stripe'),
                            Type.Literal('integrated_circuit_card_no_cvv'),
                          ],
                          {
                            description:
                              "The method used to enter the cardholder's primary account number and card expiration date",
                          },
                        ),
                        Type.Null(),
                      ]),
                    },
                    { description: 'Fields specific to the `visa` network' },
                  ),
                },
                { description: 'Fields specific to the `network`' },
              ),
              real_time_decision_id: Type.Union([
                Type.String({
                  description:
                    'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                }),
                Type.Null(),
              ]),
            },
            {
              description:
                'A Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_authorization`.',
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
            },
          ),
          Type.Null(),
        ]),
        card_route_authorization: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                },
              ),
              merchant_acceptor_id: Type.String({ description: '' }),
              merchant_category_code: Type.String({ description: '' }),
              merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
              merchant_country: Type.String({ description: '' }),
              merchant_descriptor: Type.String({ description: '' }),
              merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
            },
            {
              description:
                'A Deprecated Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_route_authorization`.',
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
            },
          ),
          Type.Null(),
        ]),
        category: Type.Union(
          [
            Type.Literal('account_transfer_instruction'),
            Type.Literal('ach_transfer_instruction'),
            Type.Literal('card_authorization'),
            Type.Literal('check_deposit_instruction'),
            Type.Literal('check_transfer_instruction'),
            Type.Literal('inbound_funds_hold'),
            Type.Literal('card_route_authorization'),
            Type.Literal('real_time_payments_transfer_instruction'),
            Type.Literal('wire_drawdown_payment_instruction'),
            Type.Literal('wire_transfer_instruction'),
            Type.Literal('other'),
          ],
          {
            description:
              'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          },
        ),
        check_deposit_instruction: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              back_image_file_id: Type.Union([
                Type.String({
                  description:
                    'The identifier of the File containing the image of the back of the check that was deposited.',
                }),
                Type.Null(),
              ]),
              check_deposit_id: Type.Union([
                Type.String({ description: 'The identifier of the Check Deposit.' }),
                Type.Null(),
              ]),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                },
              ),
              front_image_file_id: Type.String({
                description:
                  'The identifier of the File containing the image of the front of the check that was deposited.',
              }),
            },
            {
              description:
                'A Check Deposit Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_instruction`.',
              examples: [
                {
                  amount: 100,
                  back_image_file_id: 'file_26khfk98mzfz90a11oqx',
                  check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                  currency: 'USD',
                  front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        check_transfer_instruction: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                },
              ),
              transfer_id: Type.String({
                description:
                  'The identifier of the Check Transfer that led to this Pending Transaction.',
              }),
            },
            {
              description:
                'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
              examples: [
                { amount: 100, currency: 'USD', transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
              ],
            },
          ),
          Type.Null(),
        ]),
        inbound_funds_hold: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
              }),
              automatically_releases_at: Type.String({
                format: 'date-time',
                description:
                  'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
                },
              ),
              held_transaction_id: Type.Union([
                Type.String({
                  description: 'The ID of the Transaction for which funds were held.',
                }),
                Type.Null(),
              ]),
              released_at: Type.Union([
                Type.String({
                  format: 'date-time',
                  description: 'When the hold was released (if it has been released).',
                }),
                Type.Null(),
              ]),
              status: Type.Union([Type.Literal('held'), Type.Literal('complete')], {
                description: 'The status of the hold.',
              }),
            },
            {
              description:
                'A Inbound Funds Hold object. This field will be present in the JSON response if and only if `category` is equal to `inbound_funds_hold`.',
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
            },
          ),
          Type.Null(),
        ]),
        wire_drawdown_payment_instruction: Type.Union([
          Type.Object(
            {
              account_number: Type.String({ description: '' }),
              amount: Type.Integer({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              message_to_recipient: Type.String({ description: '' }),
              routing_number: Type.String({ description: '' }),
            },
            {
              description:
                'A Wire Drawdown Payment Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_instruction`.',
              examples: [
                {
                  account_number: '987654321',
                  amount: 100,
                  message_to_recipient: 'HELLO',
                  routing_number: '101050001',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        wire_transfer_instruction: Type.Union([
          Type.Object(
            {
              account_number: Type.String({ description: '' }),
              amount: Type.Integer({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              message_to_recipient: Type.String({ description: '' }),
              routing_number: Type.String({ description: '' }),
              transfer_id: Type.String({ description: '' }),
            },
            {
              description:
                'A Wire Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_instruction`.',
              examples: [
                {
                  account_number: '987654321',
                  amount: 100,
                  message_to_recipient: 'HELLO',
                  routing_number: '101050001',
                  transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
      },
      {
        description:
          "This is an object giving more details on the network-level event that caused the Pending Transaction. For example, for a card transaction this lists the merchant's industry and location.",
        examples: [
          {
            ach_transfer_instruction: {
              amount: 100,
              transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
            },
            category: 'ach_transfer_instruction',
          },
        ],
      },
    ),
    status: Type.Union([Type.Literal('pending'), Type.Literal('complete')], {
      description:
        'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
    }),
    type: Type.Literal('pending_transaction', {
      description:
        "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
    }),
  },
  {
    ref: 'pending_transaction',
    description:
      'Pending Transactions are potential future additions and removals of money from your bank account.',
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
  },
)

export type PendingTransaction = Static<typeof PendingTransactionSchema>

export const PendingTransactionListSchema = Type.Object(
  {
    data: Type.Array(PendingTransactionSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'pending_transaction_list',
    description: 'A list of Pending Transaction objects',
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
  },
)

export type PendingTransactionList = Static<typeof PendingTransactionListSchema>

export const RealTimeDecisionSchema = Type.Object(
  {
    card_authorization: Type.Union([
      Type.Object(
        {
          account_id: Type.String({
            description: 'The identifier of the Account the authorization will debit.',
          }),
          card_id: Type.String({
            description: 'The identifier of the Card that is being authorized.',
          }),
          decision: Type.Union([
            Type.Union([Type.Literal('approve'), Type.Literal('decline')], {
              description: 'Whether or not the authorization was approved.',
            }),
            Type.Null(),
          ]),
          merchant_acceptor_id: Type.String({
            description:
              'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
          }),
          merchant_category_code: Type.Union([
            Type.String({
              description:
                'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            }),
            Type.Null(),
          ]),
          merchant_city: Type.Union([
            Type.String({ description: 'The city the merchant resides in.' }),
            Type.Null(),
          ]),
          merchant_country: Type.Union([
            Type.String({ description: 'The country the merchant resides in.' }),
            Type.Null(),
          ]),
          merchant_descriptor: Type.String({
            description: 'The merchant descriptor of the merchant the card is transacting with.',
          }),
          network: Type.Literal('visa', {
            description: 'The payment network used to process this card authorization',
          }),
          network_details: Type.Object(
            {
              visa: Type.Object(
                {
                  electronic_commerce_indicator: Type.Union([
                    Type.Union(
                      [
                        Type.Literal('mail_phone_order'),
                        Type.Literal('recurring'),
                        Type.Literal('installment'),
                        Type.Literal('unknown_mail_phone_order'),
                        Type.Literal('secure_electronic_commerce'),
                        Type.Literal(
                          'non_authenticated_security_transaction_at_3ds_capable_merchant',
                        ),
                        Type.Literal('non_authenticated_security_transaction'),
                        Type.Literal('non_secure_transaction'),
                      ],
                      {
                        description:
                          "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                      },
                    ),
                    Type.Null(),
                  ]),
                  point_of_service_entry_mode: Type.Union([
                    Type.Union(
                      [
                        Type.Literal('manual'),
                        Type.Literal('magnetic_stripe_no_cvv'),
                        Type.Literal('optical_code'),
                        Type.Literal('integrated_circuit_card'),
                        Type.Literal('contactless'),
                        Type.Literal('credential_on_file'),
                        Type.Literal('magnetic_stripe'),
                        Type.Literal('contactless_magnetic_stripe'),
                        Type.Literal('integrated_circuit_card_no_cvv'),
                      ],
                      {
                        description:
                          "The method used to enter the cardholder's primary account number and card expiration date",
                      },
                    ),
                    Type.Null(),
                  ]),
                },
                { description: 'Fields specific to the `visa` network' },
              ),
            },
            { description: 'Fields specific to the `network`' },
          ),
          presentment_amount: Type.Integer({
            description:
              'The amount of the attempted authorization in the currency the card user sees at the time of purchase, in the minor unit of that currency. For dollars, for example, this is cents.',
          }),
          presentment_currency: Type.String({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the user sees at the time of purchase.',
          }),
          settlement_amount: Type.Integer({
            description:
              'The amount of the attempted authorization in the currency it will be settled in. This currency is the same as that of the Account the card belongs to.',
          }),
          settlement_currency: Type.String({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the transaction will be settled in.',
          }),
        },
        { description: 'Fields related to a card authorization.' },
      ),
      Type.Null(),
    ]),
    category: Type.Union(
      [
        Type.Literal('card_authorization_requested'),
        Type.Literal('digital_wallet_token_requested'),
        Type.Literal('digital_wallet_authentication_requested'),
      ],
      { description: 'The category of the Real-Time Decision.' },
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Real-Time Decision was created.',
    }),
    digital_wallet_authentication: Type.Union([
      Type.Object(
        {
          card_id: Type.String({
            description: 'The identifier of the Card that is being tokenized.',
          }),
          channel: Type.Union([Type.Literal('sms'), Type.Literal('email')], {
            description: 'The channel to send the card user their one-time passcode.',
          }),
          digital_wallet: Type.Union([Type.Literal('apple_pay'), Type.Literal('google_pay')], {
            description: 'The digital wallet app being used.',
          }),
          email: Type.Union([
            Type.String({
              description:
                'The email to send the one-time passcode to if `channel` is equal to `email`.',
            }),
            Type.Null(),
          ]),
          one_time_passcode: Type.String({
            description: 'The one-time passcode to send the card user.',
          }),
          phone: Type.Union([
            Type.String({
              description:
                'The phone number to send the one-time passcode to if `channel` is equal to `sms`.',
            }),
            Type.Null(),
          ]),
          result: Type.Union([
            Type.Union([Type.Literal('success'), Type.Literal('failure')], {
              description: 'Whether your application successfully delivered the one-time passcode.',
            }),
            Type.Null(),
          ]),
        },
        { description: 'Fields related to a digital wallet authentication attempt.' },
      ),
      Type.Null(),
    ]),
    digital_wallet_token: Type.Union([
      Type.Object(
        {
          card_id: Type.String({
            description: 'The identifier of the Card that is being tokenized.',
          }),
          card_profile_id: Type.Union([
            Type.String({
              description:
                'The identifier of the Card Profile that was set via the real time decision. This will be null until the real time decision is responded to or if the real time decision did not set a card profile.',
            }),
            Type.Null(),
          ]),
          decision: Type.Union([
            Type.Union([Type.Literal('approve'), Type.Literal('decline')], {
              description:
                'Whether or not the provisioning request was approved. This will be null until the real time decision is responded to.',
            }),
            Type.Null(),
          ]),
          digital_wallet: Type.Union([Type.Literal('apple_pay'), Type.Literal('google_pay')], {
            description: 'The digital wallet app being used.',
          }),
        },
        { description: 'Fields related to a digital wallet token provisioning attempt.' },
      ),
      Type.Null(),
    ]),
    id: Type.String({ description: 'The Real-Time Decision identifier.' }),
    status: Type.Union(
      [Type.Literal('pending'), Type.Literal('responded'), Type.Literal('timed_out')],
      { description: 'The status of the Real-Time Decision.' },
    ),
    timeout_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which your application can no longer respond to the Real-Time Decision.',
    }),
    type: Type.Literal('real_time_decision', {
      description:
        "A constant representing the object's type. For this resource it will always be `real_time_decision`.",
    }),
  },
  {
    ref: 'real_time_decision',
    description:
      "Real Time Decisions are created when your application needs to take action in real-time to some event such as a card authorization. Real time decisions are currently in beta; please contact support@increase.com if you're interested in trying them out!",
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
  },
)

export type RealTimeDecision = Static<typeof RealTimeDecisionSchema>

export const ReturnASandboxAchTransferParametersSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('insufficient_fund'),
          Type.Literal('no_account'),
          Type.Literal('account_closed'),
          Type.Literal('invalid_account_number_structure'),
          Type.Literal('account_frozen_entry_returned_per_ofac_instruction'),
          Type.Literal('credit_entry_refused_by_receiver'),
          Type.Literal('unauthorized_debit_to_consumer_account_using_corporate_sec_code'),
          Type.Literal('corporate_customer_advised_not_authorized'),
          Type.Literal('payment_stopped'),
          Type.Literal('non_transaction_account'),
          Type.Literal('uncollected_funds'),
          Type.Literal('routing_number_check_digit_error'),
          Type.Literal('customer_advised_unauthorized_improper_ineligible_or_incomplete'),
          Type.Literal('amount_field_error'),
          Type.Literal('authorization_revoked_by_customer'),
          Type.Literal('invalid_ach_routing_number'),
          Type.Literal('file_record_edit_criteria'),
          Type.Literal('enr_invalid_individual_name'),
          Type.Literal('returned_per_odfi_request'),
          Type.Literal('addenda_error'),
          Type.Literal('limited_participation_dfi'),
          Type.Literal('incorrectly_coded_outbound_international_payment'),
          Type.Literal('other'),
        ],
        {
          description:
            'The reason why the Federal Reserve or destination bank returned this transfer. Defaults to `no_account`.',
        },
      ),
    ),
  },
  { ref: 'return_a_sandbox_ach_transfer_parameters', examples: [{}] },
)

export type ReturnASandboxAchTransferParameters = Static<
  typeof ReturnASandboxAchTransferParametersSchema
>

export const RoutingNumberSchema = Type.Object(
  {
    ach_transfers: Type.Union([Type.Literal('supported'), Type.Literal('not_supported')], {
      description: "This routing number's support for ACH Transfers.",
    }),
    name: Type.String({
      description: 'The name of the financial institution belonging to a routing number.',
    }),
    real_time_payments_transfers: Type.Union(
      [Type.Literal('supported'), Type.Literal('not_supported')],
      { description: "This routing number's support for Real Time Payments Transfers." },
    ),
    routing_number: Type.String({ description: 'The nine digit routing number identifier.' }),
    type: Type.Literal('routing_number', {
      description:
        "A constant representing the object's type. For this resource it will always be `routing_number`.",
    }),
    wire_transfers: Type.Union([Type.Literal('supported'), Type.Literal('not_supported')], {
      description: "This routing number's support for Wire Transfers.",
    }),
  },
  {
    ref: 'routing_number',
    description: 'Routing numbers are used to identify your bank in a financial transaction.',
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
  },
)

export type RoutingNumber = Static<typeof RoutingNumberSchema>

export const RoutingNumberListSchema = Type.Object(
  {
    data: Type.Array(RoutingNumberSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'routing_number_list',
    description: 'A list of Routing Number objects',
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
  },
)

export type RoutingNumberList = Static<typeof RoutingNumberListSchema>

export const SimulateARealTimePaymentsTransferToYourAccountParametersSchema = Type.Object(
  {
    account_number_id: Type.String({
      description:
        'The identifier of the Account Number the inbound Real Time Payments Transfer is for.',
    }),
    amount: Type.Integer({
      minimum: 1,
      description: 'The transfer amount in USD cents. Must be positive.',
    }),
    debtor_account_number: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'The account number of the account that sent the transfer.',
      }),
    ),
    debtor_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'The name provided by the sender of the transfer.',
      }),
    ),
    debtor_routing_number: Type.Optional(
      Type.String({
        minLength: 9,
        maxLength: 9,
        description: 'The routing number of the account that sent the transfer.',
      }),
    ),
    remittance_information: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 140,
        description: 'Additional information included with the transfer.',
      }),
    ),
    request_for_payment_id: Type.Optional(
      Type.String({
        description:
          'The identifier of a pending Request for Payment that this transfer will fulfill.',
      }),
    ),
  },
  {
    ref: 'simulate_a_real_time_payments_transfer_to_your_account_parameters',
    examples: [
      {
        account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
        amount: 1000,
        request_for_payment_id: 'real_time_payments_request_for_payment_28kcliz1oevcnqyn9qp7',
      },
    ],
  },
)

export type SimulateARealTimePaymentsTransferToYourAccountParameters = Static<
  typeof SimulateARealTimePaymentsTransferToYourAccountParametersSchema
>

export const SimulateARefundOnACardParametersSchema = Type.Object(
  {
    transaction_id: Type.String({
      description:
        "The identifier for the Transaction to refund. The Transaction's source must have a category of card_settlement.",
    }),
  },
  {
    ref: 'simulate_a_refund_on_a_card_parameters',
    examples: [{ transaction_id: 'transaction_uyrp7fld2ium70oa7oi' }],
  },
)

export type SimulateARefundOnACardParameters = Static<typeof SimulateARefundOnACardParametersSchema>

export const SimulateATaxDocumentBeingCreatedParametersSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier of the Account the tax document is for.',
    }),
  },
  {
    ref: 'simulate_a_tax_document_being_created_parameters',
    examples: [{ account_id: 'account_in71c4amph0vgo2qllky' }],
  },
)

export type SimulateATaxDocumentBeingCreatedParameters = Static<
  typeof SimulateATaxDocumentBeingCreatedParametersSchema
>

export const SimulateAWireTransferToYourAccountParametersSchema = Type.Object(
  {
    account_number_id: Type.String({
      description: 'The identifier of the Account Number the inbound Wire Transfer is for.',
    }),
    amount: Type.Integer({
      minimum: 1,
      description: 'The transfer amount in cents. Must be positive.',
    }),
    beneficiary_address_line1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set beneficiary_address_line1 in production. You can simulate any value here.',
      }),
    ),
    beneficiary_address_line2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set beneficiary_address_line2 in production. You can simulate any value here.',
      }),
    ),
    beneficiary_address_line3: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set beneficiary_address_line3 in production. You can simulate any value here.',
      }),
    ),
    beneficiary_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set beneficiary_name in production. You can simulate any value here.',
      }),
    ),
    beneficiary_reference: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set beneficiary_reference in production. You can simulate any value here.',
      }),
    ),
    originator_address_line1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_address_line1 in production. You can simulate any value here.',
      }),
    ),
    originator_address_line2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_address_line2 in production. You can simulate any value here.',
      }),
    ),
    originator_address_line3: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_address_line3 in production. You can simulate any value here.',
      }),
    ),
    originator_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_name in production. You can simulate any value here.',
      }),
    ),
    originator_to_beneficiary_information_line1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_to_beneficiary_information_line1 in production. You can simulate any value here.',
      }),
    ),
    originator_to_beneficiary_information_line2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_to_beneficiary_information_line2 in production. You can simulate any value here.',
      }),
    ),
    originator_to_beneficiary_information_line3: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_to_beneficiary_information_line3 in production. You can simulate any value here.',
      }),
    ),
    originator_to_beneficiary_information_line4: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_to_beneficiary_information_line4 in production. You can simulate any value here.',
      }),
    ),
  },
  {
    ref: 'simulate_a_wire_transfer_to_your_account_parameters',
    examples: [{ account_number_id: 'account_number_v18nkfqm6afpsrvy82b2', amount: 1000 }],
  },
)

export type SimulateAWireTransferToYourAccountParameters = Static<
  typeof SimulateAWireTransferToYourAccountParametersSchema
>

export const SimulateAnAccountStatementBeingCreatedParametersSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The identifier of the Account the statement is for.' }),
  },
  {
    ref: 'simulate_an_account_statement_being_created_parameters',
    examples: [{ account_id: 'account_in71c4amph0vgo2qllky' }],
  },
)

export type SimulateAnAccountStatementBeingCreatedParameters = Static<
  typeof SimulateAnAccountStatementBeingCreatedParametersSchema
>

export const SimulateAnAchTransferToYourAccountParametersSchema = Type.Object(
  {
    account_number_id: Type.String({
      description: 'The identifier of the Account Number the inbound ACH Transfer is for.',
    }),
    amount: Type.Integer({
      description:
        'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
    }),
    company_descriptive_date: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 6,
        description: 'The description of the date of the transfer.',
      }),
    ),
    company_discretionary_data: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 20,
        description: 'Data associated with the transfer set by the sender.',
      }),
    ),
    company_entry_description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 10,
        description: 'The description of the transfer set by the sender.',
      }),
    ),
    company_id: Type.Optional(
      Type.String({ minLength: 1, maxLength: 15, description: "The sender's company id." }),
    ),
    company_name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 16, description: 'The name of the sender.' }),
    ),
  },
  {
    ref: 'simulate_an_ach_transfer_to_your_account_parameters',
    examples: [{ account_number_id: 'account_number_v18nkfqm6afpsrvy82b2', amount: 1000 }],
  },
)

export type SimulateAnAchTransferToYourAccountParameters = Static<
  typeof SimulateAnAchTransferToYourAccountParametersSchema
>

export const SimulateAnAuthorizationOnACardParametersSchema = Type.Object(
  {
    amount: Type.Integer({
      minimum: 1,
      maximum: 1000000000,
      description: 'The authorization amount in cents.',
    }),
    card_id: Type.Optional(
      Type.String({ description: 'The identifier of the Card to be authorized.' }),
    ),
    digital_wallet_token_id: Type.Optional(
      Type.String({ description: 'The identifier of the Digital Wallet Token to be authorized.' }),
    ),
  },
  {
    ref: 'simulate_an_authorization_on_a_card_parameters',
    examples: [{ amount: 1000, card_id: 'card_oubs0hwk5rn6knuecxg2' }],
  },
)

export type SimulateAnAuthorizationOnACardParameters = Static<
  typeof SimulateAnAuthorizationOnACardParametersSchema
>

export const SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema = Type.Object(
  {
    amount: Type.Integer({ minimum: 0, description: 'The amount being requested in cents.' }),
    beneficiary_account_number: Type.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's beneficiary's account number.",
    }),
    beneficiary_address_line1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 1 of the drawdown request's beneficiary's address.",
      }),
    ),
    beneficiary_address_line2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 2 of the drawdown request's beneficiary's address.",
      }),
    ),
    beneficiary_address_line3: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 3 of the drawdown request's beneficiary's address.",
      }),
    ),
    beneficiary_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "The drawdown request's beneficiary's name.",
      }),
    ),
    beneficiary_routing_number: Type.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's beneficiary's routing number.",
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 200,
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
    }),
    message_to_recipient: Type.String({
      minLength: 1,
      maxLength: 140,
      description: "A message from the drawdown request's originator.",
    }),
    originator_account_number: Type.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's originator's account number.",
    }),
    originator_address_line1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 1 of the drawdown request's originator's address.",
      }),
    ),
    originator_address_line2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 2 of the drawdown request's originator's address.",
      }),
    ),
    originator_address_line3: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 3 of the drawdown request's originator's address.",
      }),
    ),
    originator_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: "The drawdown request's originator's name.",
      }),
    ),
    originator_routing_number: Type.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's originator's routing number.",
    }),
    originator_to_beneficiary_information_line1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    ),
    originator_to_beneficiary_information_line2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    ),
    originator_to_beneficiary_information_line3: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    ),
    originator_to_beneficiary_information_line4: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    ),
    recipient_account_number_id: Type.String({
      description:
        'The Account Number to which the recipient of this request is being requested to send funds from.',
    }),
  },
  {
    ref: 'simulate_an_inbound_wire_drawdown_request_being_created_parameters',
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
  },
)

export type SimulateAnInboundWireDrawdownRequestBeingCreatedParameters = Static<
  typeof SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema
>

export const SimulateDigitalWalletProvisioningForACardParametersSchema = Type.Object(
  { card_id: Type.String({ description: 'The identifier of the Card to be authorized.' }) },
  {
    ref: 'simulate_digital_wallet_provisioning_for_a_card_parameters',
    examples: [{ card_id: 'card_oubs0hwk5rn6knuecxg2' }],
  },
)

export type SimulateDigitalWalletProvisioningForACardParameters = Static<
  typeof SimulateDigitalWalletProvisioningForACardParametersSchema
>

export const SimulateSettlingACardAuthorizationParametersSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The amount to be settled. This defaults to the amount of the Pending Transaction being settled.',
      }),
    ),
    card_id: Type.String({ description: 'The identifier of the Card to create a settlement on.' }),
    pending_transaction_id: Type.String({
      description:
        'The identifier of the Pending Transaction for the Card Authorization you wish to settle.',
    }),
  },
  {
    ref: 'simulate_settling_a_card_authorization_parameters',
    examples: [
      {
        card_id: 'card_oubs0hwk5rn6knuecxg2',
        pending_transaction_id: 'pending_transaction_k1sfetcau2qbvjbzgju4',
      },
    ],
  },
)

export type SimulateSettlingACardAuthorizationParameters = Static<
  typeof SimulateSettlingACardAuthorizationParametersSchema
>

export const SimulatesAdvancingTheStateOfACardDisputeParametersSchema = Type.Object(
  {
    explanation: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'Why the dispute was rejected. Not required for accepting disputes.',
      }),
    ),
    status: Type.Union([Type.Literal('accepted'), Type.Literal('rejected')], {
      description: 'The status to move the dispute to.',
    }),
  },
  {
    ref: 'simulates_advancing_the_state_of_a_card_dispute_parameters',
    examples: [{ explanation: 'This was a valid recurring transaction', status: 'rejected' }],
  },
)

export type SimulatesAdvancingTheStateOfACardDisputeParameters = Static<
  typeof SimulatesAdvancingTheStateOfACardDisputeParametersSchema
>

export const TransactionSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The identifier for the Account the Transaction belongs to.',
    }),
    amount: Type.Integer({
      description:
        'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
    }),
    currency: Type.Union(
      [
        Type.Literal('CAD'),
        Type.Literal('CHF'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('JPY'),
        Type.Literal('USD'),
      ],
      {
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
      },
    ),
    description: Type.String({
      description:
        'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
    }),
    id: Type.String({ description: 'The Transaction identifier.' }),
    route_id: Type.Union([
      Type.String({
        description:
          'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
      }),
      Type.Null(),
    ]),
    route_type: Type.Union([
      Type.String({ description: 'The type of the route this Transaction came through.' }),
      Type.Null(),
    ]),
    source: Type.Object(
      {
        account_transfer_intention: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                },
              ),
              description: Type.String({
                description: 'The description you chose to give the transfer.',
              }),
              destination_account_id: Type.String({
                description:
                  'The identifier of the Account to where the Account Transfer was sent.',
              }),
              source_account_id: Type.String({
                description:
                  'The identifier of the Account from where the Account Transfer was sent.',
              }),
              transfer_id: Type.String({
                description:
                  'The identifier of the Account Transfer that led to this Pending Transaction.',
              }),
            },
            {
              description:
                'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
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
            },
          ),
          Type.Null(),
        ]),
        ach_check_conversion: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              file_id: Type.String({
                description:
                  'The identifier of the File containing an image of the returned check.',
              }),
            },
            {
              description:
                'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
              examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
            },
          ),
          Type.Null(),
        ]),
        ach_check_conversion_return: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              return_reason_code: Type.String({ description: 'Why the transfer was returned.' }),
            },
            {
              description:
                'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
              examples: [{ amount: 100, return_reason_code: '' }],
            },
          ),
          Type.Null(),
        ]),
        ach_transfer_intention: Type.Union([
          Type.Object(
            {
              account_number: Type.String({ description: '' }),
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              routing_number: Type.String({ description: '' }),
              statement_descriptor: Type.String({ description: '' }),
              transfer_id: Type.String({
                description: 'The identifier of the ACH Transfer that led to this Transaction.',
              }),
            },
            {
              description:
                'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
              examples: [
                {
                  account_number: '987654321',
                  amount: 100,
                  routing_number: '101050001',
                  statement_descriptor: 'Frederick S. Holmes',
                  transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        ach_transfer_rejection: Type.Union([
          Type.Object(
            {
              transfer_id: Type.String({
                description: 'The identifier of the ACH Transfer that led to this Transaction.',
              }),
            },
            {
              description:
                'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
              examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
            },
          ),
          Type.Null(),
        ]),
        ach_transfer_return: Type.Union([
          Type.Object(
            {
              created_at: Type.String({
                format: 'date-time',
                description:
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
              }),
              return_reason_code: Type.Union(
                [
                  Type.Literal('insufficient_fund'),
                  Type.Literal('no_account'),
                  Type.Literal('account_closed'),
                  Type.Literal('invalid_account_number_structure'),
                  Type.Literal('account_frozen_entry_returned_per_ofac_instruction'),
                  Type.Literal('credit_entry_refused_by_receiver'),
                  Type.Literal('unauthorized_debit_to_consumer_account_using_corporate_sec_code'),
                  Type.Literal('corporate_customer_advised_not_authorized'),
                  Type.Literal('payment_stopped'),
                  Type.Literal('non_transaction_account'),
                  Type.Literal('uncollected_funds'),
                  Type.Literal('routing_number_check_digit_error'),
                  Type.Literal('customer_advised_unauthorized_improper_ineligible_or_incomplete'),
                  Type.Literal('amount_field_error'),
                  Type.Literal('authorization_revoked_by_customer'),
                  Type.Literal('invalid_ach_routing_number'),
                  Type.Literal('file_record_edit_criteria'),
                  Type.Literal('enr_invalid_individual_name'),
                  Type.Literal('returned_per_odfi_request'),
                  Type.Literal('addenda_error'),
                  Type.Literal('limited_participation_dfi'),
                  Type.Literal('incorrectly_coded_outbound_international_payment'),
                  Type.Literal('other'),
                ],
                { description: 'Why the ACH Transfer was returned.' },
              ),
              transaction_id: Type.String({
                description: 'The identifier of the Tranasaction associated with this return.',
              }),
              transfer_id: Type.String({
                description: 'The identifier of the ACH Transfer associated with this return.',
              }),
            },
            {
              description:
                'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
              examples: [
                {
                  created_at: '2020-01-31T23:59:59Z',
                  return_reason_code: 'insufficient_fund',
                  transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        card_dispute_acceptance: Type.Union([
          Type.Object(
            {
              accepted_at: Type.String({
                format: 'date-time',
                description:
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
              }),
              card_dispute_id: Type.String({
                description: 'The identifier of the Card Dispute that was accepted.',
              }),
              transaction_id: Type.Union([
                Type.String({
                  description:
                    'The identifier of the Transaction that was created to return the disputed funds to your account.',
                }),
                Type.Null(),
              ]),
            },
            {
              description:
                'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
              examples: [
                {
                  accepted_at: '2020-01-31T23:59:59Z',
                  card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                  transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        card_refund: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              card_settlement_transaction_id: Type.Union([
                Type.String({
                  description: 'The identifier for the Transaction this refunds, if any.',
                }),
                Type.Null(),
              ]),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                },
              ),
              type: Type.Literal('card_refund', {
                description:
                  "A constant representing the object's type. For this resource it will always be `card_refund`.",
              }),
            },
            {
              description:
                'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
              examples: [
                {
                  amount: 100,
                  card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  currency: 'USD',
                  type: 'card_refund',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        card_route_refund: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                },
              ),
              merchant_acceptor_id: Type.String({ description: '' }),
              merchant_category_code: Type.Union([Type.String({ description: '' }), Type.Null()]),
              merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
              merchant_country: Type.String({ description: '' }),
              merchant_descriptor: Type.String({ description: '' }),
              merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
            },
            {
              description:
                'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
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
            },
          ),
          Type.Null(),
        ]),
        card_route_settlement: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                },
              ),
              merchant_acceptor_id: Type.String({ description: '' }),
              merchant_category_code: Type.Union([Type.String({ description: '' }), Type.Null()]),
              merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
              merchant_country: Type.Union([Type.String({ description: '' }), Type.Null()]),
              merchant_descriptor: Type.String({ description: '' }),
              merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
            },
            {
              description:
                'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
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
            },
          ),
          Type.Null(),
        ]),
        card_settlement: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                },
              ),
              merchant_category_code: Type.String({ description: '' }),
              merchant_city: Type.Union([Type.String({ description: '' }), Type.Null()]),
              merchant_country: Type.String({ description: '' }),
              merchant_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
              merchant_state: Type.Union([Type.String({ description: '' }), Type.Null()]),
              pending_transaction_id: Type.Union([
                Type.String({
                  description:
                    'The identifier of the Pending Transaction associated with this Transaction.',
                }),
                Type.Null(),
              ]),
              presentment_amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's presentment currency.",
              }),
              presentment_currency: Type.String({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
              }),
              type: Type.Literal('card_settlement', {
                description:
                  "A constant representing the object's type. For this resource it will always be `card_settlement`.",
              }),
            },
            {
              description:
                'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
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
            },
          ),
          Type.Null(),
        ]),
        category: Type.Union(
          [
            Type.Literal('account_transfer_intention'),
            Type.Literal('ach_check_conversion_return'),
            Type.Literal('ach_check_conversion'),
            Type.Literal('ach_transfer_intention'),
            Type.Literal('ach_transfer_rejection'),
            Type.Literal('ach_transfer_return'),
            Type.Literal('card_dispute_acceptance'),
            Type.Literal('card_refund'),
            Type.Literal('card_settlement'),
            Type.Literal('check_deposit_acceptance'),
            Type.Literal('check_deposit_return'),
            Type.Literal('check_transfer_intention'),
            Type.Literal('check_transfer_return'),
            Type.Literal('check_transfer_rejection'),
            Type.Literal('check_transfer_stop_payment_request'),
            Type.Literal('dispute_resolution'),
            Type.Literal('empyreal_cash_deposit'),
            Type.Literal('inbound_ach_transfer'),
            Type.Literal('inbound_ach_transfer_return_intention'),
            Type.Literal('inbound_check'),
            Type.Literal('inbound_international_ach_transfer'),
            Type.Literal('inbound_real_time_payments_transfer_confirmation'),
            Type.Literal('inbound_wire_drawdown_payment_reversal'),
            Type.Literal('inbound_wire_drawdown_payment'),
            Type.Literal('inbound_wire_reversal'),
            Type.Literal('inbound_wire_transfer'),
            Type.Literal('interest_payment'),
            Type.Literal('internal_general_ledger_transaction'),
            Type.Literal('internal_source'),
            Type.Literal('card_route_refund'),
            Type.Literal('card_route_settlement'),
            Type.Literal('real_time_payments_transfer_acknowledgement'),
            Type.Literal('sample_funds'),
            Type.Literal('wire_drawdown_payment_intention'),
            Type.Literal('wire_drawdown_payment_rejection'),
            Type.Literal('wire_transfer_intention'),
            Type.Literal('wire_transfer_rejection'),
            Type.Literal('other'),
          ],
          {
            description:
              'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          },
        ),
        check_deposit_acceptance: Type.Union([
          Type.Object(
            {
              account_number: Type.String({
                description: 'The account number printed on the check.',
              }),
              amount: Type.Integer({
                description:
                  "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              auxiliary_on_us: Type.Union([
                Type.String({
                  description:
                    'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                }),
                Type.Null(),
              ]),
              check_deposit_id: Type.String({
                description: 'The ID of the Check Deposit that was accepted.',
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                },
              ),
              routing_number: Type.String({
                description: 'The routing number printed on the check.',
              }),
              serial_number: Type.Union([
                Type.String({
                  description:
                    'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                }),
                Type.Null(),
              ]),
            },
            {
              description:
                'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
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
            },
          ),
          Type.Null(),
        ]),
        check_deposit_return: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              check_deposit_id: Type.String({
                description: 'The identifier of the Check Deposit that was returned.',
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                },
              ),
              return_reason: Type.Union(
                [
                  Type.Literal('ach_conversion_not_supported'),
                  Type.Literal('closed_account'),
                  Type.Literal('duplicate_submission'),
                  Type.Literal('insufficient_funds'),
                  Type.Literal('no_account'),
                  Type.Literal('not_authorized'),
                  Type.Literal('stale_dated'),
                  Type.Literal('stop_payment'),
                  Type.Literal('unknown_reason'),
                  Type.Literal('unmatched_details'),
                  Type.Literal('unreadable_image'),
                ],
                { description: '' },
              ),
              returned_at: Type.String({
                format: 'date-time',
                description:
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
              }),
              transaction_id: Type.String({
                description:
                  'The identifier of the transaction that reversed the original check deposit transaction.',
              }),
            },
            {
              description:
                'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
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
            },
          ),
          Type.Null(),
        ]),
        check_transfer_intention: Type.Union([
          Type.Object(
            {
              address_city: Type.String({ description: "The city of the check's destination." }),
              address_line1: Type.String({
                description: "The street address of the check's destination.",
              }),
              address_line2: Type.Union([
                Type.String({
                  description: "The second line of the address of the check's destination.",
                }),
                Type.Null(),
              ]),
              address_state: Type.String({ description: "The state of the check's destination." }),
              address_zip: Type.String({
                description: "The postal code of the check's destination.",
              }),
              amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                },
              ),
              recipient_name: Type.String({
                description: 'The name that will be printed on the check.',
              }),
              transfer_id: Type.String({
                description: 'The identifier of the Check Transfer with which this is associated.',
              }),
            },
            {
              description:
                'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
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
            },
          ),
          Type.Null(),
        ]),
        check_transfer_rejection: Type.Union([
          Type.Object(
            {
              transfer_id: Type.String({
                description: 'The identifier of the Check Transfer that led to this Transaction.',
              }),
            },
            {
              description:
                'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
              examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
            },
          ),
          Type.Null(),
        ]),
        check_transfer_return: Type.Union([
          Type.Object(
            {
              file_id: Type.Union([
                Type.String({
                  description:
                    'If available, a document with additional information about the return.',
                }),
                Type.Null(),
              ]),
              transfer_id: Type.String({
                description: 'The identifier of the returned Check Transfer.',
              }),
            },
            {
              description:
                'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
              examples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
            },
          ),
          Type.Null(),
        ]),
        check_transfer_stop_payment_request: Type.Union([
          Type.Object(
            {
              requested_at: Type.String({
                format: 'date-time',
                description: 'The time the stop-payment was requested.',
              }),
              transaction_id: Type.String({
                description: 'The transaction ID of the corresponding credit transaction.',
              }),
              transfer_id: Type.String({
                description: 'The ID of the check transfer that was stopped.',
              }),
              type: Type.Literal('check_transfer_stop_payment_request', {
                description:
                  "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
              }),
            },
            {
              description:
                'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
              examples: [
                {
                  requested_at: '2020-01-31T23:59:59Z',
                  transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                  type: 'check_transfer_stop_payment_request',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        dispute_resolution: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                },
              ),
              disputed_transaction_id: Type.String({
                description: 'The identifier of the Transaction that was disputed.',
              }),
            },
            {
              description:
                'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
              examples: [
                {
                  amount: 100,
                  currency: 'USD',
                  disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        empyreal_cash_deposit: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              bag_id: Type.String({ description: '' }),
              deposit_date: Type.String({ format: 'date-time', description: '' }),
            },
            {
              description:
                'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
              examples: [{ amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' }],
            },
          ),
          Type.Null(),
        ]),
        inbound_ach_transfer: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              originator_company_descriptive_date: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_company_discretionary_data: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_company_entry_description: Type.String({ description: '' }),
              originator_company_id: Type.String({ description: '' }),
              originator_company_name: Type.String({ description: '' }),
              receiver_id_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
              receiver_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
              trace_number: Type.String({ description: '' }),
            },
            {
              description:
                'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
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
            },
          ),
          Type.Null(),
        ]),
        inbound_check: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              check_front_image_file_id: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              check_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
              check_rear_image_file_id: Type.Union([Type.String({ description: '' }), Type.Null()]),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                },
              ),
            },
            {
              description:
                'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
              examples: [
                {
                  amount: 100,
                  check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                  check_number: '       00000123',
                  check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                  currency: 'USD',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        inbound_international_ach_transfer: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              destination_country_code: Type.String({ description: '' }),
              destination_currency_code: Type.String({ description: '' }),
              foreign_exchange_indicator: Type.String({ description: '' }),
              foreign_exchange_reference: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              foreign_exchange_reference_indicator: Type.String({ description: '' }),
              foreign_payment_amount: Type.Integer({ description: '' }),
              foreign_trace_number: Type.Union([Type.String({ description: '' }), Type.Null()]),
              international_transaction_type_code: Type.String({ description: '' }),
              originating_currency_code: Type.String({ description: '' }),
              originating_depository_financial_institution_branch_country: Type.String({
                description: '',
              }),
              originating_depository_financial_institution_id: Type.String({ description: '' }),
              originating_depository_financial_institution_id_qualifier: Type.String({
                description: '',
              }),
              originating_depository_financial_institution_name: Type.String({ description: '' }),
              originator_city: Type.String({ description: '' }),
              originator_company_entry_description: Type.String({ description: '' }),
              originator_country: Type.String({ description: '' }),
              originator_identification: Type.String({ description: '' }),
              originator_name: Type.String({ description: '' }),
              originator_postal_code: Type.Union([Type.String({ description: '' }), Type.Null()]),
              originator_state_or_province: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_street_address: Type.String({ description: '' }),
              payment_related_information: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              payment_related_information2: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              receiver_city: Type.String({ description: '' }),
              receiver_country: Type.String({ description: '' }),
              receiver_identification_number: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              receiver_postal_code: Type.Union([Type.String({ description: '' }), Type.Null()]),
              receiver_state_or_province: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              receiver_street_address: Type.String({ description: '' }),
              receiving_company_or_individual_name: Type.String({ description: '' }),
              receiving_depository_financial_institution_country: Type.String({ description: '' }),
              receiving_depository_financial_institution_id: Type.String({ description: '' }),
              receiving_depository_financial_institution_id_qualifier: Type.String({
                description: '',
              }),
              receiving_depository_financial_institution_name: Type.String({ description: '' }),
              trace_number: Type.String({ description: '' }),
            },
            {
              description:
                'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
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
            },
          ),
          Type.Null(),
        ]),
        inbound_real_time_payments_transfer_confirmation: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
              }),
              creditor_name: Type.String({
                description:
                  'The name the sender of the transfer specified as the recipient of the transfer.',
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                },
              ),
              debtor_account_number: Type.String({
                description: 'The account number of the account that sent the transfer.',
              }),
              debtor_name: Type.String({
                description: 'The name provided by the sender of the transfer.',
              }),
              debtor_routing_number: Type.String({
                description: 'The routing number of the account that sent the transfer.',
              }),
              remittance_information: Type.Union([
                Type.String({ description: 'Additional information included with the transfer.' }),
                Type.Null(),
              ]),
              transaction_identification: Type.String({
                description: 'The Real Time Payments network identification of the transfer',
              }),
            },
            {
              description:
                'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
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
            },
          ),
          Type.Null(),
        ]),
        inbound_wire_drawdown_payment: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              beneficiary_address_line1: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              beneficiary_address_line2: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              beneficiary_address_line3: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              beneficiary_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
              beneficiary_reference: Type.Union([Type.String({ description: '' }), Type.Null()]),
              description: Type.String({ description: '' }),
              input_message_accountability_data: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_address_line1: Type.Union([Type.String({ description: '' }), Type.Null()]),
              originator_address_line2: Type.Union([Type.String({ description: '' }), Type.Null()]),
              originator_address_line3: Type.Union([Type.String({ description: '' }), Type.Null()]),
              originator_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
              originator_to_beneficiary_information: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
            },
            {
              description:
                'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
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
            },
          ),
          Type.Null(),
        ]),
        inbound_wire_drawdown_payment_reversal: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({ description: 'The amount that was reversed.' }),
              description: Type.String({
                description: 'The description on the reversal message from Fedwire.',
              }),
              input_cycle_date: Type.String({
                format: 'date',
                description: 'The Fedwire cycle date for the wire reversal.',
              }),
              input_message_accountability_data: Type.String({
                description: 'The Fedwire transaction identifier.',
              }),
              input_sequence_number: Type.String({ description: 'The Fedwire sequence number.' }),
              input_source: Type.String({ description: 'The Fedwire input source identifier.' }),
              previous_message_input_cycle_date: Type.String({
                format: 'date',
                description: 'The Fedwire cycle date for the wire transfer that was reversed.',
              }),
              previous_message_input_message_accountability_data: Type.String({
                description:
                  'The Fedwire transaction identifier for the wire transfer that was reversed.',
              }),
              previous_message_input_sequence_number: Type.String({
                description: 'The Fedwire sequence number for the wire transfer that was reversed.',
              }),
              previous_message_input_source: Type.String({
                description:
                  'The Fedwire input source identifier for the wire transfer that was reversed.',
              }),
            },
            {
              description:
                'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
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
            },
          ),
          Type.Null(),
        ]),
        inbound_wire_reversal: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({ description: 'The amount that was reversed.' }),
              description: Type.String({
                description: 'The description on the reversal message from Fedwire.',
              }),
              financial_institution_to_financial_institution_information: Type.Union([
                Type.String({
                  description:
                    'Additional financial institution information included in the wire reversal.',
                }),
                Type.Null(),
              ]),
              input_cycle_date: Type.String({
                format: 'date',
                description: 'The Fedwire cycle date for the wire reversal.',
              }),
              input_message_accountability_data: Type.String({
                description: 'The Fedwire transaction identifier.',
              }),
              input_sequence_number: Type.String({ description: 'The Fedwire sequence number.' }),
              input_source: Type.String({ description: 'The Fedwire input source identifier.' }),
              previous_message_input_cycle_date: Type.String({
                format: 'date',
                description: 'The Fedwire cycle date for the wire transfer that was reversed.',
              }),
              previous_message_input_message_accountability_data: Type.String({
                description:
                  'The Fedwire transaction identifier for the wire transfer that was reversed.',
              }),
              previous_message_input_sequence_number: Type.String({
                description: 'The Fedwire sequence number for the wire transfer that was reversed.',
              }),
              previous_message_input_source: Type.String({
                description:
                  'The Fedwire input source identifier for the wire transfer that was reversed.',
              }),
              receiver_financial_institution_information: Type.Union([
                Type.String({
                  description:
                    'Information included in the wire reversal for the receiving financial institution.',
                }),
                Type.Null(),
              ]),
            },
            {
              description:
                'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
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
            },
          ),
          Type.Null(),
        ]),
        inbound_wire_transfer: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              beneficiary_address_line1: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              beneficiary_address_line2: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              beneficiary_address_line3: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              beneficiary_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
              beneficiary_reference: Type.Union([Type.String({ description: '' }), Type.Null()]),
              description: Type.String({ description: '' }),
              input_message_accountability_data: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_address_line1: Type.Union([Type.String({ description: '' }), Type.Null()]),
              originator_address_line2: Type.Union([Type.String({ description: '' }), Type.Null()]),
              originator_address_line3: Type.Union([Type.String({ description: '' }), Type.Null()]),
              originator_name: Type.Union([Type.String({ description: '' }), Type.Null()]),
              originator_to_beneficiary_information: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_to_beneficiary_information_line1: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_to_beneficiary_information_line2: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_to_beneficiary_information_line3: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
              originator_to_beneficiary_information_line4: Type.Union([
                Type.String({ description: '' }),
                Type.Null(),
              ]),
            },
            {
              description:
                'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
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
            },
          ),
          Type.Null(),
        ]),
        interest_payment: Type.Union([
          Type.Object(
            {
              accrued_on_account_id: Type.Union([
                Type.String({ description: 'The account on which the interest was accrued.' }),
                Type.Null(),
              ]),
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                },
              ),
              period_end: Type.String({
                format: 'date-time',
                description: 'The end of the period for which this transaction paid interest.',
              }),
              period_start: Type.String({
                format: 'date-time',
                description: 'The start of the period for which this transaction paid interest.',
              }),
            },
            {
              description:
                'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
              examples: [
                {
                  accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                  amount: 100,
                  currency: 'USD',
                  period_end: '2023-03-31T23:59:59Z',
                  period_start: '2023-03-01T00:00:00Z',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        internal_source: Type.Union([
          Type.Object(
            {
              amount: Type.Integer({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: Type.Union(
                [
                  Type.Literal('CAD'),
                  Type.Literal('CHF'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('JPY'),
                  Type.Literal('USD'),
                ],
                {
                  description:
                    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                },
              ),
              reason: Type.Union(
                [
                  Type.Literal('bank_migration'),
                  Type.Literal('cashback'),
                  Type.Literal('empyreal_adjustment'),
                  Type.Literal('error'),
                  Type.Literal('error_correction'),
                  Type.Literal('fees'),
                  Type.Literal('interest'),
                  Type.Literal('sample_funds'),
                  Type.Literal('sample_funds_return'),
                ],
                { description: '' },
              ),
            },
            {
              description:
                'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
              examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
            },
          ),
          Type.Null(),
        ]),
        sample_funds: Type.Union([
          Type.Object(
            { originator: Type.String({ description: 'Where the sample funds came from.' }) },
            {
              description:
                'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
              examples: [{ originator: 'dashboard' }],
            },
          ),
          Type.Null(),
        ]),
        wire_drawdown_payment_intention: Type.Union([
          Type.Object(
            {
              account_number: Type.String({ description: '' }),
              amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
              message_to_recipient: Type.String({ description: '' }),
              routing_number: Type.String({ description: '' }),
              transfer_id: Type.String({ description: '' }),
            },
            {
              description:
                'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
              examples: [
                {
                  account_number: '987654321',
                  amount: 100,
                  message_to_recipient: 'HELLO',
                  routing_number: '101050001',
                  transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        wire_drawdown_payment_rejection: Type.Union([
          Type.Object(
            { transfer_id: Type.String({ description: '' }) },
            {
              description:
                'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
              examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
            },
          ),
          Type.Null(),
        ]),
        wire_transfer_intention: Type.Union([
          Type.Object(
            {
              account_number: Type.String({ description: 'The destination account number.' }),
              amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
              message_to_recipient: Type.String({
                description: "The message that will show on the recipient's bank statement.",
              }),
              routing_number: Type.String({
                description:
                  "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
              }),
              transfer_id: Type.String({ description: '' }),
            },
            {
              description:
                'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
              examples: [
                {
                  account_number: '987654321',
                  amount: 100,
                  message_to_recipient: 'HELLO',
                  routing_number: '101050001',
                  transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                },
              ],
            },
          ),
          Type.Null(),
        ]),
        wire_transfer_rejection: Type.Union([
          Type.Object(
            { transfer_id: Type.String({ description: '' }) },
            {
              description:
                'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
              examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
            },
          ),
          Type.Null(),
        ]),
      },
      {
        description:
          'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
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
      },
    ),
    type: Type.Literal('transaction', {
      description:
        "A constant representing the object's type. For this resource it will always be `transaction`.",
    }),
  },
  {
    ref: 'transaction',
    description:
      "Transactions are the immutable additions and removals of money from your bank account. They're the equivalent of line items on your bank statement.",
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
  },
)

export type Transaction = Static<typeof TransactionSchema>

export const TransactionListSchema = Type.Object(
  {
    data: Type.Array(TransactionSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'transaction_list',
    description: 'A list of Transaction objects',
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
  },
)

export type TransactionList = Static<typeof TransactionListSchema>

export const UpdateACardParametersSchema = Type.Object(
  {
    billing_address: Type.Optional(
      Type.Object(
        {
          city: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The city of the billing address.',
          }),
          line1: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The first line of the billing address.',
          }),
          line2: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description: 'The second line of the billing address.',
            }),
          ),
          postal_code: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The postal code of the billing address.',
          }),
          state: Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The US state of the billing address.',
          }),
        },
        { description: "The card's updated billing address." },
      ),
    ),
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'The description you choose to give the card.',
      }),
    ),
    digital_wallet: Type.Optional(
      Type.Object(
        {
          card_profile_id: Type.Optional(
            Type.String({
              description:
                'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
            }),
          ),
          email: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description:
                'An email address that can be used to verify the cardholder via one-time passcode over email.',
            }),
          ),
          phone: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 200,
              description:
                'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
            }),
          ),
        },
        {
          description:
            'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
        },
      ),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('disabled'), Type.Literal('canceled')], {
        description: 'The status to update the Card with.',
      }),
    ),
  },
  { ref: 'update_a_card_parameters', examples: [{ description: 'New description' }] },
)

export type UpdateACardParameters = Static<typeof UpdateACardParametersSchema>

export const UpdateALimitParametersSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('inactive'), Type.Literal('active')], {
      description: 'The status to update the limit with.',
    }),
  },
  { ref: 'update_a_limit_parameters', examples: [{ status: 'inactive' }] },
)

export type UpdateALimitParameters = Static<typeof UpdateALimitParametersSchema>

export const UpdateAnAccountNumberParametersSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'The name you choose for the Account Number.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('disabled'), Type.Literal('canceled')], {
        description: 'This indicates if transfers can be made to the Account Number.',
      }),
    ),
  },
  { ref: 'update_an_account_number_parameters', examples: [{ status: 'disabled' }] },
)

export type UpdateAnAccountNumberParameters = Static<typeof UpdateAnAccountNumberParametersSchema>

export const UpdateAnAccountParametersSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 200, description: 'The new name of the Account.' }),
    ),
  },
  { ref: 'update_an_account_parameters', examples: [{ name: 'My renamed account' }] },
)

export type UpdateAnAccountParameters = Static<typeof UpdateAnAccountParametersSchema>

export const UpdateAnEventSubscriptionParametersSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('disabled'), Type.Literal('deleted')], {
        description: 'The status to update the Event Subscription with.',
      }),
    ),
  },
  { ref: 'update_an_event_subscription_parameters', examples: [{}] },
)

export type UpdateAnEventSubscriptionParameters = Static<
  typeof UpdateAnEventSubscriptionParametersSchema
>

export const UpdateAnExternalAccountParametersSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 200,
        description: 'The description you choose to give the external account.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('archived')], {
        description: 'The status of the External Account.',
      }),
    ),
  },
  { ref: 'update_an_external_account_parameters', examples: [{ description: 'New description' }] },
)

export type UpdateAnExternalAccountParameters = Static<
  typeof UpdateAnExternalAccountParametersSchema
>

export const WireDrawdownRequestSchema = Type.Object(
  {
    account_number_id: Type.String({
      description:
        'The Account Number to which the recipient of this request is being requested to send funds.',
    }),
    amount: Type.Integer({ description: 'The amount being requested in cents.' }),
    currency: Type.String({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
    }),
    fulfillment_transaction_id: Type.Union([
      Type.String({
        description:
          'If the recipient fulfills the drawdown request by sending funds, then this will be the identifier of the corresponding Transaction.',
      }),
      Type.Null(),
    ]),
    id: Type.String({ description: 'The Wire drawdown request identifier.' }),
    message_to_recipient: Type.String({
      description: 'The message the recipient will see as part of the drawdown request.',
    }),
    recipient_account_number: Type.String({
      description: "The drawdown request's recipient's account number.",
    }),
    recipient_address_line1: Type.Union([
      Type.String({ description: "Line 1 of the drawdown request's recipient's address." }),
      Type.Null(),
    ]),
    recipient_address_line2: Type.Union([
      Type.String({ description: "Line 2 of the drawdown request's recipient's address." }),
      Type.Null(),
    ]),
    recipient_address_line3: Type.Union([
      Type.String({ description: "Line 3 of the drawdown request's recipient's address." }),
      Type.Null(),
    ]),
    recipient_name: Type.Union([
      Type.String({ description: "The drawdown request's recipient's name." }),
      Type.Null(),
    ]),
    recipient_routing_number: Type.String({
      description: "The drawdown request's recipient's routing number.",
    }),
    status: Type.Union(
      [
        Type.Literal('pending_submission'),
        Type.Literal('pending_response'),
        Type.Literal('fulfilled'),
        Type.Literal('refused'),
      ],
      { description: 'The lifecycle status of the drawdown request.' },
    ),
    submission: Type.Union([
      Type.Object(
        {
          input_message_accountability_data: Type.String({
            description:
              'The input message accountability data (IMAD) uniquely identifying the submission with Fedwire.',
          }),
        },
        {
          description:
            'After the drawdown request is submitted to Fedwire, this will contain supplemental details.',
          examples: [{ input_message_accountability_data: '20220118MMQFMP0P000003' }],
        },
      ),
      Type.Null(),
    ]),
    type: Type.Literal('wire_drawdown_request', {
      description:
        "A constant representing the object's type. For this resource it will always be `wire_drawdown_request`.",
    }),
  },
  {
    ref: 'wire_drawdown_request',
    description:
      'Wire drawdown requests enable you to request that someone else send you a wire. This feature is in beta; reach out to [support@increase.com](mailto:support@increase.com) to learn more.',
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
  },
)

export type WireDrawdownRequest = Static<typeof WireDrawdownRequestSchema>

export const WireDrawdownRequestListSchema = Type.Object(
  {
    data: Type.Array(WireDrawdownRequestSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'wire_drawdown_request_list',
    description: 'A list of Wire Drawdown Request objects',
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
  },
)

export type WireDrawdownRequestList = Static<typeof WireDrawdownRequestListSchema>

export const WireTransferSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The Account to which the transfer belongs.' }),
    account_number: Type.String({ description: 'The destination account number.' }),
    amount: Type.Integer({ description: 'The transfer amount in USD cents.' }),
    approval: Type.Union([
      Type.Object(
        {
          approved_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
          }),
        },
        {
          description:
            'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
          examples: [{ approved_at: '2020-01-31T23:59:59Z' }],
        },
      ),
      Type.Null(),
    ]),
    beneficiary_address_line1: Type.Union([
      Type.String({ description: "The beneficiary's address line 1." }),
      Type.Null(),
    ]),
    beneficiary_address_line2: Type.Union([
      Type.String({ description: "The beneficiary's address line 2." }),
      Type.Null(),
    ]),
    beneficiary_address_line3: Type.Union([
      Type.String({ description: "The beneficiary's address line 3." }),
      Type.Null(),
    ]),
    beneficiary_name: Type.Union([
      Type.String({ description: "The beneficiary's name." }),
      Type.Null(),
    ]),
    cancellation: Type.Union([
      Type.Object(
        {
          canceled_at: Type.String({
            format: 'date-time',
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
          }),
        },
        {
          description:
            'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
          examples: [{ canceled_at: '2020-01-31T23:59:59Z' }],
        },
      ),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
    }),
    currency: Type.Union(
      [
        Type.Literal('CAD'),
        Type.Literal('CHF'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('JPY'),
        Type.Literal('USD'),
      ],
      {
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For wire transfers this is always equal to `usd`.",
      },
    ),
    external_account_id: Type.Union([
      Type.String({
        description: 'The identifier of the External Account the transfer was made to, if any.',
      }),
      Type.Null(),
    ]),
    id: Type.String({ description: "The wire transfer's identifier." }),
    message_to_recipient: Type.Union([
      Type.String({ description: "The message that will show on the recipient's bank statement." }),
      Type.Null(),
    ]),
    network: Type.Literal('wire', { description: "The transfer's network." }),
    reversal: Type.Union([
      Type.Object(
        {
          amount: Type.Integer({ description: 'The amount that was reversed.' }),
          description: Type.String({
            description: 'The description on the reversal message from Fedwire.',
          }),
          financial_institution_to_financial_institution_information: Type.Union([
            Type.String({
              description:
                'Additional financial institution information included in the wire reversal.',
            }),
            Type.Null(),
          ]),
          input_cycle_date: Type.String({
            format: 'date',
            description: 'The Fedwire cycle date for the wire reversal.',
          }),
          input_message_accountability_data: Type.String({
            description: 'The Fedwire transaction identifier.',
          }),
          input_sequence_number: Type.String({ description: 'The Fedwire sequence number.' }),
          input_source: Type.String({ description: 'The Fedwire input source identifier.' }),
          previous_message_input_cycle_date: Type.String({
            format: 'date',
            description: 'The Fedwire cycle date for the wire transfer that was reversed.',
          }),
          previous_message_input_message_accountability_data: Type.String({
            description:
              'The Fedwire transaction identifier for the wire transfer that was reversed.',
          }),
          previous_message_input_sequence_number: Type.String({
            description: 'The Fedwire sequence number for the wire transfer that was reversed.',
          }),
          previous_message_input_source: Type.String({
            description:
              'The Fedwire input source identifier for the wire transfer that was reversed.',
          }),
          receiver_financial_institution_information: Type.Union([
            Type.String({
              description:
                'Information included in the wire reversal for the receiving financial institution.',
            }),
            Type.Null(),
          ]),
        },
        {
          description: 'If your transfer is reversed, this will contain details of the reversal.',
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
        },
      ),
      Type.Null(),
    ]),
    routing_number: Type.String({
      description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
    }),
    status: Type.Union(
      [
        Type.Literal('canceled'),
        Type.Literal('requires_attention'),
        Type.Literal('pending_approval'),
        Type.Literal('rejected'),
        Type.Literal('reversed'),
        Type.Literal('complete'),
        Type.Literal('pending_creating'),
      ],
      { description: 'The lifecycle status of the transfer.' },
    ),
    submission: Type.Union([
      Type.Object(
        {
          input_message_accountability_data: Type.String({
            description: 'The accountability data for the submission.',
          }),
          submitted_at: Type.String({
            format: 'date-time',
            description: 'When this wire transfer was submitted to Fedwire.',
          }),
        },
        {
          description:
            'After the transfer is submitted to Fedwire, this will contain supplemental details.',
          examples: [
            {
              input_message_accountability_data: '20220118MMQFMP0P000002',
              submitted_at: '2020-01-31T23:59:59Z',
            },
          ],
        },
      ),
      Type.Null(),
    ]),
    template_id: Type.Union([
      Type.String({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
      Type.Null(),
    ]),
    transaction_id: Type.Union([
      Type.String({ description: 'The ID for the transaction funding the transfer.' }),
      Type.Null(),
    ]),
    type: Type.Literal('wire_transfer', {
      description:
        "A constant representing the object's type. For this resource it will always be `wire_transfer`.",
    }),
  },
  {
    ref: 'wire_transfer',
    description:
      'Wire transfers move funds between your Increase account and any other account accessible by Fedwire.',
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
  },
)

export type WireTransfer = Static<typeof WireTransferSchema>

export const WireTransferListSchema = Type.Object(
  {
    data: Type.Array(WireTransferSchema, { description: 'The contents of the list.' }),
    next_cursor: Type.Union([
      Type.String({ description: 'A pointer to a place in the list.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'wire_transfer_list',
    description: 'A list of Wire Transfer objects',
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
  },
)

export type WireTransferList = Static<typeof WireTransferListSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
