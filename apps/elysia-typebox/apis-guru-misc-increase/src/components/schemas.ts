import { t } from 'elysia'

export const AccountSchema = t.Object(
  {
    balances: t.Object(
      {
        available_balance: t.Integer({
          maximum: 9007199254740991,
          description:
            "The Account's available balance, representing the current balance less any open Pending Transactions on the Account.",
        }),
        current_balance: t.Integer({
          maximum: 9007199254740991,
          description:
            "The Account's current balance, representing the sum of all posted Transactions on the Account.",
        }),
      },
      {
        title: 'Balances',
        description:
          "The Account's balances in the minor unit of its currency. For dollars, for example, these values will represent cents.",
      },
    ),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account was created.',
    }),
    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Account currency.',
      default: undefined,
    }),
    entity_id: t.Union([
      t.String({ description: 'The identifier for the Entity the Account belongs to.' }),
      t.Null(),
    ]),
    id: t.String({ description: 'The Account identifier.' }),
    informational_entity_id: t.Union([
      t.String({
        description:
          'The identifier of an Entity that, while not owning the Account, is associated with its activity.',
      }),
      t.Null(),
    ]),
    interest_accrued: t.String({
      description:
        'The interest accrued but not yet paid, expressed as a string containing a floating-point value.',
    }),
    interest_accrued_at: t.Union([
      t.Date({
        description:
          'The latest [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which interest was accrued.',
      }),
      t.Null(),
    ]),
    name: t.String({ description: 'The name you choose for the Account.' }),
    status: t.UnionEnum(['open', 'closed'], {
      description: 'The status of the Account.',
      default: undefined,
    }),
    type: t.Literal('account', {
      description:
        "A constant representing the object's type. For this resource it will always be `account`.",
    }),
  },
  {
    example: {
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
    title: 'Account',
    description:
      'Accounts are your bank accounts with Increase. They store money, receive transfers, and send payments. They earn interest and have depository insurance.',
  },
)

export const AccountListSchema = t.Object(
  {
    data: t.Array(AccountSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Account List',
    description: 'A list of Account objects',
  },
)

export const AccountNumberSchema = t.Object(
  {
    account_id: t.String({
      description: 'The identifier for the account this Account Number belongs to.',
    }),
    account_number: t.String({ description: 'The account number.' }),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Number was created.',
    }),
    id: t.String({ description: 'The Account Number identifier.' }),
    name: t.String({ description: 'The name you choose for the Account Number.' }),
    routing_number: t.String({
      description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
    }),
    status: t.UnionEnum(['active', 'disabled', 'canceled'], {
      description: 'This indicates if payments can be made to the Account Number.',
      default: undefined,
    }),
    type: t.Literal('account_number', {
      description:
        "A constant representing the object's type. For this resource it will always be `account_number`.",
    }),
  },
  {
    example: {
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
    title: 'Account Number',
    description:
      'Each account can have multiple account and routing numbers. We recommend that you use a set per vendor. This is similar to how you use different passwords for different websites. Account numbers can also be used to seamlessly reconcile inbound payments. Generating a unique account number per vendor ensures you always know the originator of an incoming payment.',
  },
)

export const AccountNumberListSchema = t.Object(
  {
    data: t.Array(AccountNumberSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Account Number List',
    description: 'A list of Account Number objects',
  },
)

export const AccountStatementSchema = t.Object(
  {
    account_id: t.String({
      description: 'The identifier for the Account this Account Statement belongs to.',
    }),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Statement was created.',
    }),
    ending_balance: t.Integer({
      maximum: 9007199254740991,
      description: "The Account's balance at the start of its statement period.",
    }),
    file_id: t.String({
      description: 'The identifier of the File containing a PDF of the statement.',
    }),
    id: t.String({ description: 'The Account Statement identifier.' }),
    starting_balance: t.Integer({
      maximum: 9007199254740991,
      description: "The Account's balance at the start of its statement period.",
    }),
    statement_period_end: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the end of the period the Account Statement covers.',
    }),
    statement_period_start: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the start of the period the Account Statement covers.',
    }),
    type: t.Literal('account_statement', {
      description:
        "A constant representing the object's type. For this resource it will always be `account_statement`.",
    }),
  },
  {
    example: {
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
    title: 'Account Statement',
    description:
      "Account Statements are generated monthly for every active Account. You can access the statement's data via the API or retrieve a PDF with its details via its associated File.",
  },
)

export const AccountStatementListSchema = t.Object(
  {
    data: t.Array(AccountStatementSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Account Statement List',
    description: 'A list of Account Statement objects',
  },
)

export const AccountTransferSchema = t.Object(
  {
    account_id: t.String({ description: 'The Account to which the transfer belongs.' }),
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The transfer amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
    }),
    approval: t.Union([
      t.Object(
        {
          approved_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
          }),
        },
        {
          example: { approved_at: '2020-01-31T23:59:59Z' },
          title: 'Transfer Approval',
          description:
            'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
        },
      ),
      t.Null(),
    ]),
    cancellation: t.Union([
      t.Object(
        {
          canceled_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
          }),
        },
        {
          example: { canceled_at: '2020-01-31T23:59:59Z' },
          title: 'Transfer Cancellation',
          description:
            'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
        },
      ),
      t.Null(),
    ]),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
    }),
    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
      default: undefined,
    }),
    description: t.String({ description: 'The description that will show on the transactions.' }),
    destination_account_id: t.String({ description: "The destination account's identifier." }),
    destination_transaction_id: t.Union([
      t.String({ description: 'The ID for the transaction receiving the transfer.' }),
      t.Null(),
    ]),
    id: t.String({ description: "The account transfer's identifier." }),
    network: t.Literal('account', { description: "The transfer's network." }),
    status: t.UnionEnum(
      [
        'pending_submission',
        'pending_approval',
        'canceled',
        'requires_attention',
        'flagged_by_operator',
        'complete',
      ],
      { description: 'The lifecycle status of the transfer.', default: undefined },
    ),
    template_id: t.Union([
      t.String({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
      t.Null(),
    ]),
    transaction_id: t.Union([
      t.String({ description: 'The ID for the transaction funding the transfer.' }),
      t.Null(),
    ]),
    type: t.Literal('account_transfer', {
      description:
        "A constant representing the object's type. For this resource it will always be `account_transfer`.",
    }),
  },
  {
    example: {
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
    title: 'Account Transfer',
    description: 'Account transfers move funds between your own accounts at Increase.',
  },
)

export const AccountTransferListSchema = t.Object(
  {
    data: t.Array(AccountTransferSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Account Transfer List',
    description: 'A list of Account Transfer objects',
  },
)

export const AchPrenotificationSchema = t.Object(
  {
    account_number: t.String({ description: 'The destination account number.' }),
    addendum: t.Union([
      t.String({ description: 'Additional information for the recipient.' }),
      t.Null(),
    ]),
    company_descriptive_date: t.Union([
      t.String({ description: 'The description of the date of the notification.' }),
      t.Null(),
    ]),
    company_discretionary_data: t.Union([
      t.String({ description: 'Optional data associated with the notification.' }),
      t.Null(),
    ]),
    company_entry_description: t.Union([
      t.String({ description: 'The description of the notification.' }),
      t.Null(),
    ]),
    company_name: t.Union([
      t.String({ description: 'The name by which you know the company.' }),
      t.Null(),
    ]),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the prenotification was created.',
    }),
    credit_debit_indicator: t.Union([
      t.UnionEnum(['credit', 'debit'], {
        description: 'If the notification is for a future credit or debit.',
        default: undefined,
      }),
      t.Null(),
    ]),
    effective_date: t.Union([
      t.Date({
        description:
          'The effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
      t.Null(),
    ]),
    id: t.String({ description: "The ACH Prenotification's identifier." }),
    prenotification_return: t.Union([
      t.Object(
        {
          created_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Prenotification was returned.',
          }),
          return_reason_code: t.String({ description: 'Why the Prenotification was returned.' }),
        },
        {
          example: {
            created_at: '2020-01-31T23:59:59Z',
            return_reason_code: 'corporate_customer_advised_not_authorized',
          },
          title: 'ACH Prenotification Return',
          description:
            'If your prenotification is returned, this will contain details of the return.',
        },
      ),
      t.Null(),
    ]),
    routing_number: t.String({
      description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
    }),
    status: t.UnionEnum(['pending_submitting', 'requires_attention', 'returned', 'submitted'], {
      description: 'The lifecycle status of the ACH Prenotification.',
      default: undefined,
    }),
    type: t.Literal('ach_prenotification', {
      description:
        "A constant representing the object's type. For this resource it will always be `ach_prenotification`.",
    }),
  },
  {
    example: {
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
    title: 'ACH Prenotification',
    description:
      'ACH Prenotifications are one way you can verify account and routing numbers by Automated Clearing House (ACH).',
  },
)

export const AchPrenotificationListSchema = t.Object(
  {
    data: t.Array(AchPrenotificationSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'ACH Prenotification List',
    description: 'A list of ACH Prenotification objects',
  },
)

export const AchTransferSchema = t.Object(
  {
    account_id: t.String({ description: 'The Account to which the transfer belongs.' }),
    account_number: t.String({ description: 'The destination account number.' }),
    addendum: t.Union([
      t.String({ description: 'Additional information that will be sent to the recipient.' }),
      t.Null(),
    ]),
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The transfer amount in USD cents. A positive amount indicates a credit transfer pushing funds to the receiving account. A negative amount indicates a debit transfer pulling funds from the receiving account.',
    }),
    approval: t.Union([
      t.Object(
        {
          approved_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
          }),
        },
        {
          example: { approved_at: '2020-01-31T23:59:59Z' },
          title: 'Transfer Approval',
          description:
            'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
        },
      ),
      t.Null(),
    ]),
    cancellation: t.Union([
      t.Object(
        {
          canceled_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
          }),
        },
        {
          example: { canceled_at: '2020-01-31T23:59:59Z' },
          title: 'Transfer Cancellation',
          description:
            'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
        },
      ),
      t.Null(),
    ]),
    company_descriptive_date: t.Union([
      t.String({ description: 'The description of the date of the transfer.' }),
      t.Null(),
    ]),
    company_discretionary_data: t.Union([
      t.String({ description: 'The data you chose to associate with the transfer.' }),
      t.Null(),
    ]),
    company_entry_description: t.Union([
      t.String({
        description: 'The description of the transfer you set to be shown to the recipient.',
      }),
      t.Null(),
    ]),
    company_name: t.Union([
      t.String({ description: 'The name by which the recipient knows you.' }),
      t.Null(),
    ]),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
    }),
    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
      description:
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For ACH transfers this is always equal to `usd`.",
      default: undefined,
    }),
    external_account_id: t.Union([
      t.String({
        description: 'The identifier of the External Account the transfer was made to, if any.',
      }),
      t.Null(),
    ]),
    funding: t.UnionEnum(['checking', 'savings'], {
      description: 'The type of the account to which the transfer will be sent.',
      default: undefined,
    }),
    id: t.String({ description: "The ACH transfer's identifier." }),
    individual_id: t.Union([
      t.String({ description: 'Your identifer for the transfer recipient.' }),
      t.Null(),
    ]),
    individual_name: t.Union([
      t.String({
        description:
          "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
      }),
      t.Null(),
    ]),
    network: t.Literal('ach', { description: "The transfer's network." }),
    notification_of_change: t.Union([
      t.Object(
        {
          change_code: t.String({ description: 'The type of change that occurred.' }),
          corrected_data: t.String({ description: 'The corrected data.' }),
          created_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the notification occurred.',
          }),
        },
        {
          example: {
            change_code: 'incorrect_transaction_code',
            corrected_data: '32',
            created_at: '2020-01-31T23:59:59Z',
          },
          title: 'ACH Notification of Change',
          description:
            'If the receiving bank accepts the transfer but notifies that future transfers should use different details, this will contain those details.',
        },
      ),
      t.Null(),
    ]),
    return: t.Union([
      t.Object(
        {
          created_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
          }),
          return_reason_code: t.UnionEnum(
            [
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
            ],
            { description: 'Why the ACH Transfer was returned.', default: undefined },
          ),
          transaction_id: t.String({
            description: 'The identifier of the Tranasaction associated with this return.',
          }),
          transfer_id: t.String({
            description: 'The identifier of the ACH Transfer associated with this return.',
          }),
        },
        {
          example: {
            created_at: '2020-01-31T23:59:59Z',
            return_reason_code: 'insufficient_fund',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
          },
          title: 'ACH Transfer Return',
          description: 'If your transfer is returned, this will contain details of the return.',
        },
      ),
      t.Null(),
    ]),
    routing_number: t.String({
      description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
    }),
    standard_entry_class_code: t.UnionEnum(
      ['corporate_credit_or_debit', 'prearranged_payments_and_deposit', 'internet_initiated'],
      {
        description: 'The Standard Entry Class (SEC) code to use for the transfer.',
        default: undefined,
      },
    ),
    statement_descriptor: t.String({
      description: "The descriptor that will show on the recipient's bank statement.",
    }),
    status: t.UnionEnum(
      [
        'pending_approval',
        'canceled',
        'pending_submission',
        'submitted',
        'returned',
        'requires_attention',
        'rejected',
      ],
      { description: 'The lifecycle status of the transfer.', default: undefined },
    ),
    submission: t.Union([
      t.Object(
        {
          submitted_at: t.Date({ description: 'When the ACH transfer was sent to FedACH.' }),
          trace_number: t.String({ description: 'The trace number for the submission.' }),
        },
        {
          example: { submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' },
          title: 'ACH Transfer Submission',
          description:
            'After the transfer is submitted to FedACH, this will contain supplemental details.',
        },
      ),
      t.Null(),
    ]),
    template_id: t.Union([
      t.String({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
      t.Null(),
    ]),
    transaction_id: t.Union([
      t.String({ description: 'The ID for the transaction funding the transfer.' }),
      t.Null(),
    ]),
    type: t.Literal('ach_transfer', {
      description:
        "A constant representing the object's type. For this resource it will always be `ach_transfer`.",
    }),
  },
  {
    example: {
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
    title: 'ACH Transfer',
    description:
      'ACH transfers move funds between your Increase account and any other account accessible by the Automated Clearing House (ACH).',
  },
)

export const AchTransferListSchema = t.Object(
  {
    data: t.Array(AchTransferSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'ACH Transfer List',
    description: 'A list of ACH Transfer objects',
  },
)

export const ActionARealTimeDecisionParametersSchema = t.Object(
  {
    card_authorization: t.Optional(
      t.Object(
        {
          decision: t.UnionEnum(['approve', 'decline'], {
            description: 'Whether the card authorization should be approved or declined.',
            default: undefined,
          }),
        },
        {
          description:
            'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
        },
      ),
    ),
    digital_wallet_authentication: t.Optional(
      t.Object(
        {
          result: t.UnionEnum(['success', 'failure'], {
            description: 'Whether your application was able to deliver the one-time passcode.',
            default: undefined,
          }),
        },
        {
          description:
            'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
        },
      ),
    ),
    digital_wallet_token: t.Optional(
      t.Object(
        {
          approval: t.Optional(
            t.Object(
              {
                card_profile_id: t.String({
                  description:
                    'The identifier of the Card Profile to assign to the Digital Wallet token.',
                }),
                email: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 200,
                    description:
                      'An email address that can be used to verify the cardholder via one-time passcode.',
                  }),
                ),
                phone: t.Optional(
                  t.String({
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
          decline: t.Optional(
            t.Object(
              {
                reason: t.Optional(
                  t.String({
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
  { example: { card_authorization: { decision: 'approve' } } },
)

export const CardSchema = t.Object(
  {
    account_id: t.String({ description: 'The identifier for the account this card belongs to.' }),
    billing_address: t.Object(
      {
        city: t.Union([t.String({ description: 'The city of the billing address.' }), t.Null()]),
        line1: t.Union([
          t.String({ description: 'The first line of the billing address.' }),
          t.Null(),
        ]),
        line2: t.Union([
          t.String({ description: 'The second line of the billing address.' }),
          t.Null(),
        ]),
        postal_code: t.Union([
          t.String({ description: 'The postal code of the billing address.' }),
          t.Null(),
        ]),
        state: t.Union([
          t.String({ description: 'The US state of the billing address.' }),
          t.Null(),
        ]),
      },
      {
        example: {
          city: 'New York',
          line1: '33 Liberty Street',
          line2: null,
          postal_code: '10045',
          state: 'NY',
        },
        title: 'Billing Address',
        description: "The Card's billing address.",
      },
    ),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
    }),
    description: t.Union([
      t.String({ description: "The card's description for display purposes." }),
      t.Null(),
    ]),
    digital_wallet: t.Union([
      t.Object(
        {
          card_profile_id: t.Union([
            t.String({
              description:
                'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
            }),
            t.Null(),
          ]),
          email: t.Union([
            t.String({
              description:
                'An email address that can be used to verify the cardholder via one-time passcode over email.',
            }),
            t.Null(),
          ]),
          phone: t.Union([
            t.String({
              description:
                'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
            }),
            t.Null(),
          ]),
        },
        {
          title: 'Digital Wallet',
          description:
            'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
        },
      ),
      t.Null(),
    ]),
    expiration_month: t.Integer({
      maximum: 9007199254740991,
      description: 'The month the card expires in M format (e.g., August is 8).',
    }),
    expiration_year: t.Integer({
      maximum: 9007199254740991,
      description: 'The year the card expires in YYYY format (e.g., 2025).',
    }),
    id: t.String({ description: 'The card identifier.' }),
    last4: t.String({ description: "The last 4 digits of the Card's Primary Account Number." }),
    status: t.UnionEnum(['active', 'disabled', 'canceled'], {
      description: 'This indicates if payments can be made with the card.',
      default: undefined,
    }),
    type: t.Literal('card', {
      description:
        "A constant representing the object's type. For this resource it will always be `card`.",
    }),
  },
  {
    example: {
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
    title: 'Card',
    description:
      "Cards are commercial credit cards. They'll immediately work for online purchases after you create them. All cards maintain a credit limit of 100% of the Account’s available balance at the time of transaction. Funds are deducted from the Account upon transaction settlement.",
  },
)

export const CardDetailsSchema = t.Object(
  {
    card_id: t.String({
      description: 'The identifier for the Card for which sensitive details have been returned.',
    }),
    expiration_month: t.Integer({
      maximum: 9007199254740991,
      description: 'The month the card expires in M format (e.g., August is 8).',
    }),
    expiration_year: t.Integer({
      maximum: 9007199254740991,
      description: 'The year the card expires in YYYY format (e.g., 2025).',
    }),
    primary_account_number: t.String({ description: 'The card number.' }),
    type: t.Literal('card_details', {
      description:
        "A constant representing the object's type. For this resource it will always be `card_details`.",
    }),
    verification_code: t.String({
      description:
        "The three-digit verification code for the card. It's also known as the Card Verification Code (CVC), the Card Verification Value (CVV), or the Card Identification (CID).",
    }),
  },
  {
    example: {
      card_id: 'card_oubs0hwk5rn6knuecxg2',
      expiration_month: 7,
      expiration_year: 2025,
      primary_account_number: '4242424242424242',
      type: 'card_details',
      verification_code: '123',
    },
    title: 'Card Details',
    description: 'An object containing the sensitive details (card number, cvc, etc) for a Card.',
  },
)

export const CardDisputeSchema = t.Object(
  {
    acceptance: t.Union([
      t.Object(
        {
          accepted_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
          }),
          card_dispute_id: t.String({
            description: 'The identifier of the Card Dispute that was accepted.',
          }),
          transaction_id: t.Union([
            t.String({
              description:
                'The identifier of the Transaction that was created to return the disputed funds to your account.',
            }),
            t.Null(),
          ]),
        },
        {
          example: {
            accepted_at: '2020-01-31T23:59:59Z',
            card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          },
          title: 'Card Dispute Acceptance',
          description:
            "If the Card Dispute's status is `accepted`, this will contain details of the successful dispute.",
        },
      ),
      t.Null(),
    ]),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
    }),
    disputed_transaction_id: t.String({
      description: 'The identifier of the Transaction that was disputed.',
    }),
    explanation: t.String({ description: 'Why you disputed the Transaction in question.' }),
    id: t.String({ description: 'The Card Dispute identifier.' }),
    rejection: t.Union([
      t.Object(
        {
          card_dispute_id: t.String({
            description: 'The identifier of the Card Dispute that was rejected.',
          }),
          explanation: t.String({ description: 'Why the Card Dispute was rejected.' }),
          rejected_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was rejected.',
          }),
        },
        {
          example: {
            card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
            explanation: 'Acquirer provided evidence that the transaction was authorized.',
            rejected_at: '2020-01-31T23:59:59Z',
          },
          title: 'Card Dispute Rejection',
          description:
            "If the Card Dispute's status is `rejected`, this will contain details of the unsuccessful dispute.",
        },
      ),
      t.Null(),
    ]),
    status: t.UnionEnum(['pending_reviewing', 'accepted', 'rejected'], {
      description: 'The results of the Dispute investigation.',
      default: undefined,
    }),
    type: t.Literal('card_dispute', {
      description:
        "A constant representing the object's type. For this resource it will always be `card_dispute`.",
    }),
  },
  {
    example: {
      acceptance: null,
      created_at: '2020-01-31T23:59:59Z',
      disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      explanation: 'Unauthorized recurring purchase',
      id: 'card_dispute_h9sc95nbl1cgltpp7men',
      rejection: null,
      status: 'pending_reviewing',
      type: 'card_dispute',
    },
    title: 'Card Dispute',
    description:
      "If unauthorized activity occurs on a card, you can create a Card Dispute and we'll return the funds if appropriate.",
  },
)

export const CardDisputeListSchema = t.Object(
  {
    data: t.Array(CardDisputeSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Card Dispute List',
    description: 'A list of Card Dispute objects',
  },
)

export const CardListSchema = t.Object(
  {
    data: t.Array(CardSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Card List',
    description: 'A list of Card objects',
  },
)

export const CardProfileSchema = t.Object(
  {
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
    }),
    description: t.String({
      description: 'A description you can use to identify the Card Profile.',
    }),
    digital_wallets: t.Object(
      {
        app_icon_file_id: t.String({
          description: "The identifier of the File containing the card's icon image.",
        }),
        background_image_file_id: t.String({
          description: "The identifier of the File containing the card's front image.",
        }),
        card_description: t.String({
          description: 'A user-facing description for the card itself.',
        }),
        contact_email: t.Union([
          t.String({
            description: 'An email address the user can contact to receive support for their card.',
          }),
          t.Null(),
        ]),
        contact_phone: t.Union([
          t.String({
            description: 'A phone number the user can contact to receive support for their card.',
          }),
          t.Null(),
        ]),
        contact_website: t.Union([
          t.String({
            description: 'A website the user can visit to view and receive support for their card.',
          }),
          t.Null(),
        ]),
        issuer_name: t.String({
          description: 'A user-facing description for whoever is issuing the card.',
        }),
        text_color: t.Object(
          {
            blue: t.Integer({
              maximum: 9007199254740991,
              description: 'The value of the blue channel in the RGB color.',
            }),
            green: t.Integer({
              maximum: 9007199254740991,
              description: 'The value of the green channel in the RGB color.',
            }),
            red: t.Integer({
              maximum: 9007199254740991,
              description: 'The value of the red channel in the RGB color.',
            }),
          },
          {
            title: 'Text Color',
            description: "The Card's text color, specified as an RGB triple.",
          },
        ),
      },
      {
        title: 'Digital Wallets',
        description:
          'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
      },
    ),
    id: t.String({ description: 'The Card Profile identifier.' }),
    status: t.UnionEnum(['pending', 'rejected', 'active', 'archived'], {
      description: 'The status of the Card Profile.',
      default: undefined,
    }),
    type: t.Literal('card_profile', {
      description:
        "A constant representing the object's type. For this resource it will always be `card_profile`.",
    }),
  },
  {
    example: {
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
    title: 'Card Profile',
    description:
      "This contains artwork and metadata relating to a Card's appearance in digital wallet apps like Apple Pay and Google Pay. For more information, see our guide on [digital card artwork](https://increase.com/documentation/card-art)",
  },
)

export const CardProfileListSchema = t.Object(
  {
    data: t.Array(CardProfileSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Card Profile List',
    description: 'A list of Card Profile objects',
  },
)

export const CheckDepositSchema = t.Object(
  {
    account_id: t.String({ description: 'The Account the check was deposited into.' }),
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The deposited amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
    }),
    back_image_file_id: t.Union([
      t.String({
        description: 'The ID for the File containing the image of the back of the check.',
      }),
      t.Null(),
    ]),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
    }),
    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
      description: 'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the deposit.',
      default: undefined,
    }),
    deposit_acceptance: t.Union([
      t.Object(
        {
          account_number: t.String({ description: 'The account number printed on the check.' }),
          amount: t.Integer({
            maximum: 9007199254740991,
            description:
              "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          auxiliary_on_us: t.Union([
            t.String({
              description:
                'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
            }),
            t.Null(),
          ]),
          check_deposit_id: t.String({
            description: 'The ID of the Check Deposit that was accepted.',
          }),
          currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            default: undefined,
          }),
          routing_number: t.String({ description: 'The routing number printed on the check.' }),
          serial_number: t.Union([
            t.String({
              description:
                'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
            }),
            t.Null(),
          ]),
        },
        {
          example: {
            account_number: '987654321',
            amount: 100,
            auxiliary_on_us: '101',
            check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
            currency: 'USD',
            routing_number: '101050001',
            serial_number: null,
          },
          title: 'Check Deposit Acceptance',
          description:
            'If your deposit is successfully parsed and accepted by Increase, this will contain details of the parsed check.',
        },
      ),
      t.Null(),
    ]),
    deposit_rejection: t.Union([
      t.Object(
        {
          amount: t.Integer({
            maximum: 9007199254740991,
            description:
              "The rejected amount in the minor unit of check's currency. For dollars, for example, this is cents.",
          }),
          currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
            default: undefined,
          }),
          reason: t.UnionEnum(
            [
              'incomplete_image',
              'duplicate',
              'poor_image_quality',
              'incorrect_amount',
              'incorrect_recipient',
              'not_eligible_for_mobile_deposit',
              'unknown',
            ],
            { description: 'Why the check deposit was rejected.', default: undefined },
          ),
          rejected_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was rejected.',
          }),
        },
        {
          example: {
            amount: 1750,
            currency: 'USD',
            reason: 'incomplete_image',
            rejected_at: '2020-01-31T23:59:59Z',
          },
          title: 'Check Deposit Rejection',
          description:
            'If your deposit is rejected by Increase, this will contain details as to why it was rejected.',
        },
      ),
      t.Null(),
    ]),
    deposit_return: t.Union([
      t.Object(
        {
          amount: t.Integer({
            maximum: 9007199254740991,
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
          check_deposit_id: t.String({
            description: 'The identifier of the Check Deposit that was returned.',
          }),
          currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            default: undefined,
          }),
          return_reason: t.UnionEnum(
            [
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
            ],
            { description: '', default: undefined },
          ),
          returned_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
          }),
          transaction_id: t.String({
            description:
              'The identifier of the transaction that reversed the original check deposit transaction.',
          }),
        },
        {
          example: {
            amount: 100,
            check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
            currency: 'USD',
            return_reason: 'insufficient_funds',
            returned_at: '2020-01-31T23:59:59Z',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          },
          title: 'Check Deposit Return',
          description:
            'If your deposit is returned, this will contain details as to why it was returned.',
        },
      ),
      t.Null(),
    ]),
    front_image_file_id: t.String({
      description: 'The ID for the File containing the image of the front of the check.',
    }),
    id: t.String({ description: "The deposit's identifier." }),
    status: t.UnionEnum(['pending', 'submitted', 'rejected', 'returned'], {
      description: 'The status of the Check Deposit.',
      default: undefined,
    }),
    transaction_id: t.Union([
      t.String({ description: 'The ID for the Transaction created by the deposit.' }),
      t.Null(),
    ]),
    type: t.Literal('check_deposit', {
      description:
        "A constant representing the object's type. For this resource it will always be `check_deposit`.",
    }),
  },
  {
    example: {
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
    title: 'Check Deposit',
    description: 'Check Deposits allow you to deposit images of paper checks into your account.',
  },
)

export const CheckDepositListSchema = t.Object(
  {
    data: t.Array(CheckDepositSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Check Deposit List',
    description: 'A list of Check Deposit objects',
  },
)

export const CheckTransferSchema = t.Object(
  {
    account_id: t.String({
      description: 'The identifier of the Account from which funds will be transferred.',
    }),
    address_city: t.String({ description: "The city of the check's destination." }),
    address_line1: t.String({ description: "The street address of the check's destination." }),
    address_line2: t.Union([
      t.String({ description: "The second line of the address of the check's destination." }),
      t.Null(),
    ]),
    address_state: t.String({ description: "The state of the check's destination." }),
    address_zip: t.String({ description: "The postal code of the check's destination." }),
    amount: t.Integer({
      maximum: 9007199254740991,
      description: 'The transfer amount in USD cents.',
    }),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
    }),
    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
      description:
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
      default: undefined,
    }),
    deposit: t.Union([
      t.Object(
        {
          back_image_file_id: t.Union([
            t.String({
              description: 'The ID for the File containing the image of the rear of the check.',
            }),
            t.Null(),
          ]),
          front_image_file_id: t.Union([
            t.String({
              description: 'The ID for the File containing the image of the front of the check.',
            }),
            t.Null(),
          ]),
          type: t.Literal('check_transfer_deposit', {
            description:
              "A constant representing the object's type. For this resource it will always be `check_transfer_deposit`.",
          }),
        },
        {
          example: {
            back_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
            front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
            type: 'check_transfer_deposit',
          },
          title: 'Check Transfer Deposit',
          description:
            'After a check transfer is deposited, this will contain supplemental details.',
        },
      ),
      t.Null(),
    ]),
    id: t.String({ description: "The Check transfer's identifier." }),
    mailed_at: t.Union([
      t.Date({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was mailed.',
      }),
      t.Null(),
    ]),
    message: t.String({
      description: 'The descriptor that will be printed on the memo field on the check.',
    }),
    note: t.Union([
      t.String({
        description: 'The descriptor that will be printed on the letter included with the check.',
      }),
      t.Null(),
    ]),
    recipient_name: t.String({ description: 'The name that will be printed on the check.' }),
    return_address: t.Union([
      t.Object(
        {
          city: t.Union([t.String({ description: 'The city of the address.' }), t.Null()]),
          line1: t.Union([t.String({ description: 'The first line of the address.' }), t.Null()]),
          line2: t.Union([t.String({ description: 'The second line of the address.' }), t.Null()]),
          name: t.Union([t.String({ description: 'The name of the address.' }), t.Null()]),
          state: t.Union([t.String({ description: 'The US state of the address.' }), t.Null()]),
          zip: t.Union([t.String({ description: 'The postal code of the address.' }), t.Null()]),
        },
        { title: 'Return Address', description: 'The return address to be printed on the check.' },
      ),
      t.Null(),
    ]),
    status: t.UnionEnum(
      [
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
      ],
      { description: 'The lifecycle status of the transfer.', default: undefined },
    ),
    stop_payment_request: t.Union([
      t.Object(
        {
          requested_at: t.Date({ description: 'The time the stop-payment was requested.' }),
          transaction_id: t.String({
            description: 'The transaction ID of the corresponding credit transaction.',
          }),
          transfer_id: t.String({ description: 'The ID of the check transfer that was stopped.' }),
          type: t.Literal('check_transfer_stop_payment_request', {
            description:
              "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
          }),
        },
        {
          example: {
            requested_at: '2020-01-31T23:59:59Z',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
            type: 'check_transfer_stop_payment_request',
          },
          title: 'Check Transfer Stop Payment Request',
          description:
            'After a stop-payment is requested on the check, this will contain supplemental details.',
        },
      ),
      t.Null(),
    ]),
    submission: t.Union([
      t.Object(
        { check_number: t.String({ description: 'The identitying number of the check.' }) },
        {
          example: { check_number: '130670' },
          title: 'Check Transfer Submission',
          description: 'After the transfer is submitted, this will contain supplemental details.',
        },
      ),
      t.Null(),
    ]),
    submitted_at: t.Union([
      t.Date({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was submitted.',
      }),
      t.Null(),
    ]),
    template_id: t.Union([
      t.String({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
      t.Null(),
    ]),
    transaction_id: t.Union([
      t.String({ description: 'The ID for the transaction caused by the transfer.' }),
      t.Null(),
    ]),
    type: t.Literal('check_transfer', {
      description:
        "A constant representing the object's type. For this resource it will always be `check_transfer`.",
    }),
  },
  {
    example: {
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
    title: 'Check Transfer',
    description:
      'Check Transfers move funds from your Increase account by mailing a physical check.',
  },
)

export const CheckTransferListSchema = t.Object(
  {
    data: t.Array(CheckTransferSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Check Transfer List',
    description: 'A list of Check Transfer objects',
  },
)

export const CreateACardDisputeParametersSchema = t.Object(
  {
    disputed_transaction_id: t.String({
      description:
        'The Transaction you wish to dispute. This Transaction must have a `source_type` of `card_settlement`.',
    }),
    explanation: t.String({
      minLength: 1,
      maxLength: 200,
      description: 'Why you are disputing this Transaction.',
    }),
  },
  {
    example: {
      disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      explanation: 'Unauthorized recurring transaction.',
    },
  },
)

export const CreateACardParametersSchema = t.Object(
  {
    account_id: t.String({ description: 'The Account the card should belong to.' }),
    billing_address: t.Optional(
      t.Object(
        {
          city: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The city of the billing address.',
          }),
          line1: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The first line of the billing address.',
          }),
          line2: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 200,
              description: 'The second line of the billing address.',
            }),
          ),
          postal_code: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The postal code of the billing address.',
          }),
          state: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The US state of the billing address.',
          }),
        },
        { description: "The card's billing address." },
      ),
    ),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'The description you choose to give the card.',
      }),
    ),
    digital_wallet: t.Optional(
      t.Object(
        {
          card_profile_id: t.Optional(
            t.String({
              description:
                'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
            }),
          ),
          email: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 200,
              description:
                'An email address that can be used to verify the cardholder via one-time passcode over email.',
            }),
          ),
          phone: t.Optional(
            t.String({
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
  { example: { account_id: 'account_in71c4amph0vgo2qllky', description: 'Card for Ian Crease' } },
)

export const CreateACardProfileParametersSchema = t.Object(
  {
    description: t.String({
      minLength: 1,
      maxLength: 200,
      description: 'A description you can use to identify the Card Profile.',
    }),
    digital_wallets: t.Object(
      {
        app_icon_file_id: t.String({
          description: "The identifier of the File containing the card's icon image.",
        }),
        background_image_file_id: t.String({
          description: "The identifier of the File containing the card's front image.",
        }),
        card_description: t.String({
          minLength: 1,
          maxLength: 32,
          description: 'A user-facing description for the card itself.',
        }),
        contact_email: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 32,
            description: 'An email address the user can contact to receive support for their card.',
          }),
        ),
        contact_phone: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 32,
            description: 'A phone number the user can contact to receive support for their card.',
          }),
        ),
        contact_website: t.Optional(
          t.String({
            description: 'A website the user can visit to view and receive support for their card.',
          }),
        ),
        issuer_name: t.String({
          minLength: 1,
          maxLength: 32,
          description: 'A user-facing description for whoever is issuing the card.',
        }),
        text_color: t.Optional(
          t.Object(
            {
              blue: t.Integer({
                minimum: 0,
                maximum: 255,
                description: 'The value of the blue channel in the RGB color.',
              }),
              green: t.Integer({
                minimum: 0,
                maximum: 255,
                description: 'The value of the green channel in the RGB color.',
              }),
              red: t.Integer({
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
    example: {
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
  },
)

export const CreateACheckDepositParametersSchema = t.Object(
  {
    account_id: t.String({
      description: 'The identifier for the Account to deposit the check in.',
    }),
    amount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'The deposit amount in the minor unit of the account currency. For dollars, for example, this is cents.',
    }),
    back_image_file_id: t.String({ description: "The File containing the check's back image." }),
    currency: t.String({
      minLength: 1,
      maxLength: 200,
      description: 'The currency to use for the deposit.',
    }),
    front_image_file_id: t.String({ description: "The File containing the check's front image." }),
  },
  {
    example: {
      account_id: 'account_in71c4amph0vgo2qllky',
      amount: 1000,
      back_image_file_id: 'file_26khfk98mzfz90a11oqx',
      currency: 'USD',
      front_image_file_id: 'file_hkv175ovmc2tb2v2zbrm',
    },
  },
)

export const CreateACheckTransferParametersSchema = t.Object(
  {
    account_id: t.String({
      description: 'The identifier for the account that will send the transfer.',
    }),
    address_city: t.String({
      minLength: 1,
      maxLength: 250,
      description: "The city of the check's destination.",
    }),
    address_line1: t.String({
      minLength: 1,
      maxLength: 250,
      description: "The street address of the check's destination.",
    }),
    address_line2: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 250,
        description: "The second line of the address of the check's destination.",
      }),
    ),
    address_state: t.String({
      minLength: 1,
      maxLength: 200,
      description: "The state of the check's destination.",
    }),
    address_zip: t.String({
      minLength: 1,
      maxLength: 250,
      description: "The postal code of the check's destination.",
    }),
    amount: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The transfer amount in cents.',
    }),
    message: t.String({
      minLength: 1,
      maxLength: 73,
      description: 'The descriptor that will be printed on the memo field on the check.',
    }),
    note: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'The descriptor that will be printed on the letter included with the check.',
      }),
    ),
    recipient_name: t.String({
      minLength: 1,
      maxLength: 250,
      description: 'The name that will be printed on the check.',
    }),
    require_approval: t.Optional(
      t.Boolean({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      }),
    ),
    return_address: t.Optional(
      t.Object(
        {
          city: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The city of the return address.',
          }),
          line1: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The first line of the return address.',
          }),
          line2: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 200,
              description: 'The second line of the return address.',
            }),
          ),
          name: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The name of the return address.',
          }),
          state: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The US state of the return address.',
          }),
          zip: t.String({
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
    example: {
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
  },
)

export const CreateAFileParametersSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'The description you choose to give the File.',
      }),
    ),
    file: t.File({
      description:
        'The file contents. This should follow the specifications of [RFC 7578](https://datatracker.ietf.org/doc/html/rfc7578) which defines file transfers for the multipart/form-data protocol.',
    }),
    purpose: t.UnionEnum(
      [
        'check_image_front',
        'check_image_back',
        'form_ss_4',
        'identity_document',
        'other',
        'trust_formation_document',
        'digital_wallet_artwork',
        'digital_wallet_app_icon',
        'entity_supplemental_document',
      ],
      { description: "What the File will be used for in Increase's systems.", default: undefined },
    ),
  },
  { example: { file: '"@tax_form.pdf"', purpose: 'check_image_front' } },
)

export const CreateALimitParametersSchema = t.Object(
  {
    interval: t.Optional(
      t.UnionEnum(['transaction', 'day', 'week', 'month', 'year', 'all_time'], {
        description: 'The interval for the metric. Required if `metric` is `count` or `volume`.',
        default: undefined,
      }),
    ),
    metric: t.UnionEnum(['count', 'volume'], {
      description: 'The metric for the limit.',
      default: undefined,
    }),
    model_id: t.String({
      minLength: 1,
      maxLength: 200,
      description:
        'The identifier of the Account or Account Number you wish to associate the limit with.',
    }),
    value: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The value to test the limit against.',
    }),
  },
  {
    example: {
      interval: 'month',
      metric: 'volume',
      model_id: 'account_in71c4amph0vgo2qllky',
      value: 1234,
    },
  },
)

export const CreateASupplementalDocumentForAnEntityParametersSchema = t.Object(
  { file_id: t.String({ description: 'The identifier of the File containing the document.' }) },
  { example: { file_id: 'file_makxrc67oh9l6sg7w9yc' } },
)

export const CreateAWireDrawdownRequestParametersSchema = t.Object(
  {
    account_number_id: t.String({
      description: 'The Account Number to which the recipient should send funds.',
    }),
    amount: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The amount requested from the recipient, in cents.',
    }),
    message_to_recipient: t.String({
      minLength: 1,
      maxLength: 140,
      description: 'A message the recipient will see as part of the request.',
    }),
    recipient_account_number: t.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's recipient's account number.",
    }),
    recipient_address_line1: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 1 of the drawdown request's recipient's address.",
      }),
    ),
    recipient_address_line2: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 2 of the drawdown request's recipient's address.",
      }),
    ),
    recipient_address_line3: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 3 of the drawdown request's recipient's address.",
      }),
    ),
    recipient_name: t.String({
      minLength: 1,
      maxLength: 35,
      description: "The drawdown request's recipient's name.",
    }),
    recipient_routing_number: t.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's recipient's routing number.",
    }),
  },
  {
    example: {
      account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
      amount: 10000,
      message_to_recipient: 'Invoice 29582',
      recipient_account_number: '987654321',
      recipient_address_line1: '33 Liberty Street',
      recipient_address_line2: 'New York, NY, 10045',
      recipient_name: 'Ian Crease',
      recipient_routing_number: '101050001',
    },
  },
)

export const CreateAWireTransferParametersSchema = t.Object(
  {
    account_id: t.String({
      description: 'The identifier for the account that will send the transfer.',
    }),
    account_number: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'The account number for the destination account.',
      }),
    ),
    amount: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The transfer amount in cents.',
    }),
    beneficiary_address_line1: t.Optional(
      t.String({ minLength: 1, maxLength: 200, description: "The beneficiary's address line 1." }),
    ),
    beneficiary_address_line2: t.Optional(
      t.String({ minLength: 1, maxLength: 200, description: "The beneficiary's address line 2." }),
    ),
    beneficiary_address_line3: t.Optional(
      t.String({ minLength: 1, maxLength: 200, description: "The beneficiary's address line 3." }),
    ),
    beneficiary_name: t.String({
      minLength: 1,
      maxLength: 200,
      description: "The beneficiary's name.",
    }),
    external_account_id: t.Optional(
      t.String({
        description:
          'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number` and `routing_number` must be absent.',
      }),
    ),
    message_to_recipient: t.String({
      minLength: 1,
      maxLength: 200,
      description: "The message that will show on the recipient's bank statement.",
    }),
    require_approval: t.Optional(
      t.Boolean({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      }),
    ),
    routing_number: t.Optional(
      t.String({
        minLength: 9,
        maxLength: 9,
        description:
          "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
      }),
    ),
  },
  {
    example: {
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
  },
)

export const CreateAnAccountNumberParametersSchema = t.Object(
  {
    account_id: t.String({ description: 'The Account the Account Number should belong to.' }),
    name: t.String({
      minLength: 1,
      maxLength: 200,
      description: 'The name you choose for the Account Number.',
    }),
  },
  { example: { account_id: 'account_in71c4amph0vgo2qllky', name: 'Rent payments' } },
)

export const CreateAnAccountParametersSchema = t.Object(
  {
    entity_id: t.Optional(
      t.String({ description: 'The identifier for the Entity that will own the Account.' }),
    ),
    informational_entity_id: t.Optional(
      t.String({
        description:
          'The identifier of an Entity that, while not owning the Account, is associated with its activity. Its relationship to your group must be `informational`.',
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 200,
      description: 'The name you choose for the Account.',
    }),
  },
  { example: { name: 'New Account!' } },
)

export const CreateAnAccountTransferParametersSchema = t.Object(
  {
    account_id: t.String({
      description: 'The identifier for the account that will send the transfer.',
    }),
    amount: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The transfer amount in the minor unit of the account currency. For dollars, for example, this is cents.',
    }),
    description: t.String({
      minLength: 1,
      maxLength: 200,
      description: 'The description you choose to give the transfer.',
    }),
    destination_account_id: t.String({
      description: 'The identifier for the account that will receive the transfer.',
    }),
    require_approval: t.Optional(
      t.Boolean({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      }),
    ),
  },
  {
    example: {
      account_id: 'account_in71c4amph0vgo2qllky',
      amount: 100,
      description: 'Creating liquidity',
      destination_account_id: 'account_uf16sut2ct5bevmq3eh',
    },
  },
)

export const CreateAnAchPrenotificationParametersSchema = t.Object(
  {
    account_number: t.String({
      minLength: 1,
      maxLength: 200,
      description: 'The account number for the destination account.',
    }),
    addendum: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 80,
        description: 'Additional information that will be sent to the recipient.',
      }),
    ),
    company_descriptive_date: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 6,
        description: 'The description of the date of the transfer.',
      }),
    ),
    company_discretionary_data: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 20,
        description: 'The data you choose to associate with the transfer.',
      }),
    ),
    company_entry_description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 10,
        description: 'The description of the transfer you wish to be shown to the recipient.',
      }),
    ),
    company_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description: 'The name by which the recipient knows you.',
      }),
    ),
    credit_debit_indicator: t.Optional(
      t.UnionEnum(['credit', 'debit'], {
        description: 'Whether the Prenotification is for a future debit or credit.',
        default: undefined,
      }),
    ),
    effective_date: t.Optional(
      t.Date({
        description:
          'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    individual_id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 22,
        description: 'Your identifer for the transfer recipient.',
      }),
    ),
    individual_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 22,
        description:
          "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
      }),
    ),
    routing_number: t.String({
      minLength: 9,
      maxLength: 9,
      description:
        "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
    }),
    standard_entry_class_code: t.Optional(
      t.UnionEnum(
        ['corporate_credit_or_debit', 'prearranged_payments_and_deposit', 'internet_initiated'],
        {
          description: 'The Standard Entry Class (SEC) code to use for the ACH Prenotification.',
          default: undefined,
        },
      ),
    ),
  },
  { example: { account_number: '987654321', routing_number: '101050001' } },
)

export const CreateAnAchReturnParametersSchema = t.Object(
  {
    reason: t.UnionEnum(
      [
        'authorization_revoked_by_customer',
        'payment_stopped',
        'customer_advised_unauthorized_improper_ineligible_or_incomplete',
        'representative_payee_deceased_or_unable_to_continue_in_that_capacity',
        'beneficiary_or_account_holder_deceased',
        'credit_entry_refused_by_receiver',
        'duplicate_entry',
        'corporate_customer_advised_not_authorized',
      ],
      {
        description:
          'The reason why this transfer will be returned. The most usual return codes are `payment_stopped` for debits and `credit_entry_refused_by_receiver` for credits.',
        default: undefined,
      },
    ),
    transaction_id: t.String({
      description:
        'The transaction identifier of the Inbound ACH Transfer to return to the originating financial institution.',
    }),
  },
  { example: { reason: 'payment_stopped', transaction_id: 'transaction_uyrp7fld2ium70oa7oi' } },
)

export const CreateAnAchTransferParametersSchema = t.Object(
  {
    account_id: t.String({
      description: 'The Increase identifier for the account that will send the transfer.',
    }),
    account_number: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 17,
        description: 'The account number for the destination account.',
      }),
    ),
    addendum: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 80,
        description:
          'Additional information that will be sent to the recipient. This is included in the transfer data sent to the receiving bank.',
      }),
    ),
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
    }),
    company_descriptive_date: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 6,
        description:
          'The description of the date of the transfer, usually in the format `YYYYMMDD`. This is included in the transfer data sent to the receiving bank.',
      }),
    ),
    company_discretionary_data: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 20,
        description:
          'The data you choose to associate with the transfer. This is included in the transfer data sent to the receiving bank.',
      }),
    ),
    company_entry_description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 10,
        description:
          'A description of the transfer. This is included in the transfer data sent to the receiving bank.',
      }),
    ),
    company_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16,
        description:
          'The name by which the recipient knows you. This is included in the transfer data sent to the receiving bank.',
      }),
    ),
    effective_date: t.Optional(
      t.Date({
        description:
          'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    external_account_id: t.Optional(
      t.String({
        description:
          'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number`, `routing_number`, and `funding` must be absent.',
      }),
    ),
    funding: t.Optional(
      t.UnionEnum(['checking', 'savings'], {
        description: 'The type of the account to which the transfer will be sent.',
        default: undefined,
      }),
    ),
    individual_id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 15,
        description: 'Your identifer for the transfer recipient.',
      }),
    ),
    individual_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 22,
        description:
          "The name of the transfer recipient. This value is informational and not verified by the recipient's bank.",
      }),
    ),
    require_approval: t.Optional(
      t.Boolean({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      }),
    ),
    routing_number: t.Optional(
      t.String({
        minLength: 9,
        maxLength: 9,
        description:
          "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
      }),
    ),
    standard_entry_class_code: t.Optional(
      t.UnionEnum(
        ['corporate_credit_or_debit', 'prearranged_payments_and_deposit', 'internet_initiated'],
        {
          description: 'The Standard Entry Class (SEC) code to use for the transfer.',
          default: undefined,
        },
      ),
    ),
    statement_descriptor: t.String({
      minLength: 1,
      maxLength: 200,
      description:
        'A description you choose to give the transfer. This will be saved with the transfer details, displayed in the dashboard, and returned by the API. If `individual_name` and `company_name` are not explicitly set by this API, the `statement_descriptor` will be sent in those fields to the receiving bank to help the customer recognize the transfer. You are highly encouraged to pass `individual_name` and `company_name` instead of relying on this fallback.',
    }),
  },
  {
    example: {
      account_id: 'account_in71c4amph0vgo2qllky',
      account_number: '987654321',
      amount: 100,
      routing_number: '101050001',
      statement_descriptor: 'New ACH transfer',
    },
  },
)

export const CreateAnEntityParametersSchema = t.Object(
  {
    corporation: t.Optional(
      t.Object(
        {
          address: t.Object(
            {
              city: t.String({
                minLength: 1,
                maxLength: 200,
                description: 'The city of the address.',
              }),
              line1: t.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The first line of the address. This is usually the street number and street.',
              }),
              line2: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 200,
                  description:
                    'The second line of the address. This might be the floor or room number.',
                }),
              ),
              state: t.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: t.String({
                minLength: 1,
                maxLength: 200,
                description: 'The ZIP code of the address.',
              }),
            },
            { description: "The corporation's address." },
          ),
          beneficial_owners: t.Array(
            t.Object({
              company_title: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 200,
                  description: "This person's role or title within the entity.",
                }),
              ),
              individual: t.Object(
                {
                  address: t.Object(
                    {
                      city: t.String({
                        minLength: 1,
                        maxLength: 200,
                        description: 'The city of the address.',
                      }),
                      line1: t.String({
                        minLength: 1,
                        maxLength: 200,
                        description:
                          'The first line of the address. This is usually the street number and street.',
                      }),
                      line2: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 200,
                          description:
                            'The second line of the address. This might be the floor or room number.',
                        }),
                      ),
                      state: t.String({
                        minLength: 1,
                        maxLength: 200,
                        description:
                          'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                      }),
                      zip: t.String({
                        minLength: 1,
                        maxLength: 200,
                        description: 'The ZIP code of the address.',
                      }),
                    },
                    { description: "The individual's address." },
                  ),
                  confirmed_no_us_tax_id: t.Optional(
                    t.Boolean({
                      description:
                        "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                    }),
                  ),
                  date_of_birth: t.Date({
                    description: "The person's date of birth in YYYY-MM-DD format.",
                  }),
                  identification: t.Object(
                    {
                      drivers_license: t.Optional(
                        t.Object(
                          {
                            expiration_date: t.Date({
                              description:
                                "The driver's license's expiration date in YYYY-MM-DD format.",
                            }),
                            file_id: t.String({
                              description:
                                "The identifier of the File containing the driver's license.",
                            }),
                            state: t.String({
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
                      method: t.UnionEnum(
                        [
                          'social_security_number',
                          'individual_taxpayer_identification_number',
                          'passport',
                          'drivers_license',
                          'other',
                        ],
                        {
                          description:
                            "A method that can be used to verify the individual's identity.",
                          default: undefined,
                        },
                      ),
                      number: t.String({
                        minLength: 4,
                        maxLength: 200,
                        description:
                          "An identification number that can be used to verify the individual's identity, such as a social security number.",
                      }),
                      other: t.Optional(
                        t.Object(
                          {
                            country: t.String({
                              minLength: 1,
                              maxLength: 200,
                              description:
                                'The two-character ISO 3166-1 code representing the country that issued the document.',
                            }),
                            description: t.String({
                              minLength: 1,
                              maxLength: 200,
                              description: 'A description of the document submitted.',
                            }),
                            expiration_date: t.Optional(
                              t.Date({
                                description: "The document's expiration date in YYYY-MM-DD format.",
                              }),
                            ),
                            file_id: t.String({
                              description: 'The identifier of the File containing the document.',
                            }),
                          },
                          {
                            description:
                              'Information about the identification document provided. Required if `method` is equal to `other`.',
                          },
                        ),
                      ),
                      passport: t.Optional(
                        t.Object(
                          {
                            country: t.String({
                              minLength: 1,
                              maxLength: 200,
                              description: 'The country that issued the passport.',
                            }),
                            expiration_date: t.Date({
                              description: "The passport's expiration date in YYYY-MM-DD format.",
                            }),
                            file_id: t.String({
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
                  name: t.String({
                    minLength: 1,
                    maxLength: 200,
                    description: "The person's legal name.",
                  }),
                },
                { description: 'Personal details for the beneficial owner.' },
              ),
              prong: t.UnionEnum(['ownership', 'control'], {
                description: 'Why this person is considered a beneficial owner of the entity.',
                default: undefined,
              }),
            }),
            {
              description:
                'The identifying details of anyone controlling or owning 25% or more of the corporation.',
            },
          ),
          incorporation_state: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 200,
              description:
                "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
            }),
          ),
          name: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The legal name of the corporation.',
          }),
          tax_identifier: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The Employer Identification Number (EIN) for the corporation.',
          }),
          website: t.Optional(t.String({ description: 'The website of the corporation.' })),
        },
        {
          description:
            'Details of the corporation entity to create. Required if `structure` is equal to `corporation`.',
        },
      ),
    ),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'The description you choose to give the entity.',
      }),
    ),
    joint: t.Optional(
      t.Object(
        {
          individuals: t.Array(
            t.Object({
              address: t.Object(
                {
                  city: t.String({
                    minLength: 1,
                    maxLength: 200,
                    description: 'The city of the address.',
                  }),
                  line1: t.String({
                    minLength: 1,
                    maxLength: 200,
                    description:
                      'The first line of the address. This is usually the street number and street.',
                  }),
                  line2: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 200,
                      description:
                        'The second line of the address. This might be the floor or room number.',
                    }),
                  ),
                  state: t.String({
                    minLength: 1,
                    maxLength: 200,
                    description:
                      'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                  }),
                  zip: t.String({
                    minLength: 1,
                    maxLength: 200,
                    description: 'The ZIP code of the address.',
                  }),
                },
                { description: "The individual's address." },
              ),
              confirmed_no_us_tax_id: t.Optional(
                t.Boolean({
                  description:
                    "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                }),
              ),
              date_of_birth: t.Date({
                description: "The person's date of birth in YYYY-MM-DD format.",
              }),
              identification: t.Object(
                {
                  drivers_license: t.Optional(
                    t.Object(
                      {
                        expiration_date: t.Date({
                          description:
                            "The driver's license's expiration date in YYYY-MM-DD format.",
                        }),
                        file_id: t.String({
                          description:
                            "The identifier of the File containing the driver's license.",
                        }),
                        state: t.String({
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
                  method: t.UnionEnum(
                    [
                      'social_security_number',
                      'individual_taxpayer_identification_number',
                      'passport',
                      'drivers_license',
                      'other',
                    ],
                    {
                      description: "A method that can be used to verify the individual's identity.",
                      default: undefined,
                    },
                  ),
                  number: t.String({
                    minLength: 4,
                    maxLength: 200,
                    description:
                      "An identification number that can be used to verify the individual's identity, such as a social security number.",
                  }),
                  other: t.Optional(
                    t.Object(
                      {
                        country: t.String({
                          minLength: 1,
                          maxLength: 200,
                          description:
                            'The two-character ISO 3166-1 code representing the country that issued the document.',
                        }),
                        description: t.String({
                          minLength: 1,
                          maxLength: 200,
                          description: 'A description of the document submitted.',
                        }),
                        expiration_date: t.Optional(
                          t.Date({
                            description: "The document's expiration date in YYYY-MM-DD format.",
                          }),
                        ),
                        file_id: t.String({
                          description: 'The identifier of the File containing the document.',
                        }),
                      },
                      {
                        description:
                          'Information about the identification document provided. Required if `method` is equal to `other`.',
                      },
                    ),
                  ),
                  passport: t.Optional(
                    t.Object(
                      {
                        country: t.String({
                          minLength: 1,
                          maxLength: 200,
                          description: 'The country that issued the passport.',
                        }),
                        expiration_date: t.Date({
                          description: "The passport's expiration date in YYYY-MM-DD format.",
                        }),
                        file_id: t.String({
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
              name: t.String({
                minLength: 1,
                maxLength: 200,
                description: "The person's legal name.",
              }),
            }),
            { description: 'The two individuals that share control of the entity.' },
          ),
          name: t.Optional(
            t.String({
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
    natural_person: t.Optional(
      t.Object(
        {
          address: t.Object(
            {
              city: t.String({
                minLength: 1,
                maxLength: 200,
                description: 'The city of the address.',
              }),
              line1: t.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The first line of the address. This is usually the street number and street.',
              }),
              line2: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 200,
                  description:
                    'The second line of the address. This might be the floor or room number.',
                }),
              ),
              state: t.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: t.String({
                minLength: 1,
                maxLength: 200,
                description: 'The ZIP code of the address.',
              }),
            },
            { description: "The individual's address." },
          ),
          confirmed_no_us_tax_id: t.Optional(
            t.Boolean({
              description:
                "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
            }),
          ),
          date_of_birth: t.Date({
            description: "The person's date of birth in YYYY-MM-DD format.",
          }),
          identification: t.Object(
            {
              drivers_license: t.Optional(
                t.Object(
                  {
                    expiration_date: t.Date({
                      description: "The driver's license's expiration date in YYYY-MM-DD format.",
                    }),
                    file_id: t.String({
                      description: "The identifier of the File containing the driver's license.",
                    }),
                    state: t.String({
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
              method: t.UnionEnum(
                [
                  'social_security_number',
                  'individual_taxpayer_identification_number',
                  'passport',
                  'drivers_license',
                  'other',
                ],
                {
                  description: "A method that can be used to verify the individual's identity.",
                  default: undefined,
                },
              ),
              number: t.String({
                minLength: 4,
                maxLength: 200,
                description:
                  "An identification number that can be used to verify the individual's identity, such as a social security number.",
              }),
              other: t.Optional(
                t.Object(
                  {
                    country: t.String({
                      minLength: 1,
                      maxLength: 200,
                      description:
                        'The two-character ISO 3166-1 code representing the country that issued the document.',
                    }),
                    description: t.String({
                      minLength: 1,
                      maxLength: 200,
                      description: 'A description of the document submitted.',
                    }),
                    expiration_date: t.Optional(
                      t.Date({
                        description: "The document's expiration date in YYYY-MM-DD format.",
                      }),
                    ),
                    file_id: t.String({
                      description: 'The identifier of the File containing the document.',
                    }),
                  },
                  {
                    description:
                      'Information about the identification document provided. Required if `method` is equal to `other`.',
                  },
                ),
              ),
              passport: t.Optional(
                t.Object(
                  {
                    country: t.String({
                      minLength: 1,
                      maxLength: 200,
                      description: 'The country that issued the passport.',
                    }),
                    expiration_date: t.Date({
                      description: "The passport's expiration date in YYYY-MM-DD format.",
                    }),
                    file_id: t.String({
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
          name: t.String({ minLength: 1, maxLength: 200, description: "The person's legal name." }),
        },
        {
          description:
            'Details of the natural person entity to create. Required if `structure` is equal to `natural_person`. Natural people entities should be submitted with `social_security_number` or `individual_taxpayer_identification_number` identification methods.',
        },
      ),
    ),
    relationship: t.UnionEnum(['affiliated', 'informational', 'unaffiliated'], {
      description: 'The relationship between your group and the entity.',
      default: undefined,
    }),
    structure: t.UnionEnum(['corporation', 'natural_person', 'joint', 'trust'], {
      description: 'The type of Entity to create.',
      default: undefined,
    }),
    supplemental_documents: t.Optional(
      t.Array(
        t.Object({
          file_id: t.String({ description: 'The identifier of the File containing the document.' }),
        }),
        { description: 'Additional documentation associated with the entity.' },
      ),
    ),
    trust: t.Optional(
      t.Object(
        {
          address: t.Object(
            {
              city: t.String({
                minLength: 1,
                maxLength: 200,
                description: 'The city of the address.',
              }),
              line1: t.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The first line of the address. This is usually the street number and street.',
              }),
              line2: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 200,
                  description:
                    'The second line of the address. This might be the floor or room number.',
                }),
              ),
              state: t.String({
                minLength: 1,
                maxLength: 200,
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: t.String({
                minLength: 1,
                maxLength: 200,
                description: 'The ZIP code of the address.',
              }),
            },
            { description: "The trust's address." },
          ),
          category: t.UnionEnum(['revocable', 'irrevocable'], {
            description:
              'Whether the trust is `revocable` or `irrevocable`. Irrevocable trusts require their own Employer Identification Number. Revocable trusts require information about the individual `grantor` who created the trust.',
            default: undefined,
          }),
          formation_document_file_id: t.Optional(
            t.String({
              description:
                'The identifier of the File containing the formation document of the trust.',
            }),
          ),
          formation_state: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 200,
              description:
                'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
            }),
          ),
          grantor: t.Optional(
            t.Object(
              {
                address: t.Object(
                  {
                    city: t.String({
                      minLength: 1,
                      maxLength: 200,
                      description: 'The city of the address.',
                    }),
                    line1: t.String({
                      minLength: 1,
                      maxLength: 200,
                      description:
                        'The first line of the address. This is usually the street number and street.',
                    }),
                    line2: t.Optional(
                      t.String({
                        minLength: 1,
                        maxLength: 200,
                        description:
                          'The second line of the address. This might be the floor or room number.',
                      }),
                    ),
                    state: t.String({
                      minLength: 1,
                      maxLength: 200,
                      description:
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                    }),
                    zip: t.String({
                      minLength: 1,
                      maxLength: 200,
                      description: 'The ZIP code of the address.',
                    }),
                  },
                  { description: "The individual's address." },
                ),
                confirmed_no_us_tax_id: t.Optional(
                  t.Boolean({
                    description:
                      "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                  }),
                ),
                date_of_birth: t.Date({
                  description: "The person's date of birth in YYYY-MM-DD format.",
                }),
                identification: t.Object(
                  {
                    drivers_license: t.Optional(
                      t.Object(
                        {
                          expiration_date: t.Date({
                            description:
                              "The driver's license's expiration date in YYYY-MM-DD format.",
                          }),
                          file_id: t.String({
                            description:
                              "The identifier of the File containing the driver's license.",
                          }),
                          state: t.String({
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
                    method: t.UnionEnum(
                      [
                        'social_security_number',
                        'individual_taxpayer_identification_number',
                        'passport',
                        'drivers_license',
                        'other',
                      ],
                      {
                        description:
                          "A method that can be used to verify the individual's identity.",
                        default: undefined,
                      },
                    ),
                    number: t.String({
                      minLength: 4,
                      maxLength: 200,
                      description:
                        "An identification number that can be used to verify the individual's identity, such as a social security number.",
                    }),
                    other: t.Optional(
                      t.Object(
                        {
                          country: t.String({
                            minLength: 1,
                            maxLength: 200,
                            description:
                              'The two-character ISO 3166-1 code representing the country that issued the document.',
                          }),
                          description: t.String({
                            minLength: 1,
                            maxLength: 200,
                            description: 'A description of the document submitted.',
                          }),
                          expiration_date: t.Optional(
                            t.Date({
                              description: "The document's expiration date in YYYY-MM-DD format.",
                            }),
                          ),
                          file_id: t.String({
                            description: 'The identifier of the File containing the document.',
                          }),
                        },
                        {
                          description:
                            'Information about the identification document provided. Required if `method` is equal to `other`.',
                        },
                      ),
                    ),
                    passport: t.Optional(
                      t.Object(
                        {
                          country: t.String({
                            minLength: 1,
                            maxLength: 200,
                            description: 'The country that issued the passport.',
                          }),
                          expiration_date: t.Date({
                            description: "The passport's expiration date in YYYY-MM-DD format.",
                          }),
                          file_id: t.String({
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
                name: t.String({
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
          name: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The legal name of the trust.',
          }),
          tax_identifier: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 200,
              description:
                'The Employer Identification Number (EIN) for the trust. Required if `category` is equal to `irrevocable`.',
            }),
          ),
          trustees: t.Array(
            t.Object({
              individual: t.Optional(
                t.Object(
                  {
                    address: t.Object(
                      {
                        city: t.String({
                          minLength: 1,
                          maxLength: 200,
                          description: 'The city of the address.',
                        }),
                        line1: t.String({
                          minLength: 1,
                          maxLength: 200,
                          description:
                            'The first line of the address. This is usually the street number and street.',
                        }),
                        line2: t.Optional(
                          t.String({
                            minLength: 1,
                            maxLength: 200,
                            description:
                              'The second line of the address. This might be the floor or room number.',
                          }),
                        ),
                        state: t.String({
                          minLength: 1,
                          maxLength: 200,
                          description:
                            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                        }),
                        zip: t.String({
                          minLength: 1,
                          maxLength: 200,
                          description: 'The ZIP code of the address.',
                        }),
                      },
                      { description: "The individual's address." },
                    ),
                    confirmed_no_us_tax_id: t.Optional(
                      t.Boolean({
                        description:
                          "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                      }),
                    ),
                    date_of_birth: t.Date({
                      description: "The person's date of birth in YYYY-MM-DD format.",
                    }),
                    identification: t.Object(
                      {
                        drivers_license: t.Optional(
                          t.Object(
                            {
                              expiration_date: t.Date({
                                description:
                                  "The driver's license's expiration date in YYYY-MM-DD format.",
                              }),
                              file_id: t.String({
                                description:
                                  "The identifier of the File containing the driver's license.",
                              }),
                              state: t.String({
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
                        method: t.UnionEnum(
                          [
                            'social_security_number',
                            'individual_taxpayer_identification_number',
                            'passport',
                            'drivers_license',
                            'other',
                          ],
                          {
                            description:
                              "A method that can be used to verify the individual's identity.",
                            default: undefined,
                          },
                        ),
                        number: t.String({
                          minLength: 4,
                          maxLength: 200,
                          description:
                            "An identification number that can be used to verify the individual's identity, such as a social security number.",
                        }),
                        other: t.Optional(
                          t.Object(
                            {
                              country: t.String({
                                minLength: 1,
                                maxLength: 200,
                                description:
                                  'The two-character ISO 3166-1 code representing the country that issued the document.',
                              }),
                              description: t.String({
                                minLength: 1,
                                maxLength: 200,
                                description: 'A description of the document submitted.',
                              }),
                              expiration_date: t.Optional(
                                t.Date({
                                  description:
                                    "The document's expiration date in YYYY-MM-DD format.",
                                }),
                              ),
                              file_id: t.String({
                                description: 'The identifier of the File containing the document.',
                              }),
                            },
                            {
                              description:
                                'Information about the identification document provided. Required if `method` is equal to `other`.',
                            },
                          ),
                        ),
                        passport: t.Optional(
                          t.Object(
                            {
                              country: t.String({
                                minLength: 1,
                                maxLength: 200,
                                description: 'The country that issued the passport.',
                              }),
                              expiration_date: t.Date({
                                description: "The passport's expiration date in YYYY-MM-DD format.",
                              }),
                              file_id: t.String({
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
                    name: t.String({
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
              structure: t.Literal('individual', { description: 'The structure of the trustee.' }),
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
    example: {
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
  },
)

export const CreateAnEventSubscriptionParametersSchema = t.Object(
  {
    selected_event_category: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
          default: undefined,
        },
      ),
    ),
    shared_secret: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        description:
          'The key that will be used to sign webhooks. If no value is passed, a random string will be used as default.',
      }),
    ),
    url: t.String({ description: "The URL you'd like us to send webhooks to." }),
  },
  { example: { url: 'https://website.com/webhooks' } },
)

export const CreateAnExternalAccountParametersSchema = t.Object(
  {
    account_number: t.String({
      minLength: 1,
      maxLength: 17,
      description: 'The account number for the destination account.',
    }),
    description: t.String({
      minLength: 1,
      maxLength: 200,
      description: 'The name you choose for the Account.',
    }),
    funding: t.Optional(
      t.UnionEnum(['checking', 'savings', 'other'], {
        description: 'The type of the destination account. Defaults to `checking`.',
        default: undefined,
      }),
    ),
    routing_number: t.String({
      minLength: 9,
      maxLength: 9,
      description:
        "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
    }),
  },
  {
    example: { account_number: '987654321', description: 'Landlord', routing_number: '101050001' },
  },
)

export const DeclinedTransactionSchema = t.Object(
  {
    account_id: t.String({
      description: 'The identifier for the Account the Declined Transaction belongs to.',
    }),
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
    }),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
    }),
    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
      description:
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
      default: undefined,
    }),
    description: t.String({ description: 'This is the description the vendor provides.' }),
    id: t.String({ description: 'The Declined Transaction identifier.' }),
    route_id: t.Union([
      t.String({
        description:
          'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
      }),
      t.Null(),
    ]),
    route_type: t.Union([
      t.String({ description: 'The type of the route this Declined Transaction came through.' }),
      t.Null(),
    ]),
    source: t.Object(
      {
        ach_decline: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              originator_company_descriptive_date: t.Union([
                t.String({ description: '' }),
                t.Null(),
              ]),
              originator_company_discretionary_data: t.Union([
                t.String({ description: '' }),
                t.Null(),
              ]),
              originator_company_id: t.String({ description: '' }),
              originator_company_name: t.String({ description: '' }),
              reason: t.UnionEnum(
                [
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
                ],
                { description: 'Why the ACH transfer was declined.', default: undefined },
              ),
              receiver_id_number: t.Union([t.String({ description: '' }), t.Null()]),
              receiver_name: t.Union([t.String({ description: '' }), t.Null()]),
              trace_number: t.String({ description: '' }),
            },
            {
              example: {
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
              title: 'ACH Decline',
              description:
                'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
            },
          ),
          t.Null(),
        ]),
        card_decline: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                default: undefined,
              }),
              digital_wallet_token_id: t.Union([
                t.String({
                  description:
                    'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                }),
                t.Null(),
              ]),
              merchant_acceptor_id: t.String({
                description:
                  'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
              }),
              merchant_category_code: t.Union([
                t.String({
                  description:
                    'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                }),
                t.Null(),
              ]),
              merchant_city: t.Union([
                t.String({ description: 'The city the merchant resides in.' }),
                t.Null(),
              ]),
              merchant_country: t.Union([
                t.String({ description: 'The country the merchant resides in.' }),
                t.Null(),
              ]),
              merchant_descriptor: t.String({
                description:
                  'The merchant descriptor of the merchant the card is transacting with.',
              }),
              merchant_state: t.Union([
                t.String({ description: 'The state the merchant resides in.' }),
                t.Null(),
              ]),
              network: t.Literal('visa', {
                description: 'The payment network used to process this card authorization',
              }),
              network_details: t.Object(
                {
                  visa: t.Object(
                    {
                      electronic_commerce_indicator: t.Union([
                        t.UnionEnum(
                          [
                            'mail_phone_order',
                            'recurring',
                            'installment',
                            'unknown_mail_phone_order',
                            'secure_electronic_commerce',
                            'non_authenticated_security_transaction_at_3ds_capable_merchant',
                            'non_authenticated_security_transaction',
                            'non_secure_transaction',
                          ],
                          {
                            description:
                              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                            default: undefined,
                          },
                        ),
                        t.Null(),
                      ]),
                      point_of_service_entry_mode: t.Union([
                        t.UnionEnum(
                          [
                            'manual',
                            'magnetic_stripe_no_cvv',
                            'optical_code',
                            'integrated_circuit_card',
                            'contactless',
                            'credential_on_file',
                            'magnetic_stripe',
                            'contactless_magnetic_stripe',
                            'integrated_circuit_card_no_cvv',
                          ],
                          {
                            description:
                              "The method used to enter the cardholder's primary account number and card expiration date",
                            default: undefined,
                          },
                        ),
                        t.Null(),
                      ]),
                    },
                    { title: 'Visa', description: 'Fields specific to the `visa` network' },
                  ),
                },
                { title: 'Network Details', description: 'Fields specific to the `network`' },
              ),
              real_time_decision_id: t.Union([
                t.String({
                  description:
                    'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                }),
                t.Null(),
              ]),
              reason: t.UnionEnum(
                [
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
                ],
                { description: 'Why the transaction was declined.', default: undefined },
              ),
            },
            {
              example: {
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
              title: 'Card Decline',
              description:
                'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
            },
          ),
          t.Null(),
        ]),
        card_route_decline: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                default: undefined,
              }),
              merchant_acceptor_id: t.String({ description: '' }),
              merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
              merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
              merchant_country: t.String({ description: '' }),
              merchant_descriptor: t.String({ description: '' }),
              merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
            },
            {
              example: {
                amount: -1000,
                currency: 'USD',
                merchant_acceptor_id: '372909060886',
                merchant_category_code: '5998',
                merchant_city: '5364086000',
                merchant_country: 'USA',
                merchant_descriptor: 'TENTS R US',
                merchant_state: 'CA',
              },
              title: 'Deprecated Card Decline',
              description:
                'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
            },
          ),
          t.Null(),
        ]),
        category: t.UnionEnum(
          [
            'ach_decline',
            'card_decline',
            'check_decline',
            'inbound_real_time_payments_transfer_decline',
            'international_ach_decline',
            'card_route_decline',
            'other',
          ],
          {
            description:
              'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
            default: undefined,
          },
        ),
        check_decline: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              auxiliary_on_us: t.Union([t.String({ description: '' }), t.Null()]),
              reason: t.UnionEnum(
                [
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
                ],
                { description: 'Why the check was declined.', default: undefined },
              ),
            },
            {
              example: { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
              title: 'Check Decline',
              description:
                'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
            },
          ),
          t.Null(),
        ]),
        inbound_real_time_payments_transfer_decline: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              creditor_name: t.String({
                description:
                  'The name the sender of the transfer specified as the recipient of the transfer.',
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                default: undefined,
              }),
              debtor_account_number: t.String({
                description: 'The account number of the account that sent the transfer.',
              }),
              debtor_name: t.String({
                description: 'The name provided by the sender of the transfer.',
              }),
              debtor_routing_number: t.String({
                description: 'The routing number of the account that sent the transfer.',
              }),
              reason: t.UnionEnum(
                [
                  'account_number_canceled',
                  'account_number_disabled',
                  'group_locked',
                  'entity_not_active',
                  'real_time_payments_not_enabled',
                ],
                { description: 'Why the transfer was declined.', default: undefined },
              ),
              remittance_information: t.Union([
                t.String({ description: 'Additional information included with the transfer.' }),
                t.Null(),
              ]),
              transaction_identification: t.String({
                description:
                  'The Real Time Payments network identification of the declined transfer.',
              }),
            },
            {
              example: {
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
              title: 'Inbound Real Time Payments Transfer Decline',
              description:
                'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
            },
          ),
          t.Null(),
        ]),
        international_ach_decline: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              destination_country_code: t.String({ description: '' }),
              destination_currency_code: t.String({ description: '' }),
              foreign_exchange_indicator: t.String({ description: '' }),
              foreign_exchange_reference: t.Union([t.String({ description: '' }), t.Null()]),
              foreign_exchange_reference_indicator: t.String({ description: '' }),
              foreign_payment_amount: t.Integer({ maximum: 9007199254740991, description: '' }),
              foreign_trace_number: t.Union([t.String({ description: '' }), t.Null()]),
              international_transaction_type_code: t.String({ description: '' }),
              originating_currency_code: t.String({ description: '' }),
              originating_depository_financial_institution_branch_country: t.String({
                description: '',
              }),
              originating_depository_financial_institution_id: t.String({ description: '' }),
              originating_depository_financial_institution_id_qualifier: t.String({
                description: '',
              }),
              originating_depository_financial_institution_name: t.String({ description: '' }),
              originator_city: t.String({ description: '' }),
              originator_company_entry_description: t.String({ description: '' }),
              originator_country: t.String({ description: '' }),
              originator_identification: t.String({ description: '' }),
              originator_name: t.String({ description: '' }),
              originator_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
              originator_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
              originator_street_address: t.String({ description: '' }),
              payment_related_information: t.Union([t.String({ description: '' }), t.Null()]),
              payment_related_information2: t.Union([t.String({ description: '' }), t.Null()]),
              receiver_city: t.String({ description: '' }),
              receiver_country: t.String({ description: '' }),
              receiver_identification_number: t.Union([t.String({ description: '' }), t.Null()]),
              receiver_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
              receiver_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
              receiver_street_address: t.String({ description: '' }),
              receiving_company_or_individual_name: t.String({ description: '' }),
              receiving_depository_financial_institution_country: t.String({ description: '' }),
              receiving_depository_financial_institution_id: t.String({ description: '' }),
              receiving_depository_financial_institution_id_qualifier: t.String({
                description: '',
              }),
              receiving_depository_financial_institution_name: t.String({ description: '' }),
              trace_number: t.String({ description: '' }),
            },
            {
              example: {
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
              title: 'International ACH Decline',
              description:
                'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
            },
          ),
          t.Null(),
        ]),
      },
      {
        example: {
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
        title: 'Declined Transaction Source',
        description:
          "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
      },
    ),
    type: t.Literal('declined_transaction', {
      description:
        "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
    }),
  },
  {
    example: {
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
    title: 'Declined Transaction',
    description:
      'Declined Transactions are refused additions and removals of money from your bank account. For example, Declined Transactions are caused when your Account has an insufficient balance or your Limits are triggered.',
  },
)

export const DeclinedTransactionListSchema = t.Object(
  {
    data: t.Array(DeclinedTransactionSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Declined Transaction List',
    description: 'A list of Declined Transaction objects',
  },
)

export const DigitalWalletTokenSchema = t.Object(
  {
    card_id: t.String({
      description: 'The identifier for the Card this Digital Wallet Token belongs to.',
    }),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
    }),
    id: t.String({ description: 'The Digital Wallet Token identifier.' }),
    status: t.UnionEnum(['active', 'inactive', 'suspended', 'deactivated'], {
      description: 'This indicates if payments can be made with the Digital Wallet Token.',
      default: undefined,
    }),
    token_requestor: t.UnionEnum(['apple_pay', 'google_pay'], {
      description: 'The digital wallet app being used.',
      default: undefined,
    }),
    type: t.Literal('digital_wallet_token', {
      description:
        "A constant representing the object's type. For this resource it will always be `digital_wallet_token`.",
    }),
  },
  {
    example: {
      card_id: 'card_oubs0hwk5rn6knuecxg2',
      created_at: '2020-01-31T23:59:59Z',
      id: 'digital_wallet_token_izi62go3h51p369jrie0',
      status: 'active',
      token_requestor: 'apple_pay',
      type: 'digital_wallet_token',
    },
    title: 'Digital Wallet Token',
    description:
      'A Digital Wallet Token is created when a user adds a Card to their Apple Pay or Google Pay app. The Digital Wallet Token can be used for purchases just like a Card.',
  },
)

export const DigitalWalletTokenListSchema = t.Object(
  {
    data: t.Array(DigitalWalletTokenSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Digital Wallet Token List',
    description: 'A list of Digital Wallet Token objects',
  },
)

export const DocumentSchema = t.Object(
  {
    category: t.Literal('form_1099_int', { description: 'The type of document.' }),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Document was created.',
    }),
    entity_id: t.Union([
      t.String({ description: 'The identifier of the Entity the document was generated for.' }),
      t.Null(),
    ]),
    file_id: t.String({
      description: "The identifier of the File containing the Document's contents.",
    }),
    id: t.String({ description: 'The Document identifier.' }),
    type: t.Literal('document', {
      description:
        "A constant representing the object's type. For this resource it will always be `document`.",
    }),
  },
  {
    example: {
      category: 'form_1099_int',
      created_at: '2020-01-31T23:59:59Z',
      entity_id: 'entity_n8y8tnk2p9339ti393yi',
      file_id: 'file_makxrc67oh9l6sg7w9yc',
      id: 'document_qjtqc6s4c14ve2q89izm',
      type: 'document',
    },
    title: 'Document',
    description:
      'Increase generates certain documents / forms automatically for your application; they can be listed here. Currently the only supported document type is IRS Form 1099-INT.',
  },
)

export const DocumentListSchema = t.Object(
  {
    data: t.Array(DocumentSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Document List',
    description: 'A list of Document objects',
  },
)

export const EntitySchema = t.Object(
  {
    corporation: t.Union([
      t.Object(
        {
          address: t.Object(
            {
              city: t.String({ description: 'The city of the address.' }),
              line1: t.String({ description: 'The first line of the address.' }),
              line2: t.Union([
                t.String({ description: 'The second line of the address.' }),
                t.Null(),
              ]),
              state: t.String({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: t.String({ description: 'The ZIP code of the address.' }),
            },
            {
              example: {
                city: 'New York',
                line1: '33 Liberty Street',
                line2: null,
                state: 'NY',
                zip: '10045',
              },
              title: 'Address',
              description: "The corporation's address.",
            },
          ),
          beneficial_owners: t.Array(
            t.Object(
              {
                company_title: t.Union([
                  t.String({ description: "This person's role or title within the entity." }),
                  t.Null(),
                ]),
                individual: t.Object(
                  {
                    address: t.Object(
                      {
                        city: t.String({ description: 'The city of the address.' }),
                        line1: t.String({ description: 'The first line of the address.' }),
                        line2: t.Union([
                          t.String({ description: 'The second line of the address.' }),
                          t.Null(),
                        ]),
                        state: t.String({
                          description:
                            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                        }),
                        zip: t.String({ description: 'The ZIP code of the address.' }),
                      },
                      {
                        example: {
                          city: 'New York',
                          line1: '33 Liberty Street',
                          line2: null,
                          state: 'NY',
                          zip: '10045',
                        },
                        title: 'Address',
                        description: "The person's address.",
                      },
                    ),
                    date_of_birth: t.Date({
                      description: "The person's date of birth in YYYY-MM-DD format.",
                    }),
                    identification: t.Object(
                      {
                        method: t.UnionEnum(
                          [
                            'social_security_number',
                            'individual_taxpayer_identification_number',
                            'passport',
                            'drivers_license',
                            'other',
                          ],
                          {
                            description:
                              "A method that can be used to verify the individual's identity.",
                            default: undefined,
                          },
                        ),
                        number_last4: t.String({
                          description:
                            "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                        }),
                      },
                      {
                        title: 'Identification',
                        description: "A means of verifying the person's identity.",
                      },
                    ),
                    name: t.String({ description: "The person's legal name." }),
                  },
                  {
                    title: 'Individual',
                    description: 'Personal details for the beneficial owner.',
                  },
                ),
                prong: t.UnionEnum(['ownership', 'control'], {
                  description: 'Why this person is considered a beneficial owner of the entity.',
                  default: undefined,
                }),
              },
              { title: 'Beneficial Owners Element' },
            ),
            {
              description:
                'The identifying details of anyone controlling or owning 25% or more of the corporation.',
            },
          ),
          incorporation_state: t.Union([
            t.String({
              description:
                "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
            }),
            t.Null(),
          ]),
          name: t.String({ description: 'The legal name of the corporation.' }),
          tax_identifier: t.Union([
            t.String({
              description: 'The Employer Identification Number (EIN) for the corporation.',
            }),
            t.Null(),
          ]),
          website: t.Union([
            t.String({ description: 'The website of the corporation.' }),
            t.Null(),
          ]),
        },
        {
          title: 'Corporation',
          description:
            'Details of the corporation entity. Will be present if `structure` is equal to `corporation`.',
        },
      ),
      t.Null(),
    ]),
    description: t.Union([
      t.String({ description: "The entity's description for display purposes." }),
      t.Null(),
    ]),
    id: t.String({ description: "The entity's identifier." }),
    joint: t.Union([
      t.Object(
        {
          individuals: t.Array(
            t.Object(
              {
                address: t.Object(
                  {
                    city: t.String({ description: 'The city of the address.' }),
                    line1: t.String({ description: 'The first line of the address.' }),
                    line2: t.Union([
                      t.String({ description: 'The second line of the address.' }),
                      t.Null(),
                    ]),
                    state: t.String({
                      description:
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                    }),
                    zip: t.String({ description: 'The ZIP code of the address.' }),
                  },
                  {
                    example: {
                      city: 'New York',
                      line1: '33 Liberty Street',
                      line2: null,
                      state: 'NY',
                      zip: '10045',
                    },
                    title: 'Address',
                    description: "The person's address.",
                  },
                ),
                date_of_birth: t.Date({
                  description: "The person's date of birth in YYYY-MM-DD format.",
                }),
                identification: t.Object(
                  {
                    method: t.UnionEnum(
                      [
                        'social_security_number',
                        'individual_taxpayer_identification_number',
                        'passport',
                        'drivers_license',
                        'other',
                      ],
                      {
                        description:
                          "A method that can be used to verify the individual's identity.",
                        default: undefined,
                      },
                    ),
                    number_last4: t.String({
                      description:
                        "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                    }),
                  },
                  {
                    title: 'Identification',
                    description: "A means of verifying the person's identity.",
                  },
                ),
                name: t.String({ description: "The person's legal name." }),
              },
              { title: 'Individual' },
            ),
            { description: 'The two individuals that share control of the entity.' },
          ),
          name: t.String({ description: "The entity's name." }),
        },
        {
          title: 'Joint',
          description:
            'Details of the joint entity. Will be present if `structure` is equal to `joint`.',
        },
      ),
      t.Null(),
    ]),
    natural_person: t.Union([
      t.Object(
        {
          address: t.Object(
            {
              city: t.String({ description: 'The city of the address.' }),
              line1: t.String({ description: 'The first line of the address.' }),
              line2: t.Union([
                t.String({ description: 'The second line of the address.' }),
                t.Null(),
              ]),
              state: t.String({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: t.String({ description: 'The ZIP code of the address.' }),
            },
            {
              example: {
                city: 'New York',
                line1: '33 Liberty Street',
                line2: null,
                state: 'NY',
                zip: '10045',
              },
              title: 'Address',
              description: "The person's address.",
            },
          ),
          date_of_birth: t.Date({
            description: "The person's date of birth in YYYY-MM-DD format.",
          }),
          identification: t.Object(
            {
              method: t.UnionEnum(
                [
                  'social_security_number',
                  'individual_taxpayer_identification_number',
                  'passport',
                  'drivers_license',
                  'other',
                ],
                {
                  description: "A method that can be used to verify the individual's identity.",
                  default: undefined,
                },
              ),
              number_last4: t.String({
                description:
                  "The last 4 digits of the identification number that can be used to verify the individual's identity.",
              }),
            },
            { title: 'Identification', description: "A means of verifying the person's identity." },
          ),
          name: t.String({ description: "The person's legal name." }),
        },
        {
          title: 'Individual',
          description:
            'Details of the natural person entity. Will be present if `structure` is equal to `natural_person`.',
        },
      ),
      t.Null(),
    ]),
    relationship: t.UnionEnum(['affiliated', 'informational', 'unaffiliated'], {
      description: 'The relationship between your group and the entity.',
      default: undefined,
    }),
    structure: t.UnionEnum(['corporation', 'natural_person', 'joint', 'trust'], {
      description: "The entity's legal structure.",
      default: undefined,
    }),
    supplemental_documents: t.Array(
      t.Object(
        { file_id: t.String({ description: 'The File containing the document.' }) },
        { title: 'Supplemental Documents Element' },
      ),
      { description: 'Additional documentation associated with the entity.' },
    ),
    trust: t.Union([
      t.Object(
        {
          address: t.Object(
            {
              city: t.String({ description: 'The city of the address.' }),
              line1: t.String({ description: 'The first line of the address.' }),
              line2: t.Union([
                t.String({ description: 'The second line of the address.' }),
                t.Null(),
              ]),
              state: t.String({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
              zip: t.String({ description: 'The ZIP code of the address.' }),
            },
            {
              example: {
                city: 'New York',
                line1: '33 Liberty Street',
                line2: null,
                state: 'NY',
                zip: '10045',
              },
              title: 'Address',
              description: "The trust's address.",
            },
          ),
          category: t.UnionEnum(['revocable', 'irrevocable'], {
            description: 'Whether the trust is `revocable` or `irrevocable`.',
            default: undefined,
          }),
          formation_document_file_id: t.Union([
            t.String({
              description: 'The ID for the File containing the formation document of the trust.',
            }),
            t.Null(),
          ]),
          formation_state: t.Union([
            t.String({
              description:
                'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
            }),
            t.Null(),
          ]),
          grantor: t.Union([
            t.Object(
              {
                address: t.Object(
                  {
                    city: t.String({ description: 'The city of the address.' }),
                    line1: t.String({ description: 'The first line of the address.' }),
                    line2: t.Union([
                      t.String({ description: 'The second line of the address.' }),
                      t.Null(),
                    ]),
                    state: t.String({
                      description:
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                    }),
                    zip: t.String({ description: 'The ZIP code of the address.' }),
                  },
                  {
                    example: {
                      city: 'New York',
                      line1: '33 Liberty Street',
                      line2: null,
                      state: 'NY',
                      zip: '10045',
                    },
                    title: 'Address',
                    description: "The person's address.",
                  },
                ),
                date_of_birth: t.Date({
                  description: "The person's date of birth in YYYY-MM-DD format.",
                }),
                identification: t.Object(
                  {
                    method: t.UnionEnum(
                      [
                        'social_security_number',
                        'individual_taxpayer_identification_number',
                        'passport',
                        'drivers_license',
                        'other',
                      ],
                      {
                        description:
                          "A method that can be used to verify the individual's identity.",
                        default: undefined,
                      },
                    ),
                    number_last4: t.String({
                      description:
                        "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                    }),
                  },
                  {
                    title: 'Identification',
                    description: "A means of verifying the person's identity.",
                  },
                ),
                name: t.String({ description: "The person's legal name." }),
              },
              {
                title: 'Individual',
                description:
                  'The grantor of the trust. Will be present if the `category` is `revocable`.',
              },
            ),
            t.Null(),
          ]),
          name: t.String({ description: "The trust's name" }),
          tax_identifier: t.Union([
            t.String({
              description: 'The Employer Identification Number (EIN) of the trust itself.',
            }),
            t.Null(),
          ]),
          trustees: t.Array(
            t.Object(
              {
                individual: t.Union([
                  t.Object(
                    {
                      address: t.Object(
                        {
                          city: t.String({ description: 'The city of the address.' }),
                          line1: t.String({ description: 'The first line of the address.' }),
                          line2: t.Union([
                            t.String({ description: 'The second line of the address.' }),
                            t.Null(),
                          ]),
                          state: t.String({
                            description:
                              'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                          }),
                          zip: t.String({ description: 'The ZIP code of the address.' }),
                        },
                        {
                          example: {
                            city: 'New York',
                            line1: '33 Liberty Street',
                            line2: null,
                            state: 'NY',
                            zip: '10045',
                          },
                          title: 'Address',
                          description: "The person's address.",
                        },
                      ),
                      date_of_birth: t.Date({
                        description: "The person's date of birth in YYYY-MM-DD format.",
                      }),
                      identification: t.Object(
                        {
                          method: t.UnionEnum(
                            [
                              'social_security_number',
                              'individual_taxpayer_identification_number',
                              'passport',
                              'drivers_license',
                              'other',
                            ],
                            {
                              description:
                                "A method that can be used to verify the individual's identity.",
                              default: undefined,
                            },
                          ),
                          number_last4: t.String({
                            description:
                              "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                          }),
                        },
                        {
                          title: 'Identification',
                          description: "A means of verifying the person's identity.",
                        },
                      ),
                      name: t.String({ description: "The person's legal name." }),
                    },
                    {
                      title: 'Individual',
                      description:
                        "The individual trustee of the trust. Will be present if the trustee's `structure` is equal to `individual`.",
                    },
                  ),
                  t.Null(),
                ]),
                structure: t.Literal('individual', {
                  description:
                    'The structure of the trustee. Will always be equal to `individual`.',
                }),
              },
              { title: 'Trustees Element' },
            ),
            { description: 'The trustees of the trust.' },
          ),
        },
        {
          title: 'Trust',
          description:
            'Details of the trust entity. Will be present if `structure` is equal to `trust`.',
        },
      ),
      t.Null(),
    ]),
    type: t.Literal('entity', {
      description:
        "A constant representing the object's type. For this resource it will always be `entity`.",
    }),
  },
  {
    example: {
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
    title: 'Entity',
    description:
      'Entities are the legal entities that own accounts. They can be people, corporations, partnerships, or trusts.',
  },
)

export const EntityListSchema = t.Object(
  {
    data: t.Array(EntitySchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Entity List',
    description: 'A list of Entity objects',
  },
)

export const ErrorSchema = t.Union([
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(404),
    title: t.String(),
    type: t.Literal('api_method_not_found_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(403),
    title: t.String(),
    type: t.Literal('environment_mismatch_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(409),
    title: t.String(),
    type: t.Literal('idempotency_conflict_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(422),
    title: t.String(),
    type: t.Literal('idempotency_unprocessable_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(403),
    title: t.String(),
    type: t.Literal('insufficient_permissions_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(500),
    title: t.String(),
    type: t.Literal('internal_server_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(401),
    title: t.String(),
    type: t.Literal('invalid_api_key_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(409),
    title: t.String(),
    type: t.Literal('invalid_operation_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    errors: t.Optional(
      t.Array(t.Object({}, { title: 'Errors Element' }), {
        description: 'All errors related to parsing the request parameters.',
      }),
    ),
    status: t.Literal(400),
    title: t.String(),
    type: t.Literal('invalid_parameters_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(400),
    title: t.String(),
    type: t.Literal('malformed_request_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(404),
    title: t.String(),
    type: t.Literal('object_not_found_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    status: t.Literal(403),
    title: t.String(),
    type: t.Literal('private_feature_error'),
  }),
  t.Object({
    detail: t.Union([t.String(), t.Null()]),
    retry_after: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: '' }), t.Null()]),
    ),
    status: t.Literal(429),
    title: t.String(),
    type: t.Literal('rate_limited_error'),
  }),
])

export const EventSchema = t.Object(
  {
    associated_object_id: t.String({
      description: 'The identifier of the object that generated this Event.',
    }),
    associated_object_type: t.String({
      description: 'The type of the object that generated this Event.',
    }),
    category: t.UnionEnum(
      [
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
      ],
      {
        description:
          'The category of the Event. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        default: undefined,
      },
    ),
    created_at: t.Date({ description: 'The time the Event was created.' }),
    id: t.String({ description: 'The Event identifier.' }),
    type: t.Literal('event', {
      description:
        "A constant representing the object's type. For this resource it will always be `event`.",
    }),
  },
  {
    example: {
      associated_object_id: 'account_in71c4amph0vgo2qllky',
      associated_object_type: 'account',
      category: 'account.created',
      created_at: '2020-01-31T23:59:59Z',
      id: 'event_001dzz0r20rzr4zrhrr1364hy80',
      type: 'event',
    },
    title: 'Event',
    description:
      'Events are records of things that happened to objects in the API. They also result in webhooks being generated.',
  },
)

export const EventListSchema = t.Object(
  {
    data: t.Array(EventSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Event List',
    description: 'A list of Event objects',
  },
)

export const EventSubscriptionSchema = t.Object(
  {
    created_at: t.Date({ description: 'The time the event subscription was created.' }),
    id: t.String({ description: 'The event subscription identifier.' }),
    selected_event_category: t.Union([
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    shared_secret: t.String({ description: 'The key that will be used to sign webhooks.' }),
    status: t.UnionEnum(['active', 'disabled', 'deleted', 'requires_attention'], {
      description: "This indicates if we'll send notifications to this subscription.",
      default: undefined,
    }),
    type: t.Literal('event_subscription', {
      description:
        "A constant representing the object's type. For this resource it will always be `event_subscription`.",
    }),
    url: t.String({ description: "The webhook url where we'll send notifications." }),
  },
  {
    example: {
      created_at: '2020-01-31T23:59:59Z',
      id: 'event_subscription_001dzz0r20rcdxgb013zqb8m04g',
      selected_event_category: null,
      shared_secret: 'b88l20',
      status: 'active',
      type: 'event_subscription',
      url: 'https://website.com/webhooks',
    },
    title: 'Event Subscription',
    description:
      'Webhooks are event notifications we send to you by HTTPS POST requests. Event Subscriptions are how you configure your application to listen for them. You can create an Event Subscription through your [developer dashboard](https://dashboard.increase.com/developers/webhooks) or the API. For more information, see our [webhooks guide](https://increase.com/documentation/webhooks).',
  },
)

export const EventSubscriptionListSchema = t.Object(
  {
    data: t.Array(EventSubscriptionSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Event Subscription List',
    description: 'A list of Event Subscription objects',
  },
)

export const ExternalAccountSchema = t.Object(
  {
    account_number: t.String({ description: 'The destination account number.' }),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the External Account was created.',
    }),
    description: t.String({
      description: "The External Account's description for display purposes.",
    }),
    funding: t.UnionEnum(['checking', 'savings', 'other'], {
      description: 'The type of the account to which the transfer will be sent.',
      default: undefined,
    }),
    id: t.String({ description: "The External Account's identifier." }),
    routing_number: t.String({
      description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
    }),
    status: t.UnionEnum(['active', 'archived'], {
      description: "The External Account's status.",
      default: undefined,
    }),
    type: t.Literal('external_account', {
      description:
        "A constant representing the object's type. For this resource it will always be `external_account`.",
    }),
    verification_status: t.UnionEnum(['unverified', 'pending', 'verified'], {
      description: 'If you have verified ownership of the External Account.',
      default: undefined,
    }),
  },
  {
    example: {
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
    title: 'External Account',
    description:
      'External Accounts represent accounts at financial institutions other than Increase. You can use this API to store their details for reuse.',
  },
)

export const ExternalAccountListSchema = t.Object(
  {
    data: t.Array(ExternalAccountSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'External Account List',
    description: 'A list of External Account objects',
  },
)

export const FileSchema = t.Object(
  {
    created_at: t.Date({ description: 'The time the File was created.' }),
    description: t.Union([t.String({ description: 'A description of the File.' }), t.Null()]),
    direction: t.UnionEnum(['to_increase', 'from_increase'], {
      description: 'Whether the File was generated by Increase or by you and sent to Increase.',
      default: undefined,
    }),
    download_url: t.Union([
      t.String({
        description:
          'A URL from where the File can be downloaded at this point in time. The location of this URL may change over time.',
      }),
      t.Null(),
    ]),
    filename: t.Union([
      t.String({
        description: 'The filename that was provided upon upload or generated by Increase.',
      }),
      t.Null(),
    ]),
    id: t.String({ description: "The File's identifier." }),
    purpose: t.UnionEnum(
      [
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
      ],
      {
        description:
          'What the File will be used for. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        default: undefined,
      },
    ),
    type: t.Literal('file', {
      description:
        "A constant representing the object's type. For this resource it will always be `file`.",
    }),
  },
  {
    example: {
      created_at: '2020-01-31T23:59:59Z',
      description: '2022-05 statement for checking account',
      direction: 'from_increase',
      download_url: 'https://api.increase.com/files/file_makxrc67oh9l6sg7w9yc/download',
      filename: 'statement.pdf',
      id: 'file_makxrc67oh9l6sg7w9yc',
      purpose: 'increase_statement',
      type: 'file',
    },
    title: 'File',
    description:
      "Files are objects that represent a file hosted on Increase's servers. The file may have been uploaded by you (for example, when uploading a check image) or it may have been created by Increase (for example, an autogenerated statement PDF).",
  },
)

export const FileListSchema = t.Object(
  {
    data: t.Array(FileSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'File List',
    description: 'A list of File objects',
  },
)

export const GroupSchema = t.Object(
  {
    ach_debit_status: t.UnionEnum(['disabled', 'enabled'], {
      description: 'If the Group is allowed to create ACH debits.',
      default: undefined,
    }),
    activation_status: t.UnionEnum(['unactivated', 'activated'], {
      description: 'If the Group is activated or not.',
      default: undefined,
    }),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Group was created.',
    }),
    id: t.String({ description: 'The Group identifier.' }),
    type: t.Literal('group', {
      description:
        "A constant representing the object's type. For this resource it will always be `group`.",
    }),
  },
  {
    example: {
      ach_debit_status: 'disabled',
      activation_status: 'activated',
      created_at: '2020-01-31T23:59:59Z',
      id: 'group_1g4mhziu6kvrs3vz35um',
      type: 'group',
    },
    title: 'Group',
    description:
      'Groups represent organizations using Increase. You can retrieve information about your own organization via the API, or (more commonly) OAuth platforms can retrieve information about the organizations that have granted them access.',
  },
)

export const InboundAchTransferReturnSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the Inbound ACH Transfer Return.' }),
    inbound_ach_transfer_transaction_id: t.String({
      description: 'The ID for the Transaction that is being returned.',
    }),
    reason: t.UnionEnum(
      [
        'authorization_revoked_by_customer',
        'payment_stopped',
        'customer_advised_unauthorized_improper_ineligible_or_incomplete',
        'representative_payee_deceased_or_unable_to_continue_in_that_capacity',
        'beneficiary_or_account_holder_deceased',
        'credit_entry_refused_by_receiver',
        'duplicate_entry',
        'corporate_customer_advised_not_authorized',
      ],
      {
        description:
          'The reason why this transfer will be returned. This is sent to the initiating bank.',
        default: undefined,
      },
    ),
    status: t.UnionEnum(['pending_submitting', 'submitted'], {
      description: 'The lifecycle status of the transfer.',
      default: undefined,
    }),
    submission: t.Union([
      t.Object(
        {
          submitted_at: t.Date({ description: 'When the ACH transfer return was sent to FedACH.' }),
          trace_number: t.String({ description: 'The trace number for the submission.' }),
        },
        {
          example: { submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' },
          title: 'Inbound ACH Transfer Return Submission',
          description:
            'After the return is submitted to FedACH, this will contain supplemental details.',
        },
      ),
      t.Null(),
    ]),
    transaction_id: t.Union([
      t.String({ description: 'The ID for the transaction refunding the transfer.' }),
      t.Null(),
    ]),
    type: t.Literal('inbound_ach_transfer_return', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_return`.",
    }),
  },
  {
    example: {
      class_name: 'inbound_ach_transfer_return',
      id: 'inbound_ach_transfer_return_fhcxk5huskwhmt7iz0gk',
      inbound_ach_transfer_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
      reason: 'payment_stopped',
      status: 'submitted',
      submission: { submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' },
      transaction_id: null,
      type: 'inbound_ach_transfer_return',
    },
    title: 'Inbound ACH Transfer Return',
    description:
      "If unauthorized activity occurs via ACH, you can create an Inbound ACH Transfer Return and we'll reverse the transaction. You can create an Inbound ACH Transfer return the first two days after receiving an Inbound ACH Transfer.",
  },
)

export const InboundAchTransferReturnListSchema = t.Object(
  {
    data: t.Array(InboundAchTransferReturnSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Inbound ACH Transfer Return List',
    description: 'A list of Inbound ACH Transfer Return objects',
  },
)

export const InboundAchTransferSimulationResultSchema = t.Object(
  {
    declined_transaction: t.Union([
      t.Object(
        {
          account_id: t.String({
            description: 'The identifier for the Account the Declined Transaction belongs to.',
          }),
          amount: t.Integer({
            maximum: 9007199254740991,
            description:
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
          currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
            default: undefined,
          }),
          description: t.String({ description: 'This is the description the vendor provides.' }),
          id: t.String({ description: 'The Declined Transaction identifier.' }),
          route_id: t.Union([
            t.String({
              description:
                'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
            }),
            t.Null(),
          ]),
          route_type: t.Union([
            t.String({
              description: 'The type of the route this Declined Transaction came through.',
            }),
            t.Null(),
          ]),
          source: t.Object(
            {
              ach_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    originator_company_descriptive_date: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_company_discretionary_data: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_company_id: t.String({ description: '' }),
                    originator_company_name: t.String({ description: '' }),
                    reason: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the ACH transfer was declined.', default: undefined },
                    ),
                    receiver_id_number: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_name: t.Union([t.String({ description: '' }), t.Null()]),
                    trace_number: t.String({ description: '' }),
                  },
                  {
                    example: {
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
                    title: 'ACH Decline',
                    description:
                      'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
                  },
                ),
                t.Null(),
              ]),
              card_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      default: undefined,
                    }),
                    digital_wallet_token_id: t.Union([
                      t.String({
                        description:
                          'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      }),
                      t.Null(),
                    ]),
                    merchant_acceptor_id: t.String({
                      description:
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                    }),
                    merchant_category_code: t.Union([
                      t.String({
                        description:
                          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      }),
                      t.Null(),
                    ]),
                    merchant_city: t.Union([
                      t.String({ description: 'The city the merchant resides in.' }),
                      t.Null(),
                    ]),
                    merchant_country: t.Union([
                      t.String({ description: 'The country the merchant resides in.' }),
                      t.Null(),
                    ]),
                    merchant_descriptor: t.String({
                      description:
                        'The merchant descriptor of the merchant the card is transacting with.',
                    }),
                    merchant_state: t.Union([
                      t.String({ description: 'The state the merchant resides in.' }),
                      t.Null(),
                    ]),
                    network: t.Literal('visa', {
                      description: 'The payment network used to process this card authorization',
                    }),
                    network_details: t.Object(
                      {
                        visa: t.Object(
                          {
                            electronic_commerce_indicator: t.Union([
                              t.UnionEnum(
                                [
                                  'mail_phone_order',
                                  'recurring',
                                  'installment',
                                  'unknown_mail_phone_order',
                                  'secure_electronic_commerce',
                                  'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  'non_authenticated_security_transaction',
                                  'non_secure_transaction',
                                ],
                                {
                                  description:
                                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                                  default: undefined,
                                },
                              ),
                              t.Null(),
                            ]),
                            point_of_service_entry_mode: t.Union([
                              t.UnionEnum(
                                [
                                  'manual',
                                  'magnetic_stripe_no_cvv',
                                  'optical_code',
                                  'integrated_circuit_card',
                                  'contactless',
                                  'credential_on_file',
                                  'magnetic_stripe',
                                  'contactless_magnetic_stripe',
                                  'integrated_circuit_card_no_cvv',
                                ],
                                {
                                  description:
                                    "The method used to enter the cardholder's primary account number and card expiration date",
                                  default: undefined,
                                },
                              ),
                              t.Null(),
                            ]),
                          },
                          { title: 'Visa', description: 'Fields specific to the `visa` network' },
                        ),
                      },
                      { title: 'Network Details', description: 'Fields specific to the `network`' },
                    ),
                    real_time_decision_id: t.Union([
                      t.String({
                        description:
                          'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      }),
                      t.Null(),
                    ]),
                    reason: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the transaction was declined.', default: undefined },
                    ),
                  },
                  {
                    example: {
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
                    title: 'Card Decline',
                    description:
                      'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
                  },
                ),
                t.Null(),
              ]),
              card_route_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      default: undefined,
                    }),
                    merchant_acceptor_id: t.String({ description: '' }),
                    merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_country: t.String({ description: '' }),
                    merchant_descriptor: t.String({ description: '' }),
                    merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                  },
                  {
                    example: {
                      amount: -1000,
                      currency: 'USD',
                      merchant_acceptor_id: '372909060886',
                      merchant_category_code: '5998',
                      merchant_city: '5364086000',
                      merchant_country: 'USA',
                      merchant_descriptor: 'TENTS R US',
                      merchant_state: 'CA',
                    },
                    title: 'Deprecated Card Decline',
                    description:
                      'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
                  },
                ),
                t.Null(),
              ]),
              category: t.UnionEnum(
                [
                  'ach_decline',
                  'card_decline',
                  'check_decline',
                  'inbound_real_time_payments_transfer_decline',
                  'international_ach_decline',
                  'card_route_decline',
                  'other',
                ],
                {
                  description:
                    'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                  default: undefined,
                },
              ),
              check_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    auxiliary_on_us: t.Union([t.String({ description: '' }), t.Null()]),
                    reason: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the check was declined.', default: undefined },
                    ),
                  },
                  {
                    example: {
                      amount: -1000,
                      auxiliary_on_us: '99999',
                      reason: 'insufficient_funds',
                    },
                    title: 'Check Decline',
                    description:
                      'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_real_time_payments_transfer_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    creditor_name: t.String({
                      description:
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      default: undefined,
                    }),
                    debtor_account_number: t.String({
                      description: 'The account number of the account that sent the transfer.',
                    }),
                    debtor_name: t.String({
                      description: 'The name provided by the sender of the transfer.',
                    }),
                    debtor_routing_number: t.String({
                      description: 'The routing number of the account that sent the transfer.',
                    }),
                    reason: t.UnionEnum(
                      [
                        'account_number_canceled',
                        'account_number_disabled',
                        'group_locked',
                        'entity_not_active',
                        'real_time_payments_not_enabled',
                      ],
                      { description: 'Why the transfer was declined.', default: undefined },
                    ),
                    remittance_information: t.Union([
                      t.String({
                        description: 'Additional information included with the transfer.',
                      }),
                      t.Null(),
                    ]),
                    transaction_identification: t.String({
                      description:
                        'The Real Time Payments network identification of the declined transfer.',
                    }),
                  },
                  {
                    example: {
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
                    title: 'Inbound Real Time Payments Transfer Decline',
                    description:
                      'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
                  },
                ),
                t.Null(),
              ]),
              international_ach_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    destination_country_code: t.String({ description: '' }),
                    destination_currency_code: t.String({ description: '' }),
                    foreign_exchange_indicator: t.String({ description: '' }),
                    foreign_exchange_reference: t.Union([t.String({ description: '' }), t.Null()]),
                    foreign_exchange_reference_indicator: t.String({ description: '' }),
                    foreign_payment_amount: t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                    foreign_trace_number: t.Union([t.String({ description: '' }), t.Null()]),
                    international_transaction_type_code: t.String({ description: '' }),
                    originating_currency_code: t.String({ description: '' }),
                    originating_depository_financial_institution_branch_country: t.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id: t.String({ description: '' }),
                    originating_depository_financial_institution_id_qualifier: t.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_name: t.String({
                      description: '',
                    }),
                    originator_city: t.String({ description: '' }),
                    originator_company_entry_description: t.String({ description: '' }),
                    originator_country: t.String({ description: '' }),
                    originator_identification: t.String({ description: '' }),
                    originator_name: t.String({ description: '' }),
                    originator_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_state_or_province: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_street_address: t.String({ description: '' }),
                    payment_related_information: t.Union([t.String({ description: '' }), t.Null()]),
                    payment_related_information2: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    receiver_city: t.String({ description: '' }),
                    receiver_country: t.String({ description: '' }),
                    receiver_identification_number: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    receiver_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_street_address: t.String({ description: '' }),
                    receiving_company_or_individual_name: t.String({ description: '' }),
                    receiving_depository_financial_institution_country: t.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_id: t.String({ description: '' }),
                    receiving_depository_financial_institution_id_qualifier: t.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_name: t.String({ description: '' }),
                    trace_number: t.String({ description: '' }),
                  },
                  {
                    example: {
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
                    title: 'International ACH Decline',
                    description:
                      'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
                  },
                ),
                t.Null(),
              ]),
            },
            {
              example: {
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
              title: 'Declined Transaction Source',
              description:
                "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
            },
          ),
          type: t.Literal('declined_transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
          }),
        },
        {
          example: {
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
          title: 'Declined Transaction',
          description:
            "If the ACH Transfer attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: inbound_ach_transfer`.",
        },
      ),
      t.Null(),
    ]),
    transaction: t.Union([
      t.Object(
        {
          account_id: t.String({
            description: 'The identifier for the Account the Transaction belongs to.',
          }),
          amount: t.Integer({
            maximum: 9007199254740991,
            description:
              'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
          currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
            default: undefined,
          }),
          description: t.String({
            description:
              'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
          }),
          id: t.String({ description: 'The Transaction identifier.' }),
          route_id: t.Union([
            t.String({
              description:
                'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
            }),
            t.Null(),
          ]),
          route_type: t.Union([
            t.String({ description: 'The type of the route this Transaction came through.' }),
            t.Null(),
          ]),
          source: t.Object(
            {
              account_transfer_intention: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      default: undefined,
                    }),
                    description: t.String({
                      description: 'The description you chose to give the transfer.',
                    }),
                    destination_account_id: t.String({
                      description:
                        'The identifier of the Account to where the Account Transfer was sent.',
                    }),
                    source_account_id: t.String({
                      description:
                        'The identifier of the Account from where the Account Transfer was sent.',
                    }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the Account Transfer that led to this Pending Transaction.',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      currency: 'USD',
                      description: 'Frederick S. Holmes',
                      destination_account_id: 'account_uf16sut2ct5bevmq3eh',
                      source_account_id: 'account_in71c4amph0vgo2qllky',
                      transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                    },
                    title: 'Account Transfer Intention',
                    description:
                      'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
                  },
                ),
                t.Null(),
              ]),
              ach_check_conversion: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    file_id: t.String({
                      description:
                        'The identifier of the File containing an image of the returned check.',
                    }),
                  },
                  {
                    example: { amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' },
                    title: 'ACH Check Conversion',
                    description:
                      'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                  },
                ),
                t.Null(),
              ]),
              ach_check_conversion_return: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    return_reason_code: t.String({ description: 'Why the transfer was returned.' }),
                  },
                  {
                    example: { amount: 100, return_reason_code: '' },
                    title: 'ACH Check Conversion Return',
                    description:
                      'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                  },
                ),
                t.Null(),
              ]),
              ach_transfer_intention: t.Union([
                t.Object(
                  {
                    account_number: t.String({ description: '' }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    routing_number: t.String({ description: '' }),
                    statement_descriptor: t.String({ description: '' }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the ACH Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    example: {
                      account_number: '987654321',
                      amount: 100,
                      routing_number: '101050001',
                      statement_descriptor: 'Frederick S. Holmes',
                      transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                    },
                    title: 'ACH Transfer Intention',
                    description:
                      'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
                  },
                ),
                t.Null(),
              ]),
              ach_transfer_rejection: t.Union([
                t.Object(
                  {
                    transfer_id: t.String({
                      description:
                        'The identifier of the ACH Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    example: { transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' },
                    title: 'ACH Transfer Rejection',
                    description:
                      'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                  },
                ),
                t.Null(),
              ]),
              ach_transfer_return: t.Union([
                t.Object(
                  {
                    created_at: t.Date({
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                    }),
                    return_reason_code: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the ACH Transfer was returned.', default: undefined },
                    ),
                    transaction_id: t.String({
                      description:
                        'The identifier of the Tranasaction associated with this return.',
                    }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the ACH Transfer associated with this return.',
                    }),
                  },
                  {
                    example: {
                      created_at: '2020-01-31T23:59:59Z',
                      return_reason_code: 'insufficient_fund',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                    },
                    title: 'ACH Transfer Return',
                    description:
                      'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
                  },
                ),
                t.Null(),
              ]),
              card_dispute_acceptance: t.Union([
                t.Object(
                  {
                    accepted_at: t.Date({
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                    }),
                    card_dispute_id: t.String({
                      description: 'The identifier of the Card Dispute that was accepted.',
                    }),
                    transaction_id: t.Union([
                      t.String({
                        description:
                          'The identifier of the Transaction that was created to return the disputed funds to your account.',
                      }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
                      accepted_at: '2020-01-31T23:59:59Z',
                      card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                    title: 'Card Dispute Acceptance',
                    description:
                      'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                  },
                ),
                t.Null(),
              ]),
              card_refund: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    card_settlement_transaction_id: t.Union([
                      t.String({
                        description: 'The identifier for the Transaction this refunds, if any.',
                      }),
                      t.Null(),
                    ]),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    type: t.Literal('card_refund', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `card_refund`.",
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      currency: 'USD',
                      type: 'card_refund',
                    },
                    title: 'Card Refund',
                    description:
                      'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
                  },
                ),
                t.Null(),
              ]),
              card_route_refund: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                      default: undefined,
                    }),
                    merchant_acceptor_id: t.String({ description: '' }),
                    merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_country: t.String({ description: '' }),
                    merchant_descriptor: t.String({ description: '' }),
                    merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                  },
                  {
                    example: {
                      amount: 1000,
                      currency: 'USD',
                      merchant_acceptor_id: '372909060886',
                      merchant_category_code: '5998',
                      merchant_city: '5364086000',
                      merchant_country: 'USA',
                      merchant_descriptor: 'TENTS R US',
                      merchant_state: 'CA',
                    },
                    title: 'Deprecated Card Refund',
                    description:
                      'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
                  },
                ),
                t.Null(),
              ]),
              card_route_settlement: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                      default: undefined,
                    }),
                    merchant_acceptor_id: t.String({ description: '' }),
                    merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_country: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_descriptor: t.String({ description: '' }),
                    merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                  },
                  {
                    example: {
                      amount: 1000,
                      currency: 'USD',
                      merchant_acceptor_id: '372909060886',
                      merchant_category_code: '5998',
                      merchant_city: '5364086000',
                      merchant_country: 'USA',
                      merchant_descriptor: 'TENTS R US',
                      merchant_state: 'CA',
                    },
                    title: 'Deprecated Card Settlement',
                    description:
                      'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
                  },
                ),
                t.Null(),
              ]),
              card_settlement: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                      default: undefined,
                    }),
                    merchant_category_code: t.String({ description: '' }),
                    merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_country: t.String({ description: '' }),
                    merchant_name: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                    pending_transaction_id: t.Union([
                      t.String({
                        description:
                          'The identifier of the Pending Transaction associated with this Transaction.',
                      }),
                      t.Null(),
                    ]),
                    presentment_amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's presentment currency.",
                    }),
                    presentment_currency: t.String({
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                    }),
                    type: t.Literal('card_settlement', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                    }),
                  },
                  {
                    example: {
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
                    title: 'Card Settlement',
                    description:
                      'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
                  },
                ),
                t.Null(),
              ]),
              category: t.UnionEnum(
                [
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
                ],
                {
                  description:
                    'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                  default: undefined,
                },
              ),
              check_deposit_acceptance: t.Union([
                t.Object(
                  {
                    account_number: t.String({
                      description: 'The account number printed on the check.',
                    }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    auxiliary_on_us: t.Union([
                      t.String({
                        description:
                          'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                      }),
                      t.Null(),
                    ]),
                    check_deposit_id: t.String({
                      description: 'The ID of the Check Deposit that was accepted.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    routing_number: t.String({
                      description: 'The routing number printed on the check.',
                    }),
                    serial_number: t.Union([
                      t.String({
                        description:
                          'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                      }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
                      account_number: '987654321',
                      amount: 100,
                      auxiliary_on_us: '101',
                      check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                      currency: 'USD',
                      routing_number: '101050001',
                      serial_number: null,
                    },
                    title: 'Check Deposit Acceptance',
                    description:
                      'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
                  },
                ),
                t.Null(),
              ]),
              check_deposit_return: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    check_deposit_id: t.String({
                      description: 'The identifier of the Check Deposit that was returned.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    return_reason: t.UnionEnum(
                      [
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
                      ],
                      { description: '', default: undefined },
                    ),
                    returned_at: t.Date({
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                    }),
                    transaction_id: t.String({
                      description:
                        'The identifier of the transaction that reversed the original check deposit transaction.',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                      currency: 'USD',
                      return_reason: 'insufficient_funds',
                      returned_at: '2020-01-31T23:59:59Z',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                    title: 'Check Deposit Return',
                    description:
                      'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
                  },
                ),
                t.Null(),
              ]),
              check_transfer_intention: t.Union([
                t.Object(
                  {
                    address_city: t.String({ description: "The city of the check's destination." }),
                    address_line1: t.String({
                      description: "The street address of the check's destination.",
                    }),
                    address_line2: t.Union([
                      t.String({
                        description: "The second line of the address of the check's destination.",
                      }),
                      t.Null(),
                    ]),
                    address_state: t.String({
                      description: "The state of the check's destination.",
                    }),
                    address_zip: t.String({
                      description: "The postal code of the check's destination.",
                    }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The transfer amount in USD cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                      default: undefined,
                    }),
                    recipient_name: t.String({
                      description: 'The name that will be printed on the check.',
                    }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the Check Transfer with which this is associated.',
                    }),
                  },
                  {
                    example: {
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
                    title: 'Check Transfer Intention',
                    description:
                      'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
                  },
                ),
                t.Null(),
              ]),
              check_transfer_rejection: t.Union([
                t.Object(
                  {
                    transfer_id: t.String({
                      description:
                        'The identifier of the Check Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    example: { transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
                    title: 'Check Transfer Rejection',
                    description:
                      'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                  },
                ),
                t.Null(),
              ]),
              check_transfer_return: t.Union([
                t.Object(
                  {
                    file_id: t.Union([
                      t.String({
                        description:
                          'If available, a document with additional information about the return.',
                      }),
                      t.Null(),
                    ]),
                    transfer_id: t.String({
                      description: 'The identifier of the returned Check Transfer.',
                    }),
                  },
                  {
                    example: { file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
                    title: 'Check Transfer Return',
                    description:
                      'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                  },
                ),
                t.Null(),
              ]),
              check_transfer_stop_payment_request: t.Union([
                t.Object(
                  {
                    requested_at: t.Date({
                      description: 'The time the stop-payment was requested.',
                    }),
                    transaction_id: t.String({
                      description: 'The transaction ID of the corresponding credit transaction.',
                    }),
                    transfer_id: t.String({
                      description: 'The ID of the check transfer that was stopped.',
                    }),
                    type: t.Literal('check_transfer_stop_payment_request', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                    }),
                  },
                  {
                    example: {
                      requested_at: '2020-01-31T23:59:59Z',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                      type: 'check_transfer_stop_payment_request',
                    },
                    title: 'Check Transfer Stop Payment Request',
                    description:
                      'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
                  },
                ),
                t.Null(),
              ]),
              dispute_resolution: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    disputed_transaction_id: t.String({
                      description: 'The identifier of the Transaction that was disputed.',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      currency: 'USD',
                      disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                    title: 'Dispute Resolution',
                    description:
                      'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                  },
                ),
                t.Null(),
              ]),
              empyreal_cash_deposit: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    bag_id: t.String({ description: '' }),
                    deposit_date: t.Date({ description: '' }),
                  },
                  {
                    example: { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
                    title: 'Empyreal Cash Deposit',
                    description:
                      'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_ach_transfer: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    originator_company_descriptive_date: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_company_discretionary_data: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_company_entry_description: t.String({ description: '' }),
                    originator_company_id: t.String({ description: '' }),
                    originator_company_name: t.String({ description: '' }),
                    receiver_id_number: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_name: t.Union([t.String({ description: '' }), t.Null()]),
                    trace_number: t.String({ description: '' }),
                  },
                  {
                    example: {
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
                    title: 'Inbound ACH Transfer',
                    description:
                      'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_check: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    check_front_image_file_id: t.Union([t.String({ description: '' }), t.Null()]),
                    check_number: t.Union([t.String({ description: '' }), t.Null()]),
                    check_rear_image_file_id: t.Union([t.String({ description: '' }), t.Null()]),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      check_number: '       00000123',
                      check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      currency: 'USD',
                    },
                    title: 'Inbound Check',
                    description:
                      'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_international_ach_transfer: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    destination_country_code: t.String({ description: '' }),
                    destination_currency_code: t.String({ description: '' }),
                    foreign_exchange_indicator: t.String({ description: '' }),
                    foreign_exchange_reference: t.Union([t.String({ description: '' }), t.Null()]),
                    foreign_exchange_reference_indicator: t.String({ description: '' }),
                    foreign_payment_amount: t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                    foreign_trace_number: t.Union([t.String({ description: '' }), t.Null()]),
                    international_transaction_type_code: t.String({ description: '' }),
                    originating_currency_code: t.String({ description: '' }),
                    originating_depository_financial_institution_branch_country: t.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id: t.String({ description: '' }),
                    originating_depository_financial_institution_id_qualifier: t.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_name: t.String({
                      description: '',
                    }),
                    originator_city: t.String({ description: '' }),
                    originator_company_entry_description: t.String({ description: '' }),
                    originator_country: t.String({ description: '' }),
                    originator_identification: t.String({ description: '' }),
                    originator_name: t.String({ description: '' }),
                    originator_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_state_or_province: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_street_address: t.String({ description: '' }),
                    payment_related_information: t.Union([t.String({ description: '' }), t.Null()]),
                    payment_related_information2: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    receiver_city: t.String({ description: '' }),
                    receiver_country: t.String({ description: '' }),
                    receiver_identification_number: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    receiver_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_street_address: t.String({ description: '' }),
                    receiving_company_or_individual_name: t.String({ description: '' }),
                    receiving_depository_financial_institution_country: t.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_id: t.String({ description: '' }),
                    receiving_depository_financial_institution_id_qualifier: t.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_name: t.String({ description: '' }),
                    trace_number: t.String({ description: '' }),
                  },
                  {
                    example: {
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
                    title: 'Inbound International ACH Transfer',
                    description:
                      'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_real_time_payments_transfer_confirmation: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                    }),
                    creditor_name: t.String({
                      description:
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      default: undefined,
                    }),
                    debtor_account_number: t.String({
                      description: 'The account number of the account that sent the transfer.',
                    }),
                    debtor_name: t.String({
                      description: 'The name provided by the sender of the transfer.',
                    }),
                    debtor_routing_number: t.String({
                      description: 'The routing number of the account that sent the transfer.',
                    }),
                    remittance_information: t.Union([
                      t.String({
                        description: 'Additional information included with the transfer.',
                      }),
                      t.Null(),
                    ]),
                    transaction_identification: t.String({
                      description: 'The Real Time Payments network identification of the transfer',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      creditor_name: 'Ian Crease',
                      currency: 'USD',
                      debtor_account_number: '987654321',
                      debtor_name: 'National Phonograph Company',
                      debtor_routing_number: '101050001',
                      remittance_information: 'Invoice 29582',
                      transaction_identification: '20220501234567891T1BSLZO01745013025',
                    },
                    title: 'Inbound Real Time Payments Transfer Confirmation',
                    description:
                      'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_wire_drawdown_payment: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    beneficiary_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_name: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_reference: t.Union([t.String({ description: '' }), t.Null()]),
                    description: t.String({ description: '' }),
                    input_message_accountability_data: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_name: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_to_beneficiary_information: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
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
                    title: 'Inbound Wire Drawdown Payment',
                    description:
                      'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_wire_drawdown_payment_reversal: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The amount that was reversed.',
                    }),
                    description: t.String({
                      description: 'The description on the reversal message from Fedwire.',
                    }),
                    input_cycle_date: t.Date({
                      description: 'The Fedwire cycle date for the wire reversal.',
                    }),
                    input_message_accountability_data: t.String({
                      description: 'The Fedwire transaction identifier.',
                    }),
                    input_sequence_number: t.String({
                      description: 'The Fedwire sequence number.',
                    }),
                    input_source: t.String({ description: 'The Fedwire input source identifier.' }),
                    previous_message_input_cycle_date: t.Date({
                      description:
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                    }),
                    previous_message_input_message_accountability_data: t.String({
                      description:
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                    }),
                    previous_message_input_sequence_number: t.String({
                      description:
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                    }),
                    previous_message_input_source: t.String({
                      description:
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                    }),
                  },
                  {
                    example: {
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
                    title: 'Inbound Wire Drawdown Payment Reversal',
                    description:
                      'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_wire_reversal: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The amount that was reversed.',
                    }),
                    description: t.String({
                      description: 'The description on the reversal message from Fedwire.',
                    }),
                    financial_institution_to_financial_institution_information: t.Union([
                      t.String({
                        description:
                          'Additional financial institution information included in the wire reversal.',
                      }),
                      t.Null(),
                    ]),
                    input_cycle_date: t.Date({
                      description: 'The Fedwire cycle date for the wire reversal.',
                    }),
                    input_message_accountability_data: t.String({
                      description: 'The Fedwire transaction identifier.',
                    }),
                    input_sequence_number: t.String({
                      description: 'The Fedwire sequence number.',
                    }),
                    input_source: t.String({ description: 'The Fedwire input source identifier.' }),
                    previous_message_input_cycle_date: t.Date({
                      description:
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                    }),
                    previous_message_input_message_accountability_data: t.String({
                      description:
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                    }),
                    previous_message_input_sequence_number: t.String({
                      description:
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                    }),
                    previous_message_input_source: t.String({
                      description:
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                    }),
                    receiver_financial_institution_information: t.Union([
                      t.String({
                        description:
                          'Information included in the wire reversal for the receiving financial institution.',
                      }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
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
                    title: 'Inbound Wire Reversal',
                    description:
                      'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_wire_transfer: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    beneficiary_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_name: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_reference: t.Union([t.String({ description: '' }), t.Null()]),
                    description: t.String({ description: '' }),
                    input_message_accountability_data: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_name: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_to_beneficiary_information: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_to_beneficiary_information_line1: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_to_beneficiary_information_line2: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_to_beneficiary_information_line3: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_to_beneficiary_information_line4: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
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
                    title: 'Inbound Wire Transfer',
                    description:
                      'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
                  },
                ),
                t.Null(),
              ]),
              interest_payment: t.Union([
                t.Object(
                  {
                    accrued_on_account_id: t.Union([
                      t.String({ description: 'The account on which the interest was accrued.' }),
                      t.Null(),
                    ]),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      default: undefined,
                    }),
                    period_end: t.Date({
                      description:
                        'The end of the period for which this transaction paid interest.',
                    }),
                    period_start: t.Date({
                      description:
                        'The start of the period for which this transaction paid interest.',
                    }),
                  },
                  {
                    example: {
                      accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                      amount: 100,
                      currency: 'USD',
                      period_end: '2023-03-31T23:59:59Z',
                      period_start: '2023-03-01T00:00:00Z',
                    },
                    title: 'Interest Payment',
                    description:
                      'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
                  },
                ),
                t.Null(),
              ]),
              internal_source: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      default: undefined,
                    }),
                    reason: t.UnionEnum(
                      [
                        'bank_migration',
                        'cashback',
                        'empyreal_adjustment',
                        'error',
                        'error_correction',
                        'fees',
                        'interest',
                        'sample_funds',
                        'sample_funds_return',
                      ],
                      { description: '', default: undefined },
                    ),
                  },
                  {
                    example: { amount: 100, currency: 'USD', reason: 'sample_funds' },
                    title: 'Internal Source',
                    description:
                      'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                  },
                ),
                t.Null(),
              ]),
              sample_funds: t.Union([
                t.Object(
                  { originator: t.String({ description: 'Where the sample funds came from.' }) },
                  {
                    example: { originator: 'dashboard' },
                    title: 'Sample Funds',
                    description:
                      'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                  },
                ),
                t.Null(),
              ]),
              wire_drawdown_payment_intention: t.Union([
                t.Object(
                  {
                    account_number: t.String({ description: '' }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The transfer amount in USD cents.',
                    }),
                    message_to_recipient: t.String({ description: '' }),
                    routing_number: t.String({ description: '' }),
                    transfer_id: t.String({ description: '' }),
                  },
                  {
                    example: {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                    title: 'Wire Drawdown Payment Intention',
                    description:
                      'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
                  },
                ),
                t.Null(),
              ]),
              wire_drawdown_payment_rejection: t.Union([
                t.Object(
                  { transfer_id: t.String({ description: '' }) },
                  {
                    example: { transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' },
                    title: 'Wire Drawdown Payment Rejection',
                    description:
                      'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                  },
                ),
                t.Null(),
              ]),
              wire_transfer_intention: t.Union([
                t.Object(
                  {
                    account_number: t.String({ description: 'The destination account number.' }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The transfer amount in USD cents.',
                    }),
                    message_to_recipient: t.String({
                      description: "The message that will show on the recipient's bank statement.",
                    }),
                    routing_number: t.String({
                      description:
                        "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                    }),
                    transfer_id: t.String({ description: '' }),
                  },
                  {
                    example: {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                    title: 'Wire Transfer Intention',
                    description:
                      'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
                  },
                ),
                t.Null(),
              ]),
              wire_transfer_rejection: t.Union([
                t.Object(
                  { transfer_id: t.String({ description: '' }) },
                  {
                    example: { transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' },
                    title: 'Wire Transfer Rejection',
                    description:
                      'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                  },
                ),
                t.Null(),
              ]),
            },
            {
              example: {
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
              title: 'Transaction Source',
              description:
                'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
            },
          ),
          type: t.Literal('transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `transaction`.",
          }),
        },
        {
          example: {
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
          title: 'Transaction',
          description:
            "If the ACH Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_ach_transfer`.",
        },
      ),
      t.Null(),
    ]),
    type: t.Literal('inbound_ach_transfer_simulation_result', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_simulation_result`.",
    }),
  },
  {
    example: {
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
    title: 'Inbound ACH Transfer Simulation Result',
    description: 'The results of an inbound ACH Transfer simulation.',
  },
)

export const InboundCardAuthorizationSimulationResultSchema = t.Object(
  {
    declined_transaction: t.Union([
      t.Object(
        {
          account_id: t.String({
            description: 'The identifier for the Account the Declined Transaction belongs to.',
          }),
          amount: t.Integer({
            maximum: 9007199254740991,
            description:
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
          currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
            default: undefined,
          }),
          description: t.String({ description: 'This is the description the vendor provides.' }),
          id: t.String({ description: 'The Declined Transaction identifier.' }),
          route_id: t.Union([
            t.String({
              description:
                'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
            }),
            t.Null(),
          ]),
          route_type: t.Union([
            t.String({
              description: 'The type of the route this Declined Transaction came through.',
            }),
            t.Null(),
          ]),
          source: t.Object(
            {
              ach_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    originator_company_descriptive_date: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_company_discretionary_data: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_company_id: t.String({ description: '' }),
                    originator_company_name: t.String({ description: '' }),
                    reason: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the ACH transfer was declined.', default: undefined },
                    ),
                    receiver_id_number: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_name: t.Union([t.String({ description: '' }), t.Null()]),
                    trace_number: t.String({ description: '' }),
                  },
                  {
                    example: {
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
                    title: 'ACH Decline',
                    description:
                      'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
                  },
                ),
                t.Null(),
              ]),
              card_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      default: undefined,
                    }),
                    digital_wallet_token_id: t.Union([
                      t.String({
                        description:
                          'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      }),
                      t.Null(),
                    ]),
                    merchant_acceptor_id: t.String({
                      description:
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                    }),
                    merchant_category_code: t.Union([
                      t.String({
                        description:
                          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      }),
                      t.Null(),
                    ]),
                    merchant_city: t.Union([
                      t.String({ description: 'The city the merchant resides in.' }),
                      t.Null(),
                    ]),
                    merchant_country: t.Union([
                      t.String({ description: 'The country the merchant resides in.' }),
                      t.Null(),
                    ]),
                    merchant_descriptor: t.String({
                      description:
                        'The merchant descriptor of the merchant the card is transacting with.',
                    }),
                    merchant_state: t.Union([
                      t.String({ description: 'The state the merchant resides in.' }),
                      t.Null(),
                    ]),
                    network: t.Literal('visa', {
                      description: 'The payment network used to process this card authorization',
                    }),
                    network_details: t.Object(
                      {
                        visa: t.Object(
                          {
                            electronic_commerce_indicator: t.Union([
                              t.UnionEnum(
                                [
                                  'mail_phone_order',
                                  'recurring',
                                  'installment',
                                  'unknown_mail_phone_order',
                                  'secure_electronic_commerce',
                                  'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  'non_authenticated_security_transaction',
                                  'non_secure_transaction',
                                ],
                                {
                                  description:
                                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                                  default: undefined,
                                },
                              ),
                              t.Null(),
                            ]),
                            point_of_service_entry_mode: t.Union([
                              t.UnionEnum(
                                [
                                  'manual',
                                  'magnetic_stripe_no_cvv',
                                  'optical_code',
                                  'integrated_circuit_card',
                                  'contactless',
                                  'credential_on_file',
                                  'magnetic_stripe',
                                  'contactless_magnetic_stripe',
                                  'integrated_circuit_card_no_cvv',
                                ],
                                {
                                  description:
                                    "The method used to enter the cardholder's primary account number and card expiration date",
                                  default: undefined,
                                },
                              ),
                              t.Null(),
                            ]),
                          },
                          { title: 'Visa', description: 'Fields specific to the `visa` network' },
                        ),
                      },
                      { title: 'Network Details', description: 'Fields specific to the `network`' },
                    ),
                    real_time_decision_id: t.Union([
                      t.String({
                        description:
                          'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      }),
                      t.Null(),
                    ]),
                    reason: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the transaction was declined.', default: undefined },
                    ),
                  },
                  {
                    example: {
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
                    title: 'Card Decline',
                    description:
                      'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
                  },
                ),
                t.Null(),
              ]),
              card_route_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      default: undefined,
                    }),
                    merchant_acceptor_id: t.String({ description: '' }),
                    merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_country: t.String({ description: '' }),
                    merchant_descriptor: t.String({ description: '' }),
                    merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                  },
                  {
                    example: {
                      amount: -1000,
                      currency: 'USD',
                      merchant_acceptor_id: '372909060886',
                      merchant_category_code: '5998',
                      merchant_city: '5364086000',
                      merchant_country: 'USA',
                      merchant_descriptor: 'TENTS R US',
                      merchant_state: 'CA',
                    },
                    title: 'Deprecated Card Decline',
                    description:
                      'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
                  },
                ),
                t.Null(),
              ]),
              category: t.UnionEnum(
                [
                  'ach_decline',
                  'card_decline',
                  'check_decline',
                  'inbound_real_time_payments_transfer_decline',
                  'international_ach_decline',
                  'card_route_decline',
                  'other',
                ],
                {
                  description:
                    'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                  default: undefined,
                },
              ),
              check_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    auxiliary_on_us: t.Union([t.String({ description: '' }), t.Null()]),
                    reason: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the check was declined.', default: undefined },
                    ),
                  },
                  {
                    example: {
                      amount: -1000,
                      auxiliary_on_us: '99999',
                      reason: 'insufficient_funds',
                    },
                    title: 'Check Decline',
                    description:
                      'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_real_time_payments_transfer_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    creditor_name: t.String({
                      description:
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      default: undefined,
                    }),
                    debtor_account_number: t.String({
                      description: 'The account number of the account that sent the transfer.',
                    }),
                    debtor_name: t.String({
                      description: 'The name provided by the sender of the transfer.',
                    }),
                    debtor_routing_number: t.String({
                      description: 'The routing number of the account that sent the transfer.',
                    }),
                    reason: t.UnionEnum(
                      [
                        'account_number_canceled',
                        'account_number_disabled',
                        'group_locked',
                        'entity_not_active',
                        'real_time_payments_not_enabled',
                      ],
                      { description: 'Why the transfer was declined.', default: undefined },
                    ),
                    remittance_information: t.Union([
                      t.String({
                        description: 'Additional information included with the transfer.',
                      }),
                      t.Null(),
                    ]),
                    transaction_identification: t.String({
                      description:
                        'The Real Time Payments network identification of the declined transfer.',
                    }),
                  },
                  {
                    example: {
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
                    title: 'Inbound Real Time Payments Transfer Decline',
                    description:
                      'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
                  },
                ),
                t.Null(),
              ]),
              international_ach_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    destination_country_code: t.String({ description: '' }),
                    destination_currency_code: t.String({ description: '' }),
                    foreign_exchange_indicator: t.String({ description: '' }),
                    foreign_exchange_reference: t.Union([t.String({ description: '' }), t.Null()]),
                    foreign_exchange_reference_indicator: t.String({ description: '' }),
                    foreign_payment_amount: t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                    foreign_trace_number: t.Union([t.String({ description: '' }), t.Null()]),
                    international_transaction_type_code: t.String({ description: '' }),
                    originating_currency_code: t.String({ description: '' }),
                    originating_depository_financial_institution_branch_country: t.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id: t.String({ description: '' }),
                    originating_depository_financial_institution_id_qualifier: t.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_name: t.String({
                      description: '',
                    }),
                    originator_city: t.String({ description: '' }),
                    originator_company_entry_description: t.String({ description: '' }),
                    originator_country: t.String({ description: '' }),
                    originator_identification: t.String({ description: '' }),
                    originator_name: t.String({ description: '' }),
                    originator_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_state_or_province: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_street_address: t.String({ description: '' }),
                    payment_related_information: t.Union([t.String({ description: '' }), t.Null()]),
                    payment_related_information2: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    receiver_city: t.String({ description: '' }),
                    receiver_country: t.String({ description: '' }),
                    receiver_identification_number: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    receiver_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_street_address: t.String({ description: '' }),
                    receiving_company_or_individual_name: t.String({ description: '' }),
                    receiving_depository_financial_institution_country: t.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_id: t.String({ description: '' }),
                    receiving_depository_financial_institution_id_qualifier: t.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_name: t.String({ description: '' }),
                    trace_number: t.String({ description: '' }),
                  },
                  {
                    example: {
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
                    title: 'International ACH Decline',
                    description:
                      'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
                  },
                ),
                t.Null(),
              ]),
            },
            {
              example: {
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
              title: 'Declined Transaction Source',
              description:
                "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
            },
          ),
          type: t.Literal('declined_transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
          }),
        },
        {
          example: {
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
          title: 'Declined Transaction',
          description:
            "If the authorization attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: card_decline`.",
        },
      ),
      t.Null(),
    ]),
    pending_transaction: t.Union([
      t.Object(
        {
          account_id: t.String({
            description: 'The identifier for the account this Pending Transaction belongs to.',
          }),
          amount: t.Integer({
            maximum: 9007199254740991,
            description:
              'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
          }),
          currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
            default: undefined,
          }),
          description: t.String({
            description:
              'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
          }),
          id: t.String({ description: 'The Pending Transaction identifier.' }),
          route_id: t.Union([
            t.String({
              description:
                'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
            }),
            t.Null(),
          ]),
          route_type: t.Union([
            t.String({
              description: 'The type of the route this Pending Transaction came through.',
            }),
            t.Null(),
          ]),
          source: t.Object(
            {
              account_transfer_instruction: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      default: undefined,
                    }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the Account Transfer that led to this Pending Transaction.',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      currency: 'USD',
                      transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                    },
                    title: 'Account Transfer Instruction',
                    description:
                      'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
                  },
                ),
                t.Null(),
              ]),
              ach_transfer_instruction: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the ACH Transfer that led to this Pending Transaction.',
                    }),
                  },
                  {
                    example: { amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' },
                    title: 'ACH Transfer Instruction',
                    description:
                      'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
                  },
                ),
                t.Null(),
              ]),
              card_authorization: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    digital_wallet_token_id: t.Union([
                      t.String({
                        description:
                          'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      }),
                      t.Null(),
                    ]),
                    merchant_acceptor_id: t.String({
                      description:
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                    }),
                    merchant_category_code: t.Union([
                      t.String({
                        description:
                          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      }),
                      t.Null(),
                    ]),
                    merchant_city: t.Union([
                      t.String({ description: 'The city the merchant resides in.' }),
                      t.Null(),
                    ]),
                    merchant_country: t.Union([
                      t.String({ description: 'The country the merchant resides in.' }),
                      t.Null(),
                    ]),
                    merchant_descriptor: t.String({
                      description:
                        'The merchant descriptor of the merchant the card is transacting with.',
                    }),
                    network: t.Literal('visa', {
                      description: 'The payment network used to process this card authorization',
                    }),
                    network_details: t.Object(
                      {
                        visa: t.Object(
                          {
                            electronic_commerce_indicator: t.Union([
                              t.UnionEnum(
                                [
                                  'mail_phone_order',
                                  'recurring',
                                  'installment',
                                  'unknown_mail_phone_order',
                                  'secure_electronic_commerce',
                                  'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  'non_authenticated_security_transaction',
                                  'non_secure_transaction',
                                ],
                                {
                                  description:
                                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                                  default: undefined,
                                },
                              ),
                              t.Null(),
                            ]),
                            point_of_service_entry_mode: t.Union([
                              t.UnionEnum(
                                [
                                  'manual',
                                  'magnetic_stripe_no_cvv',
                                  'optical_code',
                                  'integrated_circuit_card',
                                  'contactless',
                                  'credential_on_file',
                                  'magnetic_stripe',
                                  'contactless_magnetic_stripe',
                                  'integrated_circuit_card_no_cvv',
                                ],
                                {
                                  description:
                                    "The method used to enter the cardholder's primary account number and card expiration date",
                                  default: undefined,
                                },
                              ),
                              t.Null(),
                            ]),
                          },
                          { title: 'Visa', description: 'Fields specific to the `visa` network' },
                        ),
                      },
                      { title: 'Network Details', description: 'Fields specific to the `network`' },
                    ),
                    real_time_decision_id: t.Union([
                      t.String({
                        description:
                          'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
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
                    title: 'Card Authorization',
                    description:
                      'A Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_authorization`.',
                  },
                ),
                t.Null(),
              ]),
              card_route_authorization: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    merchant_acceptor_id: t.String({ description: '' }),
                    merchant_category_code: t.String({ description: '' }),
                    merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_country: t.String({ description: '' }),
                    merchant_descriptor: t.String({ description: '' }),
                    merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                  },
                  {
                    example: {
                      amount: 100,
                      currency: 'USD',
                      merchant_acceptor_id: '6631945550173363',
                      merchant_category_code: '5734',
                      merchant_city: 'New York',
                      merchant_country: 'US',
                      merchant_descriptor: 'THUMP COFFEE',
                      merchant_state: 'NY',
                    },
                    title: 'Deprecated Card Authorization',
                    description:
                      'A Deprecated Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_route_authorization`.',
                  },
                ),
                t.Null(),
              ]),
              category: t.UnionEnum(
                [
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
                ],
                {
                  description:
                    'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                  default: undefined,
                },
              ),
              check_deposit_instruction: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    back_image_file_id: t.Union([
                      t.String({
                        description:
                          'The identifier of the File containing the image of the back of the check that was deposited.',
                      }),
                      t.Null(),
                    ]),
                    check_deposit_id: t.Union([
                      t.String({ description: 'The identifier of the Check Deposit.' }),
                      t.Null(),
                    ]),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    front_image_file_id: t.String({
                      description:
                        'The identifier of the File containing the image of the front of the check that was deposited.',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      back_image_file_id: 'file_26khfk98mzfz90a11oqx',
                      check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                      currency: 'USD',
                      front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                    },
                    title: 'Check Deposit Instruction',
                    description:
                      'A Check Deposit Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_instruction`.',
                  },
                ),
                t.Null(),
              ]),
              check_transfer_instruction: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                      default: undefined,
                    }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the Check Transfer that led to this Pending Transaction.',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      currency: 'USD',
                      transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                    },
                    title: 'Check Transfer Instruction',
                    description:
                      'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_funds_hold: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
                    }),
                    automatically_releases_at: t.Date({
                      description:
                        'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
                      default: undefined,
                    }),
                    held_transaction_id: t.Union([
                      t.String({
                        description: 'The ID of the Transaction for which funds were held.',
                      }),
                      t.Null(),
                    ]),
                    released_at: t.Union([
                      t.Date({
                        description: 'When the hold was released (if it has been released).',
                      }),
                      t.Null(),
                    ]),
                    status: t.UnionEnum(['held', 'complete'], {
                      description: 'The status of the hold.',
                      default: undefined,
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      automatically_releases_at: '2020-01-31T23:59:59Z',
                      currency: 'USD',
                      held_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      released_at: null,
                      status: 'held',
                    },
                    title: 'Inbound Funds Hold',
                    description:
                      'A Inbound Funds Hold object. This field will be present in the JSON response if and only if `category` is equal to `inbound_funds_hold`.',
                  },
                ),
                t.Null(),
              ]),
              wire_drawdown_payment_instruction: t.Union([
                t.Object(
                  {
                    account_number: t.String({ description: '' }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    message_to_recipient: t.String({ description: '' }),
                    routing_number: t.String({ description: '' }),
                  },
                  {
                    example: {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                    },
                    title: 'Wire Drawdown Payment Instruction',
                    description:
                      'A Wire Drawdown Payment Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_instruction`.',
                  },
                ),
                t.Null(),
              ]),
              wire_transfer_instruction: t.Union([
                t.Object(
                  {
                    account_number: t.String({ description: '' }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    message_to_recipient: t.String({ description: '' }),
                    routing_number: t.String({ description: '' }),
                    transfer_id: t.String({ description: '' }),
                  },
                  {
                    example: {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                    title: 'Wire Transfer Instruction',
                    description:
                      'A Wire Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_instruction`.',
                  },
                ),
                t.Null(),
              ]),
            },
            {
              example: {
                ach_transfer_instruction: {
                  amount: 100,
                  transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                },
                category: 'ach_transfer_instruction',
              },
              title: 'Pending Transaction Source',
              description:
                "This is an object giving more details on the network-level event that caused the Pending Transaction. For example, for a card transaction this lists the merchant's industry and location.",
            },
          ),
          status: t.UnionEnum(['pending', 'complete'], {
            description:
              'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
            default: undefined,
          }),
          type: t.Literal('pending_transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
          }),
        },
        {
          example: {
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
          title: 'Pending Transaction',
          description:
            "If the authorization attempt succeeds, this will contain the resulting Pending Transaction object. The Pending Transaction's `source` will be of `category: card_authorization`.",
        },
      ),
      t.Null(),
    ]),
    type: t.Literal('inbound_card_authorization_simulation_result', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_card_authorization_simulation_result`.",
    }),
  },
  {
    example: {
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
    title: 'Inbound Card Authorization Simulation Result',
    description: 'The results of a Card Authorization simulation.',
  },
)

export const InboundDigitalWalletTokenRequestSimulationResultSchema = t.Object(
  {
    decline_reason: t.Union([
      t.UnionEnum(
        ['card_not_active', 'no_verification_method', 'webhook_timed_out', 'webhook_declined'],
        {
          description:
            'If the simulated tokenization attempt was declined, this field contains details as to why.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    digital_wallet_token_id: t.Union([
      t.String({
        description:
          'If the simulated tokenization attempt was accepted, this field contains the id of the Digital Wallet Token that was created.',
      }),
      t.Null(),
    ]),
    type: t.Literal('inbound_digital_wallet_token_request_simulation_result', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_digital_wallet_token_request_simulation_result`.",
    }),
  },
  {
    example: {
      decline_reason: null,
      digital_wallet_token_id: 'digital_wallet_token_izi62go3h51p369jrie0',
      type: 'inbound_digital_wallet_token_request_simulation_result',
    },
    title: 'Inbound Digital Wallet Token Request Simulation Result',
    description: 'The results of a Digital Wallet Token simulation.',
  },
)

export const InboundRealTimePaymentsTransferSimulationResultSchema = t.Object(
  {
    declined_transaction: t.Union([
      t.Object(
        {
          account_id: t.String({
            description: 'The identifier for the Account the Declined Transaction belongs to.',
          }),
          amount: t.Integer({
            maximum: 9007199254740991,
            description:
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
          currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
            default: undefined,
          }),
          description: t.String({ description: 'This is the description the vendor provides.' }),
          id: t.String({ description: 'The Declined Transaction identifier.' }),
          route_id: t.Union([
            t.String({
              description:
                'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
            }),
            t.Null(),
          ]),
          route_type: t.Union([
            t.String({
              description: 'The type of the route this Declined Transaction came through.',
            }),
            t.Null(),
          ]),
          source: t.Object(
            {
              ach_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    originator_company_descriptive_date: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_company_discretionary_data: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_company_id: t.String({ description: '' }),
                    originator_company_name: t.String({ description: '' }),
                    reason: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the ACH transfer was declined.', default: undefined },
                    ),
                    receiver_id_number: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_name: t.Union([t.String({ description: '' }), t.Null()]),
                    trace_number: t.String({ description: '' }),
                  },
                  {
                    example: {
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
                    title: 'ACH Decline',
                    description:
                      'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
                  },
                ),
                t.Null(),
              ]),
              card_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      default: undefined,
                    }),
                    digital_wallet_token_id: t.Union([
                      t.String({
                        description:
                          'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                      }),
                      t.Null(),
                    ]),
                    merchant_acceptor_id: t.String({
                      description:
                        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                    }),
                    merchant_category_code: t.Union([
                      t.String({
                        description:
                          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                      }),
                      t.Null(),
                    ]),
                    merchant_city: t.Union([
                      t.String({ description: 'The city the merchant resides in.' }),
                      t.Null(),
                    ]),
                    merchant_country: t.Union([
                      t.String({ description: 'The country the merchant resides in.' }),
                      t.Null(),
                    ]),
                    merchant_descriptor: t.String({
                      description:
                        'The merchant descriptor of the merchant the card is transacting with.',
                    }),
                    merchant_state: t.Union([
                      t.String({ description: 'The state the merchant resides in.' }),
                      t.Null(),
                    ]),
                    network: t.Literal('visa', {
                      description: 'The payment network used to process this card authorization',
                    }),
                    network_details: t.Object(
                      {
                        visa: t.Object(
                          {
                            electronic_commerce_indicator: t.Union([
                              t.UnionEnum(
                                [
                                  'mail_phone_order',
                                  'recurring',
                                  'installment',
                                  'unknown_mail_phone_order',
                                  'secure_electronic_commerce',
                                  'non_authenticated_security_transaction_at_3ds_capable_merchant',
                                  'non_authenticated_security_transaction',
                                  'non_secure_transaction',
                                ],
                                {
                                  description:
                                    "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                                  default: undefined,
                                },
                              ),
                              t.Null(),
                            ]),
                            point_of_service_entry_mode: t.Union([
                              t.UnionEnum(
                                [
                                  'manual',
                                  'magnetic_stripe_no_cvv',
                                  'optical_code',
                                  'integrated_circuit_card',
                                  'contactless',
                                  'credential_on_file',
                                  'magnetic_stripe',
                                  'contactless_magnetic_stripe',
                                  'integrated_circuit_card_no_cvv',
                                ],
                                {
                                  description:
                                    "The method used to enter the cardholder's primary account number and card expiration date",
                                  default: undefined,
                                },
                              ),
                              t.Null(),
                            ]),
                          },
                          { title: 'Visa', description: 'Fields specific to the `visa` network' },
                        ),
                      },
                      { title: 'Network Details', description: 'Fields specific to the `network`' },
                    ),
                    real_time_decision_id: t.Union([
                      t.String({
                        description:
                          'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                      }),
                      t.Null(),
                    ]),
                    reason: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the transaction was declined.', default: undefined },
                    ),
                  },
                  {
                    example: {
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
                    title: 'Card Decline',
                    description:
                      'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
                  },
                ),
                t.Null(),
              ]),
              card_route_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      default: undefined,
                    }),
                    merchant_acceptor_id: t.String({ description: '' }),
                    merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_country: t.String({ description: '' }),
                    merchant_descriptor: t.String({ description: '' }),
                    merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                  },
                  {
                    example: {
                      amount: -1000,
                      currency: 'USD',
                      merchant_acceptor_id: '372909060886',
                      merchant_category_code: '5998',
                      merchant_city: '5364086000',
                      merchant_country: 'USA',
                      merchant_descriptor: 'TENTS R US',
                      merchant_state: 'CA',
                    },
                    title: 'Deprecated Card Decline',
                    description:
                      'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
                  },
                ),
                t.Null(),
              ]),
              category: t.UnionEnum(
                [
                  'ach_decline',
                  'card_decline',
                  'check_decline',
                  'inbound_real_time_payments_transfer_decline',
                  'international_ach_decline',
                  'card_route_decline',
                  'other',
                ],
                {
                  description:
                    'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                  default: undefined,
                },
              ),
              check_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    auxiliary_on_us: t.Union([t.String({ description: '' }), t.Null()]),
                    reason: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the check was declined.', default: undefined },
                    ),
                  },
                  {
                    example: {
                      amount: -1000,
                      auxiliary_on_us: '99999',
                      reason: 'insufficient_funds',
                    },
                    title: 'Check Decline',
                    description:
                      'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_real_time_payments_transfer_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    creditor_name: t.String({
                      description:
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      default: undefined,
                    }),
                    debtor_account_number: t.String({
                      description: 'The account number of the account that sent the transfer.',
                    }),
                    debtor_name: t.String({
                      description: 'The name provided by the sender of the transfer.',
                    }),
                    debtor_routing_number: t.String({
                      description: 'The routing number of the account that sent the transfer.',
                    }),
                    reason: t.UnionEnum(
                      [
                        'account_number_canceled',
                        'account_number_disabled',
                        'group_locked',
                        'entity_not_active',
                        'real_time_payments_not_enabled',
                      ],
                      { description: 'Why the transfer was declined.', default: undefined },
                    ),
                    remittance_information: t.Union([
                      t.String({
                        description: 'Additional information included with the transfer.',
                      }),
                      t.Null(),
                    ]),
                    transaction_identification: t.String({
                      description:
                        'The Real Time Payments network identification of the declined transfer.',
                    }),
                  },
                  {
                    example: {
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
                    title: 'Inbound Real Time Payments Transfer Decline',
                    description:
                      'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
                  },
                ),
                t.Null(),
              ]),
              international_ach_decline: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    destination_country_code: t.String({ description: '' }),
                    destination_currency_code: t.String({ description: '' }),
                    foreign_exchange_indicator: t.String({ description: '' }),
                    foreign_exchange_reference: t.Union([t.String({ description: '' }), t.Null()]),
                    foreign_exchange_reference_indicator: t.String({ description: '' }),
                    foreign_payment_amount: t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                    foreign_trace_number: t.Union([t.String({ description: '' }), t.Null()]),
                    international_transaction_type_code: t.String({ description: '' }),
                    originating_currency_code: t.String({ description: '' }),
                    originating_depository_financial_institution_branch_country: t.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id: t.String({ description: '' }),
                    originating_depository_financial_institution_id_qualifier: t.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_name: t.String({
                      description: '',
                    }),
                    originator_city: t.String({ description: '' }),
                    originator_company_entry_description: t.String({ description: '' }),
                    originator_country: t.String({ description: '' }),
                    originator_identification: t.String({ description: '' }),
                    originator_name: t.String({ description: '' }),
                    originator_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_state_or_province: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_street_address: t.String({ description: '' }),
                    payment_related_information: t.Union([t.String({ description: '' }), t.Null()]),
                    payment_related_information2: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    receiver_city: t.String({ description: '' }),
                    receiver_country: t.String({ description: '' }),
                    receiver_identification_number: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    receiver_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_street_address: t.String({ description: '' }),
                    receiving_company_or_individual_name: t.String({ description: '' }),
                    receiving_depository_financial_institution_country: t.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_id: t.String({ description: '' }),
                    receiving_depository_financial_institution_id_qualifier: t.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_name: t.String({ description: '' }),
                    trace_number: t.String({ description: '' }),
                  },
                  {
                    example: {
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
                    title: 'International ACH Decline',
                    description:
                      'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
                  },
                ),
                t.Null(),
              ]),
            },
            {
              example: {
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
              title: 'Declined Transaction Source',
              description:
                "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
            },
          ),
          type: t.Literal('declined_transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
          }),
        },
        {
          example: {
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
          title: 'Declined Transaction',
          description:
            "If the Real Time Payments Transfer attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: inbound_real_time_payments_transfer_decline`.",
        },
      ),
      t.Null(),
    ]),
    transaction: t.Union([
      t.Object(
        {
          account_id: t.String({
            description: 'The identifier for the Account the Transaction belongs to.',
          }),
          amount: t.Integer({
            maximum: 9007199254740991,
            description:
              'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
          created_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
          currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
            default: undefined,
          }),
          description: t.String({
            description:
              'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
          }),
          id: t.String({ description: 'The Transaction identifier.' }),
          route_id: t.Union([
            t.String({
              description:
                'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
            }),
            t.Null(),
          ]),
          route_type: t.Union([
            t.String({ description: 'The type of the route this Transaction came through.' }),
            t.Null(),
          ]),
          source: t.Object(
            {
              account_transfer_intention: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                      default: undefined,
                    }),
                    description: t.String({
                      description: 'The description you chose to give the transfer.',
                    }),
                    destination_account_id: t.String({
                      description:
                        'The identifier of the Account to where the Account Transfer was sent.',
                    }),
                    source_account_id: t.String({
                      description:
                        'The identifier of the Account from where the Account Transfer was sent.',
                    }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the Account Transfer that led to this Pending Transaction.',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      currency: 'USD',
                      description: 'Frederick S. Holmes',
                      destination_account_id: 'account_uf16sut2ct5bevmq3eh',
                      source_account_id: 'account_in71c4amph0vgo2qllky',
                      transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                    },
                    title: 'Account Transfer Intention',
                    description:
                      'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
                  },
                ),
                t.Null(),
              ]),
              ach_check_conversion: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    file_id: t.String({
                      description:
                        'The identifier of the File containing an image of the returned check.',
                    }),
                  },
                  {
                    example: { amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' },
                    title: 'ACH Check Conversion',
                    description:
                      'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                  },
                ),
                t.Null(),
              ]),
              ach_check_conversion_return: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    return_reason_code: t.String({ description: 'Why the transfer was returned.' }),
                  },
                  {
                    example: { amount: 100, return_reason_code: '' },
                    title: 'ACH Check Conversion Return',
                    description:
                      'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                  },
                ),
                t.Null(),
              ]),
              ach_transfer_intention: t.Union([
                t.Object(
                  {
                    account_number: t.String({ description: '' }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    routing_number: t.String({ description: '' }),
                    statement_descriptor: t.String({ description: '' }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the ACH Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    example: {
                      account_number: '987654321',
                      amount: 100,
                      routing_number: '101050001',
                      statement_descriptor: 'Frederick S. Holmes',
                      transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                    },
                    title: 'ACH Transfer Intention',
                    description:
                      'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
                  },
                ),
                t.Null(),
              ]),
              ach_transfer_rejection: t.Union([
                t.Object(
                  {
                    transfer_id: t.String({
                      description:
                        'The identifier of the ACH Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    example: { transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' },
                    title: 'ACH Transfer Rejection',
                    description:
                      'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                  },
                ),
                t.Null(),
              ]),
              ach_transfer_return: t.Union([
                t.Object(
                  {
                    created_at: t.Date({
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                    }),
                    return_reason_code: t.UnionEnum(
                      [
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
                      ],
                      { description: 'Why the ACH Transfer was returned.', default: undefined },
                    ),
                    transaction_id: t.String({
                      description:
                        'The identifier of the Tranasaction associated with this return.',
                    }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the ACH Transfer associated with this return.',
                    }),
                  },
                  {
                    example: {
                      created_at: '2020-01-31T23:59:59Z',
                      return_reason_code: 'insufficient_fund',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                    },
                    title: 'ACH Transfer Return',
                    description:
                      'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
                  },
                ),
                t.Null(),
              ]),
              card_dispute_acceptance: t.Union([
                t.Object(
                  {
                    accepted_at: t.Date({
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                    }),
                    card_dispute_id: t.String({
                      description: 'The identifier of the Card Dispute that was accepted.',
                    }),
                    transaction_id: t.Union([
                      t.String({
                        description:
                          'The identifier of the Transaction that was created to return the disputed funds to your account.',
                      }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
                      accepted_at: '2020-01-31T23:59:59Z',
                      card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                    title: 'Card Dispute Acceptance',
                    description:
                      'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                  },
                ),
                t.Null(),
              ]),
              card_refund: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    card_settlement_transaction_id: t.Union([
                      t.String({
                        description: 'The identifier for the Transaction this refunds, if any.',
                      }),
                      t.Null(),
                    ]),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    type: t.Literal('card_refund', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `card_refund`.",
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      currency: 'USD',
                      type: 'card_refund',
                    },
                    title: 'Card Refund',
                    description:
                      'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
                  },
                ),
                t.Null(),
              ]),
              card_route_refund: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                      default: undefined,
                    }),
                    merchant_acceptor_id: t.String({ description: '' }),
                    merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_country: t.String({ description: '' }),
                    merchant_descriptor: t.String({ description: '' }),
                    merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                  },
                  {
                    example: {
                      amount: 1000,
                      currency: 'USD',
                      merchant_acceptor_id: '372909060886',
                      merchant_category_code: '5998',
                      merchant_city: '5364086000',
                      merchant_country: 'USA',
                      merchant_descriptor: 'TENTS R US',
                      merchant_state: 'CA',
                    },
                    title: 'Deprecated Card Refund',
                    description:
                      'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
                  },
                ),
                t.Null(),
              ]),
              card_route_settlement: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                      default: undefined,
                    }),
                    merchant_acceptor_id: t.String({ description: '' }),
                    merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_country: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_descriptor: t.String({ description: '' }),
                    merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                  },
                  {
                    example: {
                      amount: 1000,
                      currency: 'USD',
                      merchant_acceptor_id: '372909060886',
                      merchant_category_code: '5998',
                      merchant_city: '5364086000',
                      merchant_country: 'USA',
                      merchant_descriptor: 'TENTS R US',
                      merchant_state: 'CA',
                    },
                    title: 'Deprecated Card Settlement',
                    description:
                      'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
                  },
                ),
                t.Null(),
              ]),
              card_settlement: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                      default: undefined,
                    }),
                    merchant_category_code: t.String({ description: '' }),
                    merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_country: t.String({ description: '' }),
                    merchant_name: t.Union([t.String({ description: '' }), t.Null()]),
                    merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                    pending_transaction_id: t.Union([
                      t.String({
                        description:
                          'The identifier of the Pending Transaction associated with this Transaction.',
                      }),
                      t.Null(),
                    ]),
                    presentment_amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's presentment currency.",
                    }),
                    presentment_currency: t.String({
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                    }),
                    type: t.Literal('card_settlement', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                    }),
                  },
                  {
                    example: {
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
                    title: 'Card Settlement',
                    description:
                      'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
                  },
                ),
                t.Null(),
              ]),
              category: t.UnionEnum(
                [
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
                ],
                {
                  description:
                    'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                  default: undefined,
                },
              ),
              check_deposit_acceptance: t.Union([
                t.Object(
                  {
                    account_number: t.String({
                      description: 'The account number printed on the check.',
                    }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    auxiliary_on_us: t.Union([
                      t.String({
                        description:
                          'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                      }),
                      t.Null(),
                    ]),
                    check_deposit_id: t.String({
                      description: 'The ID of the Check Deposit that was accepted.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    routing_number: t.String({
                      description: 'The routing number printed on the check.',
                    }),
                    serial_number: t.Union([
                      t.String({
                        description:
                          'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                      }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
                      account_number: '987654321',
                      amount: 100,
                      auxiliary_on_us: '101',
                      check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                      currency: 'USD',
                      routing_number: '101050001',
                      serial_number: null,
                    },
                    title: 'Check Deposit Acceptance',
                    description:
                      'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
                  },
                ),
                t.Null(),
              ]),
              check_deposit_return: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    check_deposit_id: t.String({
                      description: 'The identifier of the Check Deposit that was returned.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    return_reason: t.UnionEnum(
                      [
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
                      ],
                      { description: '', default: undefined },
                    ),
                    returned_at: t.Date({
                      description:
                        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                    }),
                    transaction_id: t.String({
                      description:
                        'The identifier of the transaction that reversed the original check deposit transaction.',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                      currency: 'USD',
                      return_reason: 'insufficient_funds',
                      returned_at: '2020-01-31T23:59:59Z',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                    title: 'Check Deposit Return',
                    description:
                      'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
                  },
                ),
                t.Null(),
              ]),
              check_transfer_intention: t.Union([
                t.Object(
                  {
                    address_city: t.String({ description: "The city of the check's destination." }),
                    address_line1: t.String({
                      description: "The street address of the check's destination.",
                    }),
                    address_line2: t.Union([
                      t.String({
                        description: "The second line of the address of the check's destination.",
                      }),
                      t.Null(),
                    ]),
                    address_state: t.String({
                      description: "The state of the check's destination.",
                    }),
                    address_zip: t.String({
                      description: "The postal code of the check's destination.",
                    }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The transfer amount in USD cents.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                      default: undefined,
                    }),
                    recipient_name: t.String({
                      description: 'The name that will be printed on the check.',
                    }),
                    transfer_id: t.String({
                      description:
                        'The identifier of the Check Transfer with which this is associated.',
                    }),
                  },
                  {
                    example: {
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
                    title: 'Check Transfer Intention',
                    description:
                      'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
                  },
                ),
                t.Null(),
              ]),
              check_transfer_rejection: t.Union([
                t.Object(
                  {
                    transfer_id: t.String({
                      description:
                        'The identifier of the Check Transfer that led to this Transaction.',
                    }),
                  },
                  {
                    example: { transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
                    title: 'Check Transfer Rejection',
                    description:
                      'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                  },
                ),
                t.Null(),
              ]),
              check_transfer_return: t.Union([
                t.Object(
                  {
                    file_id: t.Union([
                      t.String({
                        description:
                          'If available, a document with additional information about the return.',
                      }),
                      t.Null(),
                    ]),
                    transfer_id: t.String({
                      description: 'The identifier of the returned Check Transfer.',
                    }),
                  },
                  {
                    example: { file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
                    title: 'Check Transfer Return',
                    description:
                      'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                  },
                ),
                t.Null(),
              ]),
              check_transfer_stop_payment_request: t.Union([
                t.Object(
                  {
                    requested_at: t.Date({
                      description: 'The time the stop-payment was requested.',
                    }),
                    transaction_id: t.String({
                      description: 'The transaction ID of the corresponding credit transaction.',
                    }),
                    transfer_id: t.String({
                      description: 'The ID of the check transfer that was stopped.',
                    }),
                    type: t.Literal('check_transfer_stop_payment_request', {
                      description:
                        "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                    }),
                  },
                  {
                    example: {
                      requested_at: '2020-01-31T23:59:59Z',
                      transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                      transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                      type: 'check_transfer_stop_payment_request',
                    },
                    title: 'Check Transfer Stop Payment Request',
                    description:
                      'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
                  },
                ),
                t.Null(),
              ]),
              dispute_resolution: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                    disputed_transaction_id: t.String({
                      description: 'The identifier of the Transaction that was disputed.',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      currency: 'USD',
                      disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    },
                    title: 'Dispute Resolution',
                    description:
                      'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                  },
                ),
                t.Null(),
              ]),
              empyreal_cash_deposit: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    bag_id: t.String({ description: '' }),
                    deposit_date: t.Date({ description: '' }),
                  },
                  {
                    example: { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
                    title: 'Empyreal Cash Deposit',
                    description:
                      'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_ach_transfer: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    originator_company_descriptive_date: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_company_discretionary_data: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_company_entry_description: t.String({ description: '' }),
                    originator_company_id: t.String({ description: '' }),
                    originator_company_name: t.String({ description: '' }),
                    receiver_id_number: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_name: t.Union([t.String({ description: '' }), t.Null()]),
                    trace_number: t.String({ description: '' }),
                  },
                  {
                    example: {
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
                    title: 'Inbound ACH Transfer',
                    description:
                      'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_check: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    check_front_image_file_id: t.Union([t.String({ description: '' }), t.Null()]),
                    check_number: t.Union([t.String({ description: '' }), t.Null()]),
                    check_rear_image_file_id: t.Union([t.String({ description: '' }), t.Null()]),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                      default: undefined,
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      check_number: '       00000123',
                      check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                      currency: 'USD',
                    },
                    title: 'Inbound Check',
                    description:
                      'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_international_ach_transfer: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                    }),
                    destination_country_code: t.String({ description: '' }),
                    destination_currency_code: t.String({ description: '' }),
                    foreign_exchange_indicator: t.String({ description: '' }),
                    foreign_exchange_reference: t.Union([t.String({ description: '' }), t.Null()]),
                    foreign_exchange_reference_indicator: t.String({ description: '' }),
                    foreign_payment_amount: t.Integer({
                      maximum: 9007199254740991,
                      description: '',
                    }),
                    foreign_trace_number: t.Union([t.String({ description: '' }), t.Null()]),
                    international_transaction_type_code: t.String({ description: '' }),
                    originating_currency_code: t.String({ description: '' }),
                    originating_depository_financial_institution_branch_country: t.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_id: t.String({ description: '' }),
                    originating_depository_financial_institution_id_qualifier: t.String({
                      description: '',
                    }),
                    originating_depository_financial_institution_name: t.String({
                      description: '',
                    }),
                    originator_city: t.String({ description: '' }),
                    originator_company_entry_description: t.String({ description: '' }),
                    originator_country: t.String({ description: '' }),
                    originator_identification: t.String({ description: '' }),
                    originator_name: t.String({ description: '' }),
                    originator_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_state_or_province: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_street_address: t.String({ description: '' }),
                    payment_related_information: t.Union([t.String({ description: '' }), t.Null()]),
                    payment_related_information2: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    receiver_city: t.String({ description: '' }),
                    receiver_country: t.String({ description: '' }),
                    receiver_identification_number: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    receiver_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
                    receiver_street_address: t.String({ description: '' }),
                    receiving_company_or_individual_name: t.String({ description: '' }),
                    receiving_depository_financial_institution_country: t.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_id: t.String({ description: '' }),
                    receiving_depository_financial_institution_id_qualifier: t.String({
                      description: '',
                    }),
                    receiving_depository_financial_institution_name: t.String({ description: '' }),
                    trace_number: t.String({ description: '' }),
                  },
                  {
                    example: {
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
                    title: 'Inbound International ACH Transfer',
                    description:
                      'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_real_time_payments_transfer_confirmation: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                    }),
                    creditor_name: t.String({
                      description:
                        'The name the sender of the transfer specified as the recipient of the transfer.',
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                      default: undefined,
                    }),
                    debtor_account_number: t.String({
                      description: 'The account number of the account that sent the transfer.',
                    }),
                    debtor_name: t.String({
                      description: 'The name provided by the sender of the transfer.',
                    }),
                    debtor_routing_number: t.String({
                      description: 'The routing number of the account that sent the transfer.',
                    }),
                    remittance_information: t.Union([
                      t.String({
                        description: 'Additional information included with the transfer.',
                      }),
                      t.Null(),
                    ]),
                    transaction_identification: t.String({
                      description: 'The Real Time Payments network identification of the transfer',
                    }),
                  },
                  {
                    example: {
                      amount: 100,
                      creditor_name: 'Ian Crease',
                      currency: 'USD',
                      debtor_account_number: '987654321',
                      debtor_name: 'National Phonograph Company',
                      debtor_routing_number: '101050001',
                      remittance_information: 'Invoice 29582',
                      transaction_identification: '20220501234567891T1BSLZO01745013025',
                    },
                    title: 'Inbound Real Time Payments Transfer Confirmation',
                    description:
                      'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_wire_drawdown_payment: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    beneficiary_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_name: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_reference: t.Union([t.String({ description: '' }), t.Null()]),
                    description: t.String({ description: '' }),
                    input_message_accountability_data: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_name: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_to_beneficiary_information: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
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
                    title: 'Inbound Wire Drawdown Payment',
                    description:
                      'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_wire_drawdown_payment_reversal: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The amount that was reversed.',
                    }),
                    description: t.String({
                      description: 'The description on the reversal message from Fedwire.',
                    }),
                    input_cycle_date: t.Date({
                      description: 'The Fedwire cycle date for the wire reversal.',
                    }),
                    input_message_accountability_data: t.String({
                      description: 'The Fedwire transaction identifier.',
                    }),
                    input_sequence_number: t.String({
                      description: 'The Fedwire sequence number.',
                    }),
                    input_source: t.String({ description: 'The Fedwire input source identifier.' }),
                    previous_message_input_cycle_date: t.Date({
                      description:
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                    }),
                    previous_message_input_message_accountability_data: t.String({
                      description:
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                    }),
                    previous_message_input_sequence_number: t.String({
                      description:
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                    }),
                    previous_message_input_source: t.String({
                      description:
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                    }),
                  },
                  {
                    example: {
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
                    title: 'Inbound Wire Drawdown Payment Reversal',
                    description:
                      'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_wire_reversal: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The amount that was reversed.',
                    }),
                    description: t.String({
                      description: 'The description on the reversal message from Fedwire.',
                    }),
                    financial_institution_to_financial_institution_information: t.Union([
                      t.String({
                        description:
                          'Additional financial institution information included in the wire reversal.',
                      }),
                      t.Null(),
                    ]),
                    input_cycle_date: t.Date({
                      description: 'The Fedwire cycle date for the wire reversal.',
                    }),
                    input_message_accountability_data: t.String({
                      description: 'The Fedwire transaction identifier.',
                    }),
                    input_sequence_number: t.String({
                      description: 'The Fedwire sequence number.',
                    }),
                    input_source: t.String({ description: 'The Fedwire input source identifier.' }),
                    previous_message_input_cycle_date: t.Date({
                      description:
                        'The Fedwire cycle date for the wire transfer that was reversed.',
                    }),
                    previous_message_input_message_accountability_data: t.String({
                      description:
                        'The Fedwire transaction identifier for the wire transfer that was reversed.',
                    }),
                    previous_message_input_sequence_number: t.String({
                      description:
                        'The Fedwire sequence number for the wire transfer that was reversed.',
                    }),
                    previous_message_input_source: t.String({
                      description:
                        'The Fedwire input source identifier for the wire transfer that was reversed.',
                    }),
                    receiver_financial_institution_information: t.Union([
                      t.String({
                        description:
                          'Information included in the wire reversal for the receiving financial institution.',
                      }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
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
                    title: 'Inbound Wire Reversal',
                    description:
                      'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
                  },
                ),
                t.Null(),
              ]),
              inbound_wire_transfer: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    beneficiary_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_name: t.Union([t.String({ description: '' }), t.Null()]),
                    beneficiary_reference: t.Union([t.String({ description: '' }), t.Null()]),
                    description: t.String({ description: '' }),
                    input_message_accountability_data: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_name: t.Union([t.String({ description: '' }), t.Null()]),
                    originator_to_beneficiary_information: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_to_beneficiary_information_line1: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_to_beneficiary_information_line2: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_to_beneficiary_information_line3: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                    originator_to_beneficiary_information_line4: t.Union([
                      t.String({ description: '' }),
                      t.Null(),
                    ]),
                  },
                  {
                    example: {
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
                    title: 'Inbound Wire Transfer',
                    description:
                      'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
                  },
                ),
                t.Null(),
              ]),
              interest_payment: t.Union([
                t.Object(
                  {
                    accrued_on_account_id: t.Union([
                      t.String({ description: 'The account on which the interest was accrued.' }),
                      t.Null(),
                    ]),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      default: undefined,
                    }),
                    period_end: t.Date({
                      description:
                        'The end of the period for which this transaction paid interest.',
                    }),
                    period_start: t.Date({
                      description:
                        'The start of the period for which this transaction paid interest.',
                    }),
                  },
                  {
                    example: {
                      accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                      amount: 100,
                      currency: 'USD',
                      period_end: '2023-03-31T23:59:59Z',
                      period_start: '2023-03-01T00:00:00Z',
                    },
                    title: 'Interest Payment',
                    description:
                      'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
                  },
                ),
                t.Null(),
              ]),
              internal_source: t.Union([
                t.Object(
                  {
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                    }),
                    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                      description:
                        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                      default: undefined,
                    }),
                    reason: t.UnionEnum(
                      [
                        'bank_migration',
                        'cashback',
                        'empyreal_adjustment',
                        'error',
                        'error_correction',
                        'fees',
                        'interest',
                        'sample_funds',
                        'sample_funds_return',
                      ],
                      { description: '', default: undefined },
                    ),
                  },
                  {
                    example: { amount: 100, currency: 'USD', reason: 'sample_funds' },
                    title: 'Internal Source',
                    description:
                      'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                  },
                ),
                t.Null(),
              ]),
              sample_funds: t.Union([
                t.Object(
                  { originator: t.String({ description: 'Where the sample funds came from.' }) },
                  {
                    example: { originator: 'dashboard' },
                    title: 'Sample Funds',
                    description:
                      'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                  },
                ),
                t.Null(),
              ]),
              wire_drawdown_payment_intention: t.Union([
                t.Object(
                  {
                    account_number: t.String({ description: '' }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The transfer amount in USD cents.',
                    }),
                    message_to_recipient: t.String({ description: '' }),
                    routing_number: t.String({ description: '' }),
                    transfer_id: t.String({ description: '' }),
                  },
                  {
                    example: {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                    title: 'Wire Drawdown Payment Intention',
                    description:
                      'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
                  },
                ),
                t.Null(),
              ]),
              wire_drawdown_payment_rejection: t.Union([
                t.Object(
                  { transfer_id: t.String({ description: '' }) },
                  {
                    example: { transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' },
                    title: 'Wire Drawdown Payment Rejection',
                    description:
                      'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                  },
                ),
                t.Null(),
              ]),
              wire_transfer_intention: t.Union([
                t.Object(
                  {
                    account_number: t.String({ description: 'The destination account number.' }),
                    amount: t.Integer({
                      maximum: 9007199254740991,
                      description: 'The transfer amount in USD cents.',
                    }),
                    message_to_recipient: t.String({
                      description: "The message that will show on the recipient's bank statement.",
                    }),
                    routing_number: t.String({
                      description:
                        "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                    }),
                    transfer_id: t.String({ description: '' }),
                  },
                  {
                    example: {
                      account_number: '987654321',
                      amount: 100,
                      message_to_recipient: 'HELLO',
                      routing_number: '101050001',
                      transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                    },
                    title: 'Wire Transfer Intention',
                    description:
                      'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
                  },
                ),
                t.Null(),
              ]),
              wire_transfer_rejection: t.Union([
                t.Object(
                  { transfer_id: t.String({ description: '' }) },
                  {
                    example: { transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' },
                    title: 'Wire Transfer Rejection',
                    description:
                      'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                  },
                ),
                t.Null(),
              ]),
            },
            {
              example: {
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
              title: 'Transaction Source',
              description:
                'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
            },
          ),
          type: t.Literal('transaction', {
            description:
              "A constant representing the object's type. For this resource it will always be `transaction`.",
          }),
        },
        {
          example: {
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
          title: 'Transaction',
          description:
            "If the Real Time Payments Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_real_time_payments_transfer_confirmation`.",
        },
      ),
      t.Null(),
    ]),
    type: t.Literal('inbound_real_time_payments_transfer_simulation_result', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_real_time_payments_transfer_simulation_result`.",
    }),
  },
  {
    example: {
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
    title: 'Inbound Real Time Payments Transfer Simulation Result',
    description: 'The results of an inbound Real Time Payments Transfer simulation.',
  },
)

export const InboundWireDrawdownRequestSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description: 'The amount being requested in cents.',
    }),
    beneficiary_account_number: t.String({
      description: "The drawdown request's beneficiary's account number.",
    }),
    beneficiary_address_line1: t.Union([
      t.String({ description: "Line 1 of the drawdown request's beneficiary's address." }),
      t.Null(),
    ]),
    beneficiary_address_line2: t.Union([
      t.String({ description: "Line 2 of the drawdown request's beneficiary's address." }),
      t.Null(),
    ]),
    beneficiary_address_line3: t.Union([
      t.String({ description: "Line 3 of the drawdown request's beneficiary's address." }),
      t.Null(),
    ]),
    beneficiary_name: t.Union([
      t.String({ description: "The drawdown request's beneficiary's name." }),
      t.Null(),
    ]),
    beneficiary_routing_number: t.String({
      description: "The drawdown request's beneficiary's routing number.",
    }),
    currency: t.String({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
    }),
    id: t.String({ description: 'The Wire drawdown request identifier.' }),
    message_to_recipient: t.Union([
      t.String({ description: "A message from the drawdown request's originator." }),
      t.Null(),
    ]),
    originator_account_number: t.String({
      description: "The drawdown request's originator's account number.",
    }),
    originator_address_line1: t.Union([
      t.String({ description: "Line 1 of the drawdown request's originator's address." }),
      t.Null(),
    ]),
    originator_address_line2: t.Union([
      t.String({ description: "Line 2 of the drawdown request's originator's address." }),
      t.Null(),
    ]),
    originator_address_line3: t.Union([
      t.String({ description: "Line 3 of the drawdown request's originator's address." }),
      t.Null(),
    ]),
    originator_name: t.Union([
      t.String({ description: "The drawdown request's originator's name." }),
      t.Null(),
    ]),
    originator_routing_number: t.String({
      description: "The drawdown request's originator's routing number.",
    }),
    originator_to_beneficiary_information_line1: t.Union([
      t.String({
        description:
          'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
      }),
      t.Null(),
    ]),
    originator_to_beneficiary_information_line2: t.Union([
      t.String({
        description:
          'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
      }),
      t.Null(),
    ]),
    originator_to_beneficiary_information_line3: t.Union([
      t.String({
        description:
          'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
      }),
      t.Null(),
    ]),
    originator_to_beneficiary_information_line4: t.Union([
      t.String({
        description:
          'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
      }),
      t.Null(),
    ]),
    recipient_account_number_id: t.String({
      description:
        'The Account Number from which the recipient of this request is being requested to send funds.',
    }),
    type: t.Literal('inbound_wire_drawdown_request', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_wire_drawdown_request`.",
    }),
  },
  {
    example: {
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
    title: 'Inbound Wire Drawdown Request',
    description:
      'Inbound wire drawdown requests are requests from someone else to send them a wire. This feature is in beta; reach out to [support@increase.com](mailto:support@increase.com) to learn more.',
  },
)

export const InboundWireDrawdownRequestListSchema = t.Object(
  {
    data: t.Array(InboundWireDrawdownRequestSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Inbound Wire Drawdown Request List',
    description: 'A list of Inbound Wire Drawdown Request objects',
  },
)

export const InboundWireTransferSimulationResultSchema = t.Object(
  {
    transaction: t.Object(
      {
        account_id: t.String({
          description: 'The identifier for the Account the Transaction belongs to.',
        }),
        amount: t.Integer({
          maximum: 9007199254740991,
          description:
            'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
        }),
        created_at: t.Date({
          description:
            'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
        }),
        currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
          description:
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
          default: undefined,
        }),
        description: t.String({
          description:
            'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
        }),
        id: t.String({ description: 'The Transaction identifier.' }),
        route_id: t.Union([
          t.String({
            description:
              'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
          }),
          t.Null(),
        ]),
        route_type: t.Union([
          t.String({ description: 'The type of the route this Transaction came through.' }),
          t.Null(),
        ]),
        source: t.Object(
          {
            account_transfer_intention: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                    default: undefined,
                  }),
                  description: t.String({
                    description: 'The description you chose to give the transfer.',
                  }),
                  destination_account_id: t.String({
                    description:
                      'The identifier of the Account to where the Account Transfer was sent.',
                  }),
                  source_account_id: t.String({
                    description:
                      'The identifier of the Account from where the Account Transfer was sent.',
                  }),
                  transfer_id: t.String({
                    description:
                      'The identifier of the Account Transfer that led to this Pending Transaction.',
                  }),
                },
                {
                  example: {
                    amount: 100,
                    currency: 'USD',
                    description: 'Frederick S. Holmes',
                    destination_account_id: 'account_uf16sut2ct5bevmq3eh',
                    source_account_id: 'account_in71c4amph0vgo2qllky',
                    transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                  },
                  title: 'Account Transfer Intention',
                  description:
                    'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
                },
              ),
              t.Null(),
            ]),
            ach_check_conversion: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  file_id: t.String({
                    description:
                      'The identifier of the File containing an image of the returned check.',
                  }),
                },
                {
                  example: { amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' },
                  title: 'ACH Check Conversion',
                  description:
                    'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                },
              ),
              t.Null(),
            ]),
            ach_check_conversion_return: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  return_reason_code: t.String({ description: 'Why the transfer was returned.' }),
                },
                {
                  example: { amount: 100, return_reason_code: '' },
                  title: 'ACH Check Conversion Return',
                  description:
                    'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                },
              ),
              t.Null(),
            ]),
            ach_transfer_intention: t.Union([
              t.Object(
                {
                  account_number: t.String({ description: '' }),
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  routing_number: t.String({ description: '' }),
                  statement_descriptor: t.String({ description: '' }),
                  transfer_id: t.String({
                    description: 'The identifier of the ACH Transfer that led to this Transaction.',
                  }),
                },
                {
                  example: {
                    account_number: '987654321',
                    amount: 100,
                    routing_number: '101050001',
                    statement_descriptor: 'Frederick S. Holmes',
                    transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                  },
                  title: 'ACH Transfer Intention',
                  description:
                    'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
                },
              ),
              t.Null(),
            ]),
            ach_transfer_rejection: t.Union([
              t.Object(
                {
                  transfer_id: t.String({
                    description: 'The identifier of the ACH Transfer that led to this Transaction.',
                  }),
                },
                {
                  example: { transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' },
                  title: 'ACH Transfer Rejection',
                  description:
                    'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                },
              ),
              t.Null(),
            ]),
            ach_transfer_return: t.Union([
              t.Object(
                {
                  created_at: t.Date({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                  }),
                  return_reason_code: t.UnionEnum(
                    [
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
                    ],
                    { description: 'Why the ACH Transfer was returned.', default: undefined },
                  ),
                  transaction_id: t.String({
                    description: 'The identifier of the Tranasaction associated with this return.',
                  }),
                  transfer_id: t.String({
                    description: 'The identifier of the ACH Transfer associated with this return.',
                  }),
                },
                {
                  example: {
                    created_at: '2020-01-31T23:59:59Z',
                    return_reason_code: 'insufficient_fund',
                    transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
                  },
                  title: 'ACH Transfer Return',
                  description:
                    'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
                },
              ),
              t.Null(),
            ]),
            card_dispute_acceptance: t.Union([
              t.Object(
                {
                  accepted_at: t.Date({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                  }),
                  card_dispute_id: t.String({
                    description: 'The identifier of the Card Dispute that was accepted.',
                  }),
                  transaction_id: t.Union([
                    t.String({
                      description:
                        'The identifier of the Transaction that was created to return the disputed funds to your account.',
                    }),
                    t.Null(),
                  ]),
                },
                {
                  example: {
                    accepted_at: '2020-01-31T23:59:59Z',
                    card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                    transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                  title: 'Card Dispute Acceptance',
                  description:
                    'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                },
              ),
              t.Null(),
            ]),
            card_refund: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  card_settlement_transaction_id: t.Union([
                    t.String({
                      description: 'The identifier for the Transaction this refunds, if any.',
                    }),
                    t.Null(),
                  ]),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    default: undefined,
                  }),
                  type: t.Literal('card_refund', {
                    description:
                      "A constant representing the object's type. For this resource it will always be `card_refund`.",
                  }),
                },
                {
                  example: {
                    amount: 100,
                    card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    currency: 'USD',
                    type: 'card_refund',
                  },
                  title: 'Card Refund',
                  description:
                    'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
                },
              ),
              t.Null(),
            ]),
            card_route_refund: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                    default: undefined,
                  }),
                  merchant_acceptor_id: t.String({ description: '' }),
                  merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
                  merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                  merchant_country: t.String({ description: '' }),
                  merchant_descriptor: t.String({ description: '' }),
                  merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                },
                {
                  example: {
                    amount: 1000,
                    currency: 'USD',
                    merchant_acceptor_id: '372909060886',
                    merchant_category_code: '5998',
                    merchant_city: '5364086000',
                    merchant_country: 'USA',
                    merchant_descriptor: 'TENTS R US',
                    merchant_state: 'CA',
                  },
                  title: 'Deprecated Card Refund',
                  description:
                    'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
                },
              ),
              t.Null(),
            ]),
            card_route_settlement: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                    default: undefined,
                  }),
                  merchant_acceptor_id: t.String({ description: '' }),
                  merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
                  merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                  merchant_country: t.Union([t.String({ description: '' }), t.Null()]),
                  merchant_descriptor: t.String({ description: '' }),
                  merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                },
                {
                  example: {
                    amount: 1000,
                    currency: 'USD',
                    merchant_acceptor_id: '372909060886',
                    merchant_category_code: '5998',
                    merchant_city: '5364086000',
                    merchant_country: 'USA',
                    merchant_descriptor: 'TENTS R US',
                    merchant_state: 'CA',
                  },
                  title: 'Deprecated Card Settlement',
                  description:
                    'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
                },
              ),
              t.Null(),
            ]),
            card_settlement: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                    default: undefined,
                  }),
                  merchant_category_code: t.String({ description: '' }),
                  merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
                  merchant_country: t.String({ description: '' }),
                  merchant_name: t.Union([t.String({ description: '' }), t.Null()]),
                  merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
                  pending_transaction_id: t.Union([
                    t.String({
                      description:
                        'The identifier of the Pending Transaction associated with this Transaction.',
                    }),
                    t.Null(),
                  ]),
                  presentment_amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's presentment currency.",
                  }),
                  presentment_currency: t.String({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                  }),
                  type: t.Literal('card_settlement', {
                    description:
                      "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                  }),
                },
                {
                  example: {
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
                  title: 'Card Settlement',
                  description:
                    'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
                },
              ),
              t.Null(),
            ]),
            category: t.UnionEnum(
              [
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
              ],
              {
                description:
                  'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
                default: undefined,
              },
            ),
            check_deposit_acceptance: t.Union([
              t.Object(
                {
                  account_number: t.String({
                    description: 'The account number printed on the check.',
                  }),
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  auxiliary_on_us: t.Union([
                    t.String({
                      description:
                        'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                    }),
                    t.Null(),
                  ]),
                  check_deposit_id: t.String({
                    description: 'The ID of the Check Deposit that was accepted.',
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    default: undefined,
                  }),
                  routing_number: t.String({
                    description: 'The routing number printed on the check.',
                  }),
                  serial_number: t.Union([
                    t.String({
                      description:
                        'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                    }),
                    t.Null(),
                  ]),
                },
                {
                  example: {
                    account_number: '987654321',
                    amount: 100,
                    auxiliary_on_us: '101',
                    check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                    currency: 'USD',
                    routing_number: '101050001',
                    serial_number: null,
                  },
                  title: 'Check Deposit Acceptance',
                  description:
                    'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
                },
              ),
              t.Null(),
            ]),
            check_deposit_return: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  check_deposit_id: t.String({
                    description: 'The identifier of the Check Deposit that was returned.',
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    default: undefined,
                  }),
                  return_reason: t.UnionEnum(
                    [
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
                    ],
                    { description: '', default: undefined },
                  ),
                  returned_at: t.Date({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                  }),
                  transaction_id: t.String({
                    description:
                      'The identifier of the transaction that reversed the original check deposit transaction.',
                  }),
                },
                {
                  example: {
                    amount: 100,
                    check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                    currency: 'USD',
                    return_reason: 'insufficient_funds',
                    returned_at: '2020-01-31T23:59:59Z',
                    transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                  title: 'Check Deposit Return',
                  description:
                    'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
                },
              ),
              t.Null(),
            ]),
            check_transfer_intention: t.Union([
              t.Object(
                {
                  address_city: t.String({ description: "The city of the check's destination." }),
                  address_line1: t.String({
                    description: "The street address of the check's destination.",
                  }),
                  address_line2: t.Union([
                    t.String({
                      description: "The second line of the address of the check's destination.",
                    }),
                    t.Null(),
                  ]),
                  address_state: t.String({ description: "The state of the check's destination." }),
                  address_zip: t.String({
                    description: "The postal code of the check's destination.",
                  }),
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description: 'The transfer amount in USD cents.',
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                    default: undefined,
                  }),
                  recipient_name: t.String({
                    description: 'The name that will be printed on the check.',
                  }),
                  transfer_id: t.String({
                    description:
                      'The identifier of the Check Transfer with which this is associated.',
                  }),
                },
                {
                  example: {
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
                  title: 'Check Transfer Intention',
                  description:
                    'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
                },
              ),
              t.Null(),
            ]),
            check_transfer_rejection: t.Union([
              t.Object(
                {
                  transfer_id: t.String({
                    description:
                      'The identifier of the Check Transfer that led to this Transaction.',
                  }),
                },
                {
                  example: { transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
                  title: 'Check Transfer Rejection',
                  description:
                    'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                },
              ),
              t.Null(),
            ]),
            check_transfer_return: t.Union([
              t.Object(
                {
                  file_id: t.Union([
                    t.String({
                      description:
                        'If available, a document with additional information about the return.',
                    }),
                    t.Null(),
                  ]),
                  transfer_id: t.String({
                    description: 'The identifier of the returned Check Transfer.',
                  }),
                },
                {
                  example: { file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
                  title: 'Check Transfer Return',
                  description:
                    'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                },
              ),
              t.Null(),
            ]),
            check_transfer_stop_payment_request: t.Union([
              t.Object(
                {
                  requested_at: t.Date({ description: 'The time the stop-payment was requested.' }),
                  transaction_id: t.String({
                    description: 'The transaction ID of the corresponding credit transaction.',
                  }),
                  transfer_id: t.String({
                    description: 'The ID of the check transfer that was stopped.',
                  }),
                  type: t.Literal('check_transfer_stop_payment_request', {
                    description:
                      "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                  }),
                },
                {
                  example: {
                    requested_at: '2020-01-31T23:59:59Z',
                    transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                    transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                    type: 'check_transfer_stop_payment_request',
                  },
                  title: 'Check Transfer Stop Payment Request',
                  description:
                    'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
                },
              ),
              t.Null(),
            ]),
            dispute_resolution: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    default: undefined,
                  }),
                  disputed_transaction_id: t.String({
                    description: 'The identifier of the Transaction that was disputed.',
                  }),
                },
                {
                  example: {
                    amount: 100,
                    currency: 'USD',
                    disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                  title: 'Dispute Resolution',
                  description:
                    'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                },
              ),
              t.Null(),
            ]),
            empyreal_cash_deposit: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  bag_id: t.String({ description: '' }),
                  deposit_date: t.Date({ description: '' }),
                },
                {
                  example: { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
                  title: 'Empyreal Cash Deposit',
                  description:
                    'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                },
              ),
              t.Null(),
            ]),
            inbound_ach_transfer: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                  originator_company_descriptive_date: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                  originator_company_discretionary_data: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                  originator_company_entry_description: t.String({ description: '' }),
                  originator_company_id: t.String({ description: '' }),
                  originator_company_name: t.String({ description: '' }),
                  receiver_id_number: t.Union([t.String({ description: '' }), t.Null()]),
                  receiver_name: t.Union([t.String({ description: '' }), t.Null()]),
                  trace_number: t.String({ description: '' }),
                },
                {
                  example: {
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
                  title: 'Inbound ACH Transfer',
                  description:
                    'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
                },
              ),
              t.Null(),
            ]),
            inbound_check: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                  check_front_image_file_id: t.Union([t.String({ description: '' }), t.Null()]),
                  check_number: t.Union([t.String({ description: '' }), t.Null()]),
                  check_rear_image_file_id: t.Union([t.String({ description: '' }), t.Null()]),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                    default: undefined,
                  }),
                },
                {
                  example: {
                    amount: 100,
                    check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                    check_number: '       00000123',
                    check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                    currency: 'USD',
                  },
                  title: 'Inbound Check',
                  description:
                    'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
                },
              ),
              t.Null(),
            ]),
            inbound_international_ach_transfer: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                  destination_country_code: t.String({ description: '' }),
                  destination_currency_code: t.String({ description: '' }),
                  foreign_exchange_indicator: t.String({ description: '' }),
                  foreign_exchange_reference: t.Union([t.String({ description: '' }), t.Null()]),
                  foreign_exchange_reference_indicator: t.String({ description: '' }),
                  foreign_payment_amount: t.Integer({ maximum: 9007199254740991, description: '' }),
                  foreign_trace_number: t.Union([t.String({ description: '' }), t.Null()]),
                  international_transaction_type_code: t.String({ description: '' }),
                  originating_currency_code: t.String({ description: '' }),
                  originating_depository_financial_institution_branch_country: t.String({
                    description: '',
                  }),
                  originating_depository_financial_institution_id: t.String({ description: '' }),
                  originating_depository_financial_institution_id_qualifier: t.String({
                    description: '',
                  }),
                  originating_depository_financial_institution_name: t.String({ description: '' }),
                  originator_city: t.String({ description: '' }),
                  originator_company_entry_description: t.String({ description: '' }),
                  originator_country: t.String({ description: '' }),
                  originator_identification: t.String({ description: '' }),
                  originator_name: t.String({ description: '' }),
                  originator_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                  originator_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
                  originator_street_address: t.String({ description: '' }),
                  payment_related_information: t.Union([t.String({ description: '' }), t.Null()]),
                  payment_related_information2: t.Union([t.String({ description: '' }), t.Null()]),
                  receiver_city: t.String({ description: '' }),
                  receiver_country: t.String({ description: '' }),
                  receiver_identification_number: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                  receiver_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
                  receiver_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
                  receiver_street_address: t.String({ description: '' }),
                  receiving_company_or_individual_name: t.String({ description: '' }),
                  receiving_depository_financial_institution_country: t.String({ description: '' }),
                  receiving_depository_financial_institution_id: t.String({ description: '' }),
                  receiving_depository_financial_institution_id_qualifier: t.String({
                    description: '',
                  }),
                  receiving_depository_financial_institution_name: t.String({ description: '' }),
                  trace_number: t.String({ description: '' }),
                },
                {
                  example: {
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
                  title: 'Inbound International ACH Transfer',
                  description:
                    'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
                },
              ),
              t.Null(),
            ]),
            inbound_real_time_payments_transfer_confirmation: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                  }),
                  creditor_name: t.String({
                    description:
                      'The name the sender of the transfer specified as the recipient of the transfer.',
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                    default: undefined,
                  }),
                  debtor_account_number: t.String({
                    description: 'The account number of the account that sent the transfer.',
                  }),
                  debtor_name: t.String({
                    description: 'The name provided by the sender of the transfer.',
                  }),
                  debtor_routing_number: t.String({
                    description: 'The routing number of the account that sent the transfer.',
                  }),
                  remittance_information: t.Union([
                    t.String({ description: 'Additional information included with the transfer.' }),
                    t.Null(),
                  ]),
                  transaction_identification: t.String({
                    description: 'The Real Time Payments network identification of the transfer',
                  }),
                },
                {
                  example: {
                    amount: 100,
                    creditor_name: 'Ian Crease',
                    currency: 'USD',
                    debtor_account_number: '987654321',
                    debtor_name: 'National Phonograph Company',
                    debtor_routing_number: '101050001',
                    remittance_information: 'Invoice 29582',
                    transaction_identification: '20220501234567891T1BSLZO01745013025',
                  },
                  title: 'Inbound Real Time Payments Transfer Confirmation',
                  description:
                    'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
                },
              ),
              t.Null(),
            ]),
            inbound_wire_drawdown_payment: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  beneficiary_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                  beneficiary_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                  beneficiary_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                  beneficiary_name: t.Union([t.String({ description: '' }), t.Null()]),
                  beneficiary_reference: t.Union([t.String({ description: '' }), t.Null()]),
                  description: t.String({ description: '' }),
                  input_message_accountability_data: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                  originator_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                  originator_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                  originator_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                  originator_name: t.Union([t.String({ description: '' }), t.Null()]),
                  originator_to_beneficiary_information: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                },
                {
                  example: {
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
                  title: 'Inbound Wire Drawdown Payment',
                  description:
                    'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
                },
              ),
              t.Null(),
            ]),
            inbound_wire_drawdown_payment_reversal: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description: 'The amount that was reversed.',
                  }),
                  description: t.String({
                    description: 'The description on the reversal message from Fedwire.',
                  }),
                  input_cycle_date: t.Date({
                    description: 'The Fedwire cycle date for the wire reversal.',
                  }),
                  input_message_accountability_data: t.String({
                    description: 'The Fedwire transaction identifier.',
                  }),
                  input_sequence_number: t.String({ description: 'The Fedwire sequence number.' }),
                  input_source: t.String({ description: 'The Fedwire input source identifier.' }),
                  previous_message_input_cycle_date: t.Date({
                    description: 'The Fedwire cycle date for the wire transfer that was reversed.',
                  }),
                  previous_message_input_message_accountability_data: t.String({
                    description:
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                  }),
                  previous_message_input_sequence_number: t.String({
                    description:
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                  }),
                  previous_message_input_source: t.String({
                    description:
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                  }),
                },
                {
                  example: {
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
                  title: 'Inbound Wire Drawdown Payment Reversal',
                  description:
                    'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
                },
              ),
              t.Null(),
            ]),
            inbound_wire_reversal: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description: 'The amount that was reversed.',
                  }),
                  description: t.String({
                    description: 'The description on the reversal message from Fedwire.',
                  }),
                  financial_institution_to_financial_institution_information: t.Union([
                    t.String({
                      description:
                        'Additional financial institution information included in the wire reversal.',
                    }),
                    t.Null(),
                  ]),
                  input_cycle_date: t.Date({
                    description: 'The Fedwire cycle date for the wire reversal.',
                  }),
                  input_message_accountability_data: t.String({
                    description: 'The Fedwire transaction identifier.',
                  }),
                  input_sequence_number: t.String({ description: 'The Fedwire sequence number.' }),
                  input_source: t.String({ description: 'The Fedwire input source identifier.' }),
                  previous_message_input_cycle_date: t.Date({
                    description: 'The Fedwire cycle date for the wire transfer that was reversed.',
                  }),
                  previous_message_input_message_accountability_data: t.String({
                    description:
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                  }),
                  previous_message_input_sequence_number: t.String({
                    description:
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                  }),
                  previous_message_input_source: t.String({
                    description:
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                  }),
                  receiver_financial_institution_information: t.Union([
                    t.String({
                      description:
                        'Information included in the wire reversal for the receiving financial institution.',
                    }),
                    t.Null(),
                  ]),
                },
                {
                  example: {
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
                  title: 'Inbound Wire Reversal',
                  description:
                    'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
                },
              ),
              t.Null(),
            ]),
            inbound_wire_transfer: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  beneficiary_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                  beneficiary_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                  beneficiary_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                  beneficiary_name: t.Union([t.String({ description: '' }), t.Null()]),
                  beneficiary_reference: t.Union([t.String({ description: '' }), t.Null()]),
                  description: t.String({ description: '' }),
                  input_message_accountability_data: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                  originator_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
                  originator_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
                  originator_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
                  originator_name: t.Union([t.String({ description: '' }), t.Null()]),
                  originator_to_beneficiary_information: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                  originator_to_beneficiary_information_line1: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                  originator_to_beneficiary_information_line2: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                  originator_to_beneficiary_information_line3: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                  originator_to_beneficiary_information_line4: t.Union([
                    t.String({ description: '' }),
                    t.Null(),
                  ]),
                },
                {
                  example: {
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
                  title: 'Inbound Wire Transfer',
                  description:
                    'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
                },
              ),
              t.Null(),
            ]),
            interest_payment: t.Union([
              t.Object(
                {
                  accrued_on_account_id: t.Union([
                    t.String({ description: 'The account on which the interest was accrued.' }),
                    t.Null(),
                  ]),
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                    default: undefined,
                  }),
                  period_end: t.Date({
                    description: 'The end of the period for which this transaction paid interest.',
                  }),
                  period_start: t.Date({
                    description:
                      'The start of the period for which this transaction paid interest.',
                  }),
                },
                {
                  example: {
                    accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                    amount: 100,
                    currency: 'USD',
                    period_end: '2023-03-31T23:59:59Z',
                    period_start: '2023-03-01T00:00:00Z',
                  },
                  title: 'Interest Payment',
                  description:
                    'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
                },
              ),
              t.Null(),
            ]),
            internal_source: t.Union([
              t.Object(
                {
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                  currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                    default: undefined,
                  }),
                  reason: t.UnionEnum(
                    [
                      'bank_migration',
                      'cashback',
                      'empyreal_adjustment',
                      'error',
                      'error_correction',
                      'fees',
                      'interest',
                      'sample_funds',
                      'sample_funds_return',
                    ],
                    { description: '', default: undefined },
                  ),
                },
                {
                  example: { amount: 100, currency: 'USD', reason: 'sample_funds' },
                  title: 'Internal Source',
                  description:
                    'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                },
              ),
              t.Null(),
            ]),
            sample_funds: t.Union([
              t.Object(
                { originator: t.String({ description: 'Where the sample funds came from.' }) },
                {
                  example: { originator: 'dashboard' },
                  title: 'Sample Funds',
                  description:
                    'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                },
              ),
              t.Null(),
            ]),
            wire_drawdown_payment_intention: t.Union([
              t.Object(
                {
                  account_number: t.String({ description: '' }),
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description: 'The transfer amount in USD cents.',
                  }),
                  message_to_recipient: t.String({ description: '' }),
                  routing_number: t.String({ description: '' }),
                  transfer_id: t.String({ description: '' }),
                },
                {
                  example: {
                    account_number: '987654321',
                    amount: 100,
                    message_to_recipient: 'HELLO',
                    routing_number: '101050001',
                    transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                  },
                  title: 'Wire Drawdown Payment Intention',
                  description:
                    'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
                },
              ),
              t.Null(),
            ]),
            wire_drawdown_payment_rejection: t.Union([
              t.Object(
                { transfer_id: t.String({ description: '' }) },
                {
                  example: { transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' },
                  title: 'Wire Drawdown Payment Rejection',
                  description:
                    'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                },
              ),
              t.Null(),
            ]),
            wire_transfer_intention: t.Union([
              t.Object(
                {
                  account_number: t.String({ description: 'The destination account number.' }),
                  amount: t.Integer({
                    maximum: 9007199254740991,
                    description: 'The transfer amount in USD cents.',
                  }),
                  message_to_recipient: t.String({
                    description: "The message that will show on the recipient's bank statement.",
                  }),
                  routing_number: t.String({
                    description:
                      "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                  }),
                  transfer_id: t.String({ description: '' }),
                },
                {
                  example: {
                    account_number: '987654321',
                    amount: 100,
                    message_to_recipient: 'HELLO',
                    routing_number: '101050001',
                    transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
                  },
                  title: 'Wire Transfer Intention',
                  description:
                    'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
                },
              ),
              t.Null(),
            ]),
            wire_transfer_rejection: t.Union([
              t.Object(
                { transfer_id: t.String({ description: '' }) },
                {
                  example: { transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' },
                  title: 'Wire Transfer Rejection',
                  description:
                    'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                },
              ),
              t.Null(),
            ]),
          },
          {
            example: {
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
            title: 'Transaction Source',
            description:
              'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
          },
        ),
        type: t.Literal('transaction', {
          description:
            "A constant representing the object's type. For this resource it will always be `transaction`.",
        }),
      },
      {
        example: {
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
        title: 'Transaction',
        description:
          "If the Wire Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_wire_transfer`.",
      },
    ),
    type: t.Literal('inbound_wire_transfer_simulation_result', {
      description:
        "A constant representing the object's type. For this resource it will always be `inbound_wire_transfer_simulation_result`.",
    }),
  },
  {
    example: {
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
    title: 'Inbound Wire Transfer Simulation Result',
    description: 'The results of an inbound Wire Transfer simulation.',
  },
)

export const LimitSchema = t.Object(
  {
    id: t.String({ description: 'The Limit identifier.' }),
    interval: t.Union([
      t.UnionEnum(['transaction', 'day', 'week', 'month', 'year', 'all_time'], {
        description:
          'The interval for the metric. This is required if `metric` is `count` or `volume`.',
        default: undefined,
      }),
      t.Null(),
    ]),
    metric: t.UnionEnum(['count', 'volume'], {
      description: 'The metric for the Limit.',
      default: undefined,
    }),
    model_id: t.String({
      description: 'The identifier of the Account Number, Account, or Card the Limit applies to.',
    }),
    model_type: t.UnionEnum(['account', 'account_number', 'card'], {
      description: 'The type of the model you wish to associate the Limit with.',
      default: undefined,
    }),
    status: t.UnionEnum(['active', 'inactive'], {
      description: 'The current status of the Limit.',
      default: undefined,
    }),
    type: t.Literal('limit', {
      description:
        "A constant representing the object's type. For this resource it will always be `limit`.",
    }),
    value: t.Integer({
      maximum: 9007199254740991,
      description: 'The value to evaluate the Limit against.',
    }),
  },
  {
    example: {
      id: 'limit_fku42k0qtc8ulsuas38q',
      interval: 'month',
      metric: 'volume',
      model_id: 'account_number_v18nkfqm6afpsrvy82b2',
      model_type: 'account_number',
      status: 'active',
      type: 'limit',
      value: 0,
    },
    title: 'Limit',
    description:
      'You can set limits at the Account, Account Number, or Card level. Limits applied to Accounts will apply to all Account Numbers and Cards in the Account. You can specify any number of Limits and they will all be applied to inbound debits and card authorizations. Volume and count Limits are designed to prevent unauthorized debits.',
  },
)

export const LimitListSchema = t.Object(
  {
    data: t.Array(LimitSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Limit List',
    description: 'A list of Limit objects',
  },
)

export const OauthConnectionSchema = t.Object(
  {
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the OAuth Connection was created.',
    }),
    group_id: t.String({
      description: 'The identifier of the Group that has authorized your OAuth application.',
    }),
    id: t.String({ description: "The OAuth Connection's identifier." }),
    status: t.UnionEnum(['active', 'inactive'], {
      description: 'Whether the connection is active.',
      default: undefined,
    }),
    type: t.Literal('oauth_connection', {
      description:
        "A constant representing the object's type. For this resource it will always be `oauth_connection`.",
    }),
  },
  {
    example: {
      created_at: '2020-01-31T23:59:59Z',
      group_id: 'group_1g4mhziu6kvrs3vz35um',
      id: 'connection_dauknoksyr4wilz4e6my',
      status: 'active',
      type: 'oauth_connection',
    },
    title: 'OAuth Connection',
    description:
      'When a user authorizes your OAuth application, an OAuth Connection object is created.',
  },
)

export const OauthConnectionListSchema = t.Object(
  {
    data: t.Array(OauthConnectionSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'OAuth Connection List',
    description: 'A list of OAuth Connection objects',
  },
)

export const PendingTransactionSchema = t.Object(
  {
    account_id: t.String({
      description: 'The identifier for the account this Pending Transaction belongs to.',
    }),
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
    }),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
    }),
    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
      description:
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
      default: undefined,
    }),
    description: t.String({
      description:
        'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
    }),
    id: t.String({ description: 'The Pending Transaction identifier.' }),
    route_id: t.Union([
      t.String({
        description:
          'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
      }),
      t.Null(),
    ]),
    route_type: t.Union([
      t.String({ description: 'The type of the route this Pending Transaction came through.' }),
      t.Null(),
    ]),
    source: t.Object(
      {
        account_transfer_instruction: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                default: undefined,
              }),
              transfer_id: t.String({
                description:
                  'The identifier of the Account Transfer that led to this Pending Transaction.',
              }),
            },
            {
              example: {
                amount: 100,
                currency: 'USD',
                transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
              },
              title: 'Account Transfer Instruction',
              description:
                'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
            },
          ),
          t.Null(),
        ]),
        ach_transfer_instruction: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              transfer_id: t.String({
                description:
                  'The identifier of the ACH Transfer that led to this Pending Transaction.',
              }),
            },
            {
              example: { amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' },
              title: 'ACH Transfer Instruction',
              description:
                'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
            },
          ),
          t.Null(),
        ]),
        card_authorization: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                default: undefined,
              }),
              digital_wallet_token_id: t.Union([
                t.String({
                  description:
                    'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                }),
                t.Null(),
              ]),
              merchant_acceptor_id: t.String({
                description:
                  'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
              }),
              merchant_category_code: t.Union([
                t.String({
                  description:
                    'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                }),
                t.Null(),
              ]),
              merchant_city: t.Union([
                t.String({ description: 'The city the merchant resides in.' }),
                t.Null(),
              ]),
              merchant_country: t.Union([
                t.String({ description: 'The country the merchant resides in.' }),
                t.Null(),
              ]),
              merchant_descriptor: t.String({
                description:
                  'The merchant descriptor of the merchant the card is transacting with.',
              }),
              network: t.Literal('visa', {
                description: 'The payment network used to process this card authorization',
              }),
              network_details: t.Object(
                {
                  visa: t.Object(
                    {
                      electronic_commerce_indicator: t.Union([
                        t.UnionEnum(
                          [
                            'mail_phone_order',
                            'recurring',
                            'installment',
                            'unknown_mail_phone_order',
                            'secure_electronic_commerce',
                            'non_authenticated_security_transaction_at_3ds_capable_merchant',
                            'non_authenticated_security_transaction',
                            'non_secure_transaction',
                          ],
                          {
                            description:
                              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                            default: undefined,
                          },
                        ),
                        t.Null(),
                      ]),
                      point_of_service_entry_mode: t.Union([
                        t.UnionEnum(
                          [
                            'manual',
                            'magnetic_stripe_no_cvv',
                            'optical_code',
                            'integrated_circuit_card',
                            'contactless',
                            'credential_on_file',
                            'magnetic_stripe',
                            'contactless_magnetic_stripe',
                            'integrated_circuit_card_no_cvv',
                          ],
                          {
                            description:
                              "The method used to enter the cardholder's primary account number and card expiration date",
                            default: undefined,
                          },
                        ),
                        t.Null(),
                      ]),
                    },
                    { title: 'Visa', description: 'Fields specific to the `visa` network' },
                  ),
                },
                { title: 'Network Details', description: 'Fields specific to the `network`' },
              ),
              real_time_decision_id: t.Union([
                t.String({
                  description:
                    'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                }),
                t.Null(),
              ]),
            },
            {
              example: {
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
              title: 'Card Authorization',
              description:
                'A Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_authorization`.',
            },
          ),
          t.Null(),
        ]),
        card_route_authorization: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                default: undefined,
              }),
              merchant_acceptor_id: t.String({ description: '' }),
              merchant_category_code: t.String({ description: '' }),
              merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
              merchant_country: t.String({ description: '' }),
              merchant_descriptor: t.String({ description: '' }),
              merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
            },
            {
              example: {
                amount: 100,
                currency: 'USD',
                merchant_acceptor_id: '6631945550173363',
                merchant_category_code: '5734',
                merchant_city: 'New York',
                merchant_country: 'US',
                merchant_descriptor: 'THUMP COFFEE',
                merchant_state: 'NY',
              },
              title: 'Deprecated Card Authorization',
              description:
                'A Deprecated Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_route_authorization`.',
            },
          ),
          t.Null(),
        ]),
        category: t.UnionEnum(
          [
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
          ],
          {
            description:
              'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
            default: undefined,
          },
        ),
        check_deposit_instruction: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              back_image_file_id: t.Union([
                t.String({
                  description:
                    'The identifier of the File containing the image of the back of the check that was deposited.',
                }),
                t.Null(),
              ]),
              check_deposit_id: t.Union([
                t.String({ description: 'The identifier of the Check Deposit.' }),
                t.Null(),
              ]),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                default: undefined,
              }),
              front_image_file_id: t.String({
                description:
                  'The identifier of the File containing the image of the front of the check that was deposited.',
              }),
            },
            {
              example: {
                amount: 100,
                back_image_file_id: 'file_26khfk98mzfz90a11oqx',
                check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                currency: 'USD',
                front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
              },
              title: 'Check Deposit Instruction',
              description:
                'A Check Deposit Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_instruction`.',
            },
          ),
          t.Null(),
        ]),
        check_transfer_instruction: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                default: undefined,
              }),
              transfer_id: t.String({
                description:
                  'The identifier of the Check Transfer that led to this Pending Transaction.',
              }),
            },
            {
              example: {
                amount: 100,
                currency: 'USD',
                transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
              },
              title: 'Check Transfer Instruction',
              description:
                'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
            },
          ),
          t.Null(),
        ]),
        inbound_funds_hold: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
              }),
              automatically_releases_at: t.Date({
                description:
                  'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
                default: undefined,
              }),
              held_transaction_id: t.Union([
                t.String({ description: 'The ID of the Transaction for which funds were held.' }),
                t.Null(),
              ]),
              released_at: t.Union([
                t.Date({ description: 'When the hold was released (if it has been released).' }),
                t.Null(),
              ]),
              status: t.UnionEnum(['held', 'complete'], {
                description: 'The status of the hold.',
                default: undefined,
              }),
            },
            {
              example: {
                amount: 100,
                automatically_releases_at: '2020-01-31T23:59:59Z',
                currency: 'USD',
                held_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                released_at: null,
                status: 'held',
              },
              title: 'Inbound Funds Hold',
              description:
                'A Inbound Funds Hold object. This field will be present in the JSON response if and only if `category` is equal to `inbound_funds_hold`.',
            },
          ),
          t.Null(),
        ]),
        wire_drawdown_payment_instruction: t.Union([
          t.Object(
            {
              account_number: t.String({ description: '' }),
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              message_to_recipient: t.String({ description: '' }),
              routing_number: t.String({ description: '' }),
            },
            {
              example: {
                account_number: '987654321',
                amount: 100,
                message_to_recipient: 'HELLO',
                routing_number: '101050001',
              },
              title: 'Wire Drawdown Payment Instruction',
              description:
                'A Wire Drawdown Payment Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_instruction`.',
            },
          ),
          t.Null(),
        ]),
        wire_transfer_instruction: t.Union([
          t.Object(
            {
              account_number: t.String({ description: '' }),
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              message_to_recipient: t.String({ description: '' }),
              routing_number: t.String({ description: '' }),
              transfer_id: t.String({ description: '' }),
            },
            {
              example: {
                account_number: '987654321',
                amount: 100,
                message_to_recipient: 'HELLO',
                routing_number: '101050001',
                transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
              },
              title: 'Wire Transfer Instruction',
              description:
                'A Wire Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_instruction`.',
            },
          ),
          t.Null(),
        ]),
      },
      {
        example: {
          ach_transfer_instruction: {
            amount: 100,
            transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
          },
          category: 'ach_transfer_instruction',
        },
        title: 'Pending Transaction Source',
        description:
          "This is an object giving more details on the network-level event that caused the Pending Transaction. For example, for a card transaction this lists the merchant's industry and location.",
      },
    ),
    status: t.UnionEnum(['pending', 'complete'], {
      description:
        'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
      default: undefined,
    }),
    type: t.Literal('pending_transaction', {
      description:
        "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
    }),
  },
  {
    example: {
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
    title: 'Pending Transaction',
    description:
      'Pending Transactions are potential future additions and removals of money from your bank account.',
  },
)

export const PendingTransactionListSchema = t.Object(
  {
    data: t.Array(PendingTransactionSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Pending Transaction List',
    description: 'A list of Pending Transaction objects',
  },
)

export const RealTimeDecisionSchema = t.Object(
  {
    card_authorization: t.Union([
      t.Object(
        {
          account_id: t.String({
            description: 'The identifier of the Account the authorization will debit.',
          }),
          card_id: t.String({
            description: 'The identifier of the Card that is being authorized.',
          }),
          decision: t.Union([
            t.UnionEnum(['approve', 'decline'], {
              description: 'Whether or not the authorization was approved.',
              default: undefined,
            }),
            t.Null(),
          ]),
          merchant_acceptor_id: t.String({
            description:
              'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
          }),
          merchant_category_code: t.Union([
            t.String({
              description:
                'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            }),
            t.Null(),
          ]),
          merchant_city: t.Union([
            t.String({ description: 'The city the merchant resides in.' }),
            t.Null(),
          ]),
          merchant_country: t.Union([
            t.String({ description: 'The country the merchant resides in.' }),
            t.Null(),
          ]),
          merchant_descriptor: t.String({
            description: 'The merchant descriptor of the merchant the card is transacting with.',
          }),
          network: t.Literal('visa', {
            description: 'The payment network used to process this card authorization',
          }),
          network_details: t.Object(
            {
              visa: t.Object(
                {
                  electronic_commerce_indicator: t.Union([
                    t.UnionEnum(
                      [
                        'mail_phone_order',
                        'recurring',
                        'installment',
                        'unknown_mail_phone_order',
                        'secure_electronic_commerce',
                        'non_authenticated_security_transaction_at_3ds_capable_merchant',
                        'non_authenticated_security_transaction',
                        'non_secure_transaction',
                      ],
                      {
                        description:
                          "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                        default: undefined,
                      },
                    ),
                    t.Null(),
                  ]),
                  point_of_service_entry_mode: t.Union([
                    t.UnionEnum(
                      [
                        'manual',
                        'magnetic_stripe_no_cvv',
                        'optical_code',
                        'integrated_circuit_card',
                        'contactless',
                        'credential_on_file',
                        'magnetic_stripe',
                        'contactless_magnetic_stripe',
                        'integrated_circuit_card_no_cvv',
                      ],
                      {
                        description:
                          "The method used to enter the cardholder's primary account number and card expiration date",
                        default: undefined,
                      },
                    ),
                    t.Null(),
                  ]),
                },
                { title: 'Visa', description: 'Fields specific to the `visa` network' },
              ),
            },
            { title: 'Network Details', description: 'Fields specific to the `network`' },
          ),
          presentment_amount: t.Integer({
            maximum: 9007199254740991,
            description:
              'The amount of the attempted authorization in the currency the card user sees at the time of purchase, in the minor unit of that currency. For dollars, for example, this is cents.',
          }),
          presentment_currency: t.String({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the user sees at the time of purchase.',
          }),
          settlement_amount: t.Integer({
            maximum: 9007199254740991,
            description:
              'The amount of the attempted authorization in the currency it will be settled in. This currency is the same as that of the Account the card belongs to.',
          }),
          settlement_currency: t.String({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the transaction will be settled in.',
          }),
        },
        { title: 'Card Authorization', description: 'Fields related to a card authorization.' },
      ),
      t.Null(),
    ]),
    category: t.UnionEnum(
      [
        'card_authorization_requested',
        'digital_wallet_token_requested',
        'digital_wallet_authentication_requested',
      ],
      { description: 'The category of the Real-Time Decision.', default: undefined },
    ),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Real-Time Decision was created.',
    }),
    digital_wallet_authentication: t.Union([
      t.Object(
        {
          card_id: t.String({ description: 'The identifier of the Card that is being tokenized.' }),
          channel: t.UnionEnum(['sms', 'email'], {
            description: 'The channel to send the card user their one-time passcode.',
            default: undefined,
          }),
          digital_wallet: t.UnionEnum(['apple_pay', 'google_pay'], {
            description: 'The digital wallet app being used.',
            default: undefined,
          }),
          email: t.Union([
            t.String({
              description:
                'The email to send the one-time passcode to if `channel` is equal to `email`.',
            }),
            t.Null(),
          ]),
          one_time_passcode: t.String({
            description: 'The one-time passcode to send the card user.',
          }),
          phone: t.Union([
            t.String({
              description:
                'The phone number to send the one-time passcode to if `channel` is equal to `sms`.',
            }),
            t.Null(),
          ]),
          result: t.Union([
            t.UnionEnum(['success', 'failure'], {
              description: 'Whether your application successfully delivered the one-time passcode.',
              default: undefined,
            }),
            t.Null(),
          ]),
        },
        {
          title: 'Digital Wallet Authentication',
          description: 'Fields related to a digital wallet authentication attempt.',
        },
      ),
      t.Null(),
    ]),
    digital_wallet_token: t.Union([
      t.Object(
        {
          card_id: t.String({ description: 'The identifier of the Card that is being tokenized.' }),
          card_profile_id: t.Union([
            t.String({
              description:
                'The identifier of the Card Profile that was set via the real time decision. This will be null until the real time decision is responded to or if the real time decision did not set a card profile.',
            }),
            t.Null(),
          ]),
          decision: t.Union([
            t.UnionEnum(['approve', 'decline'], {
              description:
                'Whether or not the provisioning request was approved. This will be null until the real time decision is responded to.',
              default: undefined,
            }),
            t.Null(),
          ]),
          digital_wallet: t.UnionEnum(['apple_pay', 'google_pay'], {
            description: 'The digital wallet app being used.',
            default: undefined,
          }),
        },
        {
          title: 'Digital Wallet Token',
          description: 'Fields related to a digital wallet token provisioning attempt.',
        },
      ),
      t.Null(),
    ]),
    id: t.String({ description: 'The Real-Time Decision identifier.' }),
    status: t.UnionEnum(['pending', 'responded', 'timed_out'], {
      description: 'The status of the Real-Time Decision.',
      default: undefined,
    }),
    timeout_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which your application can no longer respond to the Real-Time Decision.',
    }),
    type: t.Literal('real_time_decision', {
      description:
        "A constant representing the object's type. For this resource it will always be `real_time_decision`.",
    }),
  },
  {
    example: {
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
    title: 'Real-Time Decision',
    description:
      "Real Time Decisions are created when your application needs to take action in real-time to some event such as a card authorization. Real time decisions are currently in beta; please contact support@increase.com if you're interested in trying them out!",
  },
)

export const ReturnASandboxAchTransferParametersSchema = t.Object(
  {
    reason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The reason why the Federal Reserve or destination bank returned this transfer. Defaults to `no_account`.',
          default: undefined,
        },
      ),
    ),
  },
  { example: {} },
)

export const RoutingNumberSchema = t.Object(
  {
    ach_transfers: t.UnionEnum(['supported', 'not_supported'], {
      description: "This routing number's support for ACH Transfers.",
      default: undefined,
    }),
    name: t.String({
      description: 'The name of the financial institution belonging to a routing number.',
    }),
    real_time_payments_transfers: t.UnionEnum(['supported', 'not_supported'], {
      description: "This routing number's support for Real Time Payments Transfers.",
      default: undefined,
    }),
    routing_number: t.String({ description: 'The nine digit routing number identifier.' }),
    type: t.Literal('routing_number', {
      description:
        "A constant representing the object's type. For this resource it will always be `routing_number`.",
    }),
    wire_transfers: t.UnionEnum(['supported', 'not_supported'], {
      description: "This routing number's support for Wire Transfers.",
      default: undefined,
    }),
  },
  {
    example: {
      ach_transfers: 'supported',
      name: 'Chase',
      real_time_payments_transfers: 'supported',
      routing_number: '021000021',
      type: 'routing_number',
      wire_transfers: 'supported',
    },
    title: 'Routing Number',
    description: 'Routing numbers are used to identify your bank in a financial transaction.',
  },
)

export const RoutingNumberListSchema = t.Object(
  {
    data: t.Array(RoutingNumberSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Routing Number List',
    description: 'A list of Routing Number objects',
  },
)

export const SimulateARealTimePaymentsTransferToYourAccountParametersSchema = t.Object(
  {
    account_number_id: t.String({
      description:
        'The identifier of the Account Number the inbound Real Time Payments Transfer is for.',
    }),
    amount: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The transfer amount in USD cents. Must be positive.',
    }),
    debtor_account_number: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'The account number of the account that sent the transfer.',
      }),
    ),
    debtor_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'The name provided by the sender of the transfer.',
      }),
    ),
    debtor_routing_number: t.Optional(
      t.String({
        minLength: 9,
        maxLength: 9,
        description: 'The routing number of the account that sent the transfer.',
      }),
    ),
    remittance_information: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 140,
        description: 'Additional information included with the transfer.',
      }),
    ),
    request_for_payment_id: t.Optional(
      t.String({
        description:
          'The identifier of a pending Request for Payment that this transfer will fulfill.',
      }),
    ),
  },
  {
    example: {
      account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
      amount: 1000,
      request_for_payment_id: 'real_time_payments_request_for_payment_28kcliz1oevcnqyn9qp7',
    },
  },
)

export const SimulateARefundOnACardParametersSchema = t.Object(
  {
    transaction_id: t.String({
      description:
        "The identifier for the Transaction to refund. The Transaction's source must have a category of card_settlement.",
    }),
  },
  { example: { transaction_id: 'transaction_uyrp7fld2ium70oa7oi' } },
)

export const SimulateATaxDocumentBeingCreatedParametersSchema = t.Object(
  {
    account_id: t.String({ description: 'The identifier of the Account the tax document is for.' }),
  },
  { example: { account_id: 'account_in71c4amph0vgo2qllky' } },
)

export const SimulateAWireTransferToYourAccountParametersSchema = t.Object(
  {
    account_number_id: t.String({
      description: 'The identifier of the Account Number the inbound Wire Transfer is for.',
    }),
    amount: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The transfer amount in cents. Must be positive.',
    }),
    beneficiary_address_line1: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set beneficiary_address_line1 in production. You can simulate any value here.',
      }),
    ),
    beneficiary_address_line2: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set beneficiary_address_line2 in production. You can simulate any value here.',
      }),
    ),
    beneficiary_address_line3: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set beneficiary_address_line3 in production. You can simulate any value here.',
      }),
    ),
    beneficiary_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set beneficiary_name in production. You can simulate any value here.',
      }),
    ),
    beneficiary_reference: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set beneficiary_reference in production. You can simulate any value here.',
      }),
    ),
    originator_address_line1: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_address_line1 in production. You can simulate any value here.',
      }),
    ),
    originator_address_line2: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_address_line2 in production. You can simulate any value here.',
      }),
    ),
    originator_address_line3: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_address_line3 in production. You can simulate any value here.',
      }),
    ),
    originator_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_name in production. You can simulate any value here.',
      }),
    ),
    originator_to_beneficiary_information_line1: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_to_beneficiary_information_line1 in production. You can simulate any value here.',
      }),
    ),
    originator_to_beneficiary_information_line2: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_to_beneficiary_information_line2 in production. You can simulate any value here.',
      }),
    ),
    originator_to_beneficiary_information_line3: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_to_beneficiary_information_line3 in production. You can simulate any value here.',
      }),
    ),
    originator_to_beneficiary_information_line4: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description:
          'The sending bank will set originator_to_beneficiary_information_line4 in production. You can simulate any value here.',
      }),
    ),
  },
  { example: { account_number_id: 'account_number_v18nkfqm6afpsrvy82b2', amount: 1000 } },
)

export const SimulateAnAccountStatementBeingCreatedParametersSchema = t.Object(
  { account_id: t.String({ description: 'The identifier of the Account the statement is for.' }) },
  { example: { account_id: 'account_in71c4amph0vgo2qllky' } },
)

export const SimulateAnAchTransferToYourAccountParametersSchema = t.Object(
  {
    account_number_id: t.String({
      description: 'The identifier of the Account Number the inbound ACH Transfer is for.',
    }),
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
    }),
    company_descriptive_date: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 6,
        description: 'The description of the date of the transfer.',
      }),
    ),
    company_discretionary_data: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 20,
        description: 'Data associated with the transfer set by the sender.',
      }),
    ),
    company_entry_description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 10,
        description: 'The description of the transfer set by the sender.',
      }),
    ),
    company_id: t.Optional(
      t.String({ minLength: 1, maxLength: 15, description: "The sender's company id." }),
    ),
    company_name: t.Optional(
      t.String({ minLength: 1, maxLength: 16, description: 'The name of the sender.' }),
    ),
  },
  { example: { account_number_id: 'account_number_v18nkfqm6afpsrvy82b2', amount: 1000 } },
)

export const SimulateAnAuthorizationOnACardParametersSchema = t.Object(
  {
    amount: t.Integer({
      minimum: 1,
      maximum: 1000000000,
      description: 'The authorization amount in cents.',
    }),
    card_id: t.Optional(t.String({ description: 'The identifier of the Card to be authorized.' })),
    digital_wallet_token_id: t.Optional(
      t.String({ description: 'The identifier of the Digital Wallet Token to be authorized.' }),
    ),
  },
  { example: { amount: 1000, card_id: 'card_oubs0hwk5rn6knuecxg2' } },
)

export const SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema = t.Object(
  {
    amount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The amount being requested in cents.',
    }),
    beneficiary_account_number: t.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's beneficiary's account number.",
    }),
    beneficiary_address_line1: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 1 of the drawdown request's beneficiary's address.",
      }),
    ),
    beneficiary_address_line2: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 2 of the drawdown request's beneficiary's address.",
      }),
    ),
    beneficiary_address_line3: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 3 of the drawdown request's beneficiary's address.",
      }),
    ),
    beneficiary_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "The drawdown request's beneficiary's name.",
      }),
    ),
    beneficiary_routing_number: t.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's beneficiary's routing number.",
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 200,
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
    }),
    message_to_recipient: t.String({
      minLength: 1,
      maxLength: 140,
      description: "A message from the drawdown request's originator.",
    }),
    originator_account_number: t.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's originator's account number.",
    }),
    originator_address_line1: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 1 of the drawdown request's originator's address.",
      }),
    ),
    originator_address_line2: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 2 of the drawdown request's originator's address.",
      }),
    ),
    originator_address_line3: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "Line 3 of the drawdown request's originator's address.",
      }),
    ),
    originator_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: "The drawdown request's originator's name.",
      }),
    ),
    originator_routing_number: t.String({
      minLength: 1,
      maxLength: 200,
      description: "The drawdown request's originator's routing number.",
    }),
    originator_to_beneficiary_information_line1: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    ),
    originator_to_beneficiary_information_line2: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    ),
    originator_to_beneficiary_information_line3: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    ),
    originator_to_beneficiary_information_line4: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    ),
    recipient_account_number_id: t.String({
      description:
        'The Account Number to which the recipient of this request is being requested to send funds from.',
    }),
  },
  {
    example: {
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
  },
)

export const SimulateDigitalWalletProvisioningForACardParametersSchema = t.Object(
  { card_id: t.String({ description: 'The identifier of the Card to be authorized.' }) },
  { example: { card_id: 'card_oubs0hwk5rn6knuecxg2' } },
)

export const SimulateSettlingACardAuthorizationParametersSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The amount to be settled. This defaults to the amount of the Pending Transaction being settled.',
      }),
    ),
    card_id: t.String({ description: 'The identifier of the Card to create a settlement on.' }),
    pending_transaction_id: t.String({
      description:
        'The identifier of the Pending Transaction for the Card Authorization you wish to settle.',
    }),
  },
  {
    example: {
      card_id: 'card_oubs0hwk5rn6knuecxg2',
      pending_transaction_id: 'pending_transaction_k1sfetcau2qbvjbzgju4',
    },
  },
)

export const SimulatesAdvancingTheStateOfACardDisputeParametersSchema = t.Object(
  {
    explanation: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'Why the dispute was rejected. Not required for accepting disputes.',
      }),
    ),
    status: t.UnionEnum(['accepted', 'rejected'], {
      description: 'The status to move the dispute to.',
      default: undefined,
    }),
  },
  { example: { explanation: 'This was a valid recurring transaction', status: 'rejected' } },
)

export const TransactionSchema = t.Object(
  {
    account_id: t.String({
      description: 'The identifier for the Account the Transaction belongs to.',
    }),
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
    }),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
    }),
    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
      description:
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
      default: undefined,
    }),
    description: t.String({
      description:
        'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
    }),
    id: t.String({ description: 'The Transaction identifier.' }),
    route_id: t.Union([
      t.String({
        description:
          'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
      }),
      t.Null(),
    ]),
    route_type: t.Union([
      t.String({ description: 'The type of the route this Transaction came through.' }),
      t.Null(),
    ]),
    source: t.Object(
      {
        account_transfer_intention: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                default: undefined,
              }),
              description: t.String({
                description: 'The description you chose to give the transfer.',
              }),
              destination_account_id: t.String({
                description:
                  'The identifier of the Account to where the Account Transfer was sent.',
              }),
              source_account_id: t.String({
                description:
                  'The identifier of the Account from where the Account Transfer was sent.',
              }),
              transfer_id: t.String({
                description:
                  'The identifier of the Account Transfer that led to this Pending Transaction.',
              }),
            },
            {
              example: {
                amount: 100,
                currency: 'USD',
                description: 'Frederick S. Holmes',
                destination_account_id: 'account_uf16sut2ct5bevmq3eh',
                source_account_id: 'account_in71c4amph0vgo2qllky',
                transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
              },
              title: 'Account Transfer Intention',
              description:
                'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
            },
          ),
          t.Null(),
        ]),
        ach_check_conversion: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              file_id: t.String({
                description:
                  'The identifier of the File containing an image of the returned check.',
              }),
            },
            {
              example: { amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' },
              title: 'ACH Check Conversion',
              description:
                'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
            },
          ),
          t.Null(),
        ]),
        ach_check_conversion_return: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              return_reason_code: t.String({ description: 'Why the transfer was returned.' }),
            },
            {
              example: { amount: 100, return_reason_code: '' },
              title: 'ACH Check Conversion Return',
              description:
                'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
            },
          ),
          t.Null(),
        ]),
        ach_transfer_intention: t.Union([
          t.Object(
            {
              account_number: t.String({ description: '' }),
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              routing_number: t.String({ description: '' }),
              statement_descriptor: t.String({ description: '' }),
              transfer_id: t.String({
                description: 'The identifier of the ACH Transfer that led to this Transaction.',
              }),
            },
            {
              example: {
                account_number: '987654321',
                amount: 100,
                routing_number: '101050001',
                statement_descriptor: 'Frederick S. Holmes',
                transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
              },
              title: 'ACH Transfer Intention',
              description:
                'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
            },
          ),
          t.Null(),
        ]),
        ach_transfer_rejection: t.Union([
          t.Object(
            {
              transfer_id: t.String({
                description: 'The identifier of the ACH Transfer that led to this Transaction.',
              }),
            },
            {
              example: { transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' },
              title: 'ACH Transfer Rejection',
              description:
                'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
            },
          ),
          t.Null(),
        ]),
        ach_transfer_return: t.Union([
          t.Object(
            {
              created_at: t.Date({
                description:
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
              }),
              return_reason_code: t.UnionEnum(
                [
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
                ],
                { description: 'Why the ACH Transfer was returned.', default: undefined },
              ),
              transaction_id: t.String({
                description: 'The identifier of the Tranasaction associated with this return.',
              }),
              transfer_id: t.String({
                description: 'The identifier of the ACH Transfer associated with this return.',
              }),
            },
            {
              example: {
                created_at: '2020-01-31T23:59:59Z',
                return_reason_code: 'insufficient_fund',
                transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
              },
              title: 'ACH Transfer Return',
              description:
                'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
            },
          ),
          t.Null(),
        ]),
        card_dispute_acceptance: t.Union([
          t.Object(
            {
              accepted_at: t.Date({
                description:
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
              }),
              card_dispute_id: t.String({
                description: 'The identifier of the Card Dispute that was accepted.',
              }),
              transaction_id: t.Union([
                t.String({
                  description:
                    'The identifier of the Transaction that was created to return the disputed funds to your account.',
                }),
                t.Null(),
              ]),
            },
            {
              example: {
                accepted_at: '2020-01-31T23:59:59Z',
                card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              },
              title: 'Card Dispute Acceptance',
              description:
                'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
            },
          ),
          t.Null(),
        ]),
        card_refund: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              card_settlement_transaction_id: t.Union([
                t.String({
                  description: 'The identifier for the Transaction this refunds, if any.',
                }),
                t.Null(),
              ]),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                default: undefined,
              }),
              type: t.Literal('card_refund', {
                description:
                  "A constant representing the object's type. For this resource it will always be `card_refund`.",
              }),
            },
            {
              example: {
                amount: 100,
                card_settlement_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                currency: 'USD',
                type: 'card_refund',
              },
              title: 'Card Refund',
              description:
                'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
            },
          ),
          t.Null(),
        ]),
        card_route_refund: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                default: undefined,
              }),
              merchant_acceptor_id: t.String({ description: '' }),
              merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
              merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
              merchant_country: t.String({ description: '' }),
              merchant_descriptor: t.String({ description: '' }),
              merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
            },
            {
              example: {
                amount: 1000,
                currency: 'USD',
                merchant_acceptor_id: '372909060886',
                merchant_category_code: '5998',
                merchant_city: '5364086000',
                merchant_country: 'USA',
                merchant_descriptor: 'TENTS R US',
                merchant_state: 'CA',
              },
              title: 'Deprecated Card Refund',
              description:
                'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
            },
          ),
          t.Null(),
        ]),
        card_route_settlement: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                default: undefined,
              }),
              merchant_acceptor_id: t.String({ description: '' }),
              merchant_category_code: t.Union([t.String({ description: '' }), t.Null()]),
              merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
              merchant_country: t.Union([t.String({ description: '' }), t.Null()]),
              merchant_descriptor: t.String({ description: '' }),
              merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
            },
            {
              example: {
                amount: 1000,
                currency: 'USD',
                merchant_acceptor_id: '372909060886',
                merchant_category_code: '5998',
                merchant_city: '5364086000',
                merchant_country: 'USA',
                merchant_descriptor: 'TENTS R US',
                merchant_state: 'CA',
              },
              title: 'Deprecated Card Settlement',
              description:
                'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
            },
          ),
          t.Null(),
        ]),
        card_settlement: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                default: undefined,
              }),
              merchant_category_code: t.String({ description: '' }),
              merchant_city: t.Union([t.String({ description: '' }), t.Null()]),
              merchant_country: t.String({ description: '' }),
              merchant_name: t.Union([t.String({ description: '' }), t.Null()]),
              merchant_state: t.Union([t.String({ description: '' }), t.Null()]),
              pending_transaction_id: t.Union([
                t.String({
                  description:
                    'The identifier of the Pending Transaction associated with this Transaction.',
                }),
                t.Null(),
              ]),
              presentment_amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's presentment currency.",
              }),
              presentment_currency: t.String({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
              }),
              type: t.Literal('card_settlement', {
                description:
                  "A constant representing the object's type. For this resource it will always be `card_settlement`.",
              }),
            },
            {
              example: {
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
              title: 'Card Settlement',
              description:
                'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
            },
          ),
          t.Null(),
        ]),
        category: t.UnionEnum(
          [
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
          ],
          {
            description:
              'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
            default: undefined,
          },
        ),
        check_deposit_acceptance: t.Union([
          t.Object(
            {
              account_number: t.String({ description: 'The account number printed on the check.' }),
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              auxiliary_on_us: t.Union([
                t.String({
                  description:
                    'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                }),
                t.Null(),
              ]),
              check_deposit_id: t.String({
                description: 'The ID of the Check Deposit that was accepted.',
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                default: undefined,
              }),
              routing_number: t.String({ description: 'The routing number printed on the check.' }),
              serial_number: t.Union([
                t.String({
                  description:
                    'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                }),
                t.Null(),
              ]),
            },
            {
              example: {
                account_number: '987654321',
                amount: 100,
                auxiliary_on_us: '101',
                check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                currency: 'USD',
                routing_number: '101050001',
                serial_number: null,
              },
              title: 'Check Deposit Acceptance',
              description:
                'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
            },
          ),
          t.Null(),
        ]),
        check_deposit_return: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              check_deposit_id: t.String({
                description: 'The identifier of the Check Deposit that was returned.',
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                default: undefined,
              }),
              return_reason: t.UnionEnum(
                [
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
                ],
                { description: '', default: undefined },
              ),
              returned_at: t.Date({
                description:
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
              }),
              transaction_id: t.String({
                description:
                  'The identifier of the transaction that reversed the original check deposit transaction.',
              }),
            },
            {
              example: {
                amount: 100,
                check_deposit_id: 'check_deposit_f06n9gpg7sxn8t19lfc1',
                currency: 'USD',
                return_reason: 'insufficient_funds',
                returned_at: '2020-01-31T23:59:59Z',
                transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              },
              title: 'Check Deposit Return',
              description:
                'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
            },
          ),
          t.Null(),
        ]),
        check_transfer_intention: t.Union([
          t.Object(
            {
              address_city: t.String({ description: "The city of the check's destination." }),
              address_line1: t.String({
                description: "The street address of the check's destination.",
              }),
              address_line2: t.Union([
                t.String({
                  description: "The second line of the address of the check's destination.",
                }),
                t.Null(),
              ]),
              address_state: t.String({ description: "The state of the check's destination." }),
              address_zip: t.String({ description: "The postal code of the check's destination." }),
              amount: t.Integer({
                maximum: 9007199254740991,
                description: 'The transfer amount in USD cents.',
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                default: undefined,
              }),
              recipient_name: t.String({
                description: 'The name that will be printed on the check.',
              }),
              transfer_id: t.String({
                description: 'The identifier of the Check Transfer with which this is associated.',
              }),
            },
            {
              example: {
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
              title: 'Check Transfer Intention',
              description:
                'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
            },
          ),
          t.Null(),
        ]),
        check_transfer_rejection: t.Union([
          t.Object(
            {
              transfer_id: t.String({
                description: 'The identifier of the Check Transfer that led to this Transaction.',
              }),
            },
            {
              example: { transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
              title: 'Check Transfer Rejection',
              description:
                'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
            },
          ),
          t.Null(),
        ]),
        check_transfer_return: t.Union([
          t.Object(
            {
              file_id: t.Union([
                t.String({
                  description:
                    'If available, a document with additional information about the return.',
                }),
                t.Null(),
              ]),
              transfer_id: t.String({
                description: 'The identifier of the returned Check Transfer.',
              }),
            },
            {
              example: { file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
              title: 'Check Transfer Return',
              description:
                'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
            },
          ),
          t.Null(),
        ]),
        check_transfer_stop_payment_request: t.Union([
          t.Object(
            {
              requested_at: t.Date({ description: 'The time the stop-payment was requested.' }),
              transaction_id: t.String({
                description: 'The transaction ID of the corresponding credit transaction.',
              }),
              transfer_id: t.String({
                description: 'The ID of the check transfer that was stopped.',
              }),
              type: t.Literal('check_transfer_stop_payment_request', {
                description:
                  "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
              }),
            },
            {
              example: {
                requested_at: '2020-01-31T23:59:59Z',
                transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                type: 'check_transfer_stop_payment_request',
              },
              title: 'Check Transfer Stop Payment Request',
              description:
                'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
            },
          ),
          t.Null(),
        ]),
        dispute_resolution: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                default: undefined,
              }),
              disputed_transaction_id: t.String({
                description: 'The identifier of the Transaction that was disputed.',
              }),
            },
            {
              example: {
                amount: 100,
                currency: 'USD',
                disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              },
              title: 'Dispute Resolution',
              description:
                'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
            },
          ),
          t.Null(),
        ]),
        empyreal_cash_deposit: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              bag_id: t.String({ description: '' }),
              deposit_date: t.Date({ description: '' }),
            },
            {
              example: { amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' },
              title: 'Empyreal Cash Deposit',
              description:
                'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
            },
          ),
          t.Null(),
        ]),
        inbound_ach_transfer: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              originator_company_descriptive_date: t.Union([
                t.String({ description: '' }),
                t.Null(),
              ]),
              originator_company_discretionary_data: t.Union([
                t.String({ description: '' }),
                t.Null(),
              ]),
              originator_company_entry_description: t.String({ description: '' }),
              originator_company_id: t.String({ description: '' }),
              originator_company_name: t.String({ description: '' }),
              receiver_id_number: t.Union([t.String({ description: '' }), t.Null()]),
              receiver_name: t.Union([t.String({ description: '' }), t.Null()]),
              trace_number: t.String({ description: '' }),
            },
            {
              example: {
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
              title: 'Inbound ACH Transfer',
              description:
                'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
            },
          ),
          t.Null(),
        ]),
        inbound_check: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              check_front_image_file_id: t.Union([t.String({ description: '' }), t.Null()]),
              check_number: t.Union([t.String({ description: '' }), t.Null()]),
              check_rear_image_file_id: t.Union([t.String({ description: '' }), t.Null()]),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                default: undefined,
              }),
            },
            {
              example: {
                amount: 100,
                check_front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                check_number: '       00000123',
                check_rear_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
                currency: 'USD',
              },
              title: 'Inbound Check',
              description:
                'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
            },
          ),
          t.Null(),
        ]),
        inbound_international_ach_transfer: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
              destination_country_code: t.String({ description: '' }),
              destination_currency_code: t.String({ description: '' }),
              foreign_exchange_indicator: t.String({ description: '' }),
              foreign_exchange_reference: t.Union([t.String({ description: '' }), t.Null()]),
              foreign_exchange_reference_indicator: t.String({ description: '' }),
              foreign_payment_amount: t.Integer({ maximum: 9007199254740991, description: '' }),
              foreign_trace_number: t.Union([t.String({ description: '' }), t.Null()]),
              international_transaction_type_code: t.String({ description: '' }),
              originating_currency_code: t.String({ description: '' }),
              originating_depository_financial_institution_branch_country: t.String({
                description: '',
              }),
              originating_depository_financial_institution_id: t.String({ description: '' }),
              originating_depository_financial_institution_id_qualifier: t.String({
                description: '',
              }),
              originating_depository_financial_institution_name: t.String({ description: '' }),
              originator_city: t.String({ description: '' }),
              originator_company_entry_description: t.String({ description: '' }),
              originator_country: t.String({ description: '' }),
              originator_identification: t.String({ description: '' }),
              originator_name: t.String({ description: '' }),
              originator_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
              originator_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
              originator_street_address: t.String({ description: '' }),
              payment_related_information: t.Union([t.String({ description: '' }), t.Null()]),
              payment_related_information2: t.Union([t.String({ description: '' }), t.Null()]),
              receiver_city: t.String({ description: '' }),
              receiver_country: t.String({ description: '' }),
              receiver_identification_number: t.Union([t.String({ description: '' }), t.Null()]),
              receiver_postal_code: t.Union([t.String({ description: '' }), t.Null()]),
              receiver_state_or_province: t.Union([t.String({ description: '' }), t.Null()]),
              receiver_street_address: t.String({ description: '' }),
              receiving_company_or_individual_name: t.String({ description: '' }),
              receiving_depository_financial_institution_country: t.String({ description: '' }),
              receiving_depository_financial_institution_id: t.String({ description: '' }),
              receiving_depository_financial_institution_id_qualifier: t.String({
                description: '',
              }),
              receiving_depository_financial_institution_name: t.String({ description: '' }),
              trace_number: t.String({ description: '' }),
            },
            {
              example: {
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
              title: 'Inbound International ACH Transfer',
              description:
                'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
            },
          ),
          t.Null(),
        ]),
        inbound_real_time_payments_transfer_confirmation: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
              }),
              creditor_name: t.String({
                description:
                  'The name the sender of the transfer specified as the recipient of the transfer.',
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                default: undefined,
              }),
              debtor_account_number: t.String({
                description: 'The account number of the account that sent the transfer.',
              }),
              debtor_name: t.String({
                description: 'The name provided by the sender of the transfer.',
              }),
              debtor_routing_number: t.String({
                description: 'The routing number of the account that sent the transfer.',
              }),
              remittance_information: t.Union([
                t.String({ description: 'Additional information included with the transfer.' }),
                t.Null(),
              ]),
              transaction_identification: t.String({
                description: 'The Real Time Payments network identification of the transfer',
              }),
            },
            {
              example: {
                amount: 100,
                creditor_name: 'Ian Crease',
                currency: 'USD',
                debtor_account_number: '987654321',
                debtor_name: 'National Phonograph Company',
                debtor_routing_number: '101050001',
                remittance_information: 'Invoice 29582',
                transaction_identification: '20220501234567891T1BSLZO01745013025',
              },
              title: 'Inbound Real Time Payments Transfer Confirmation',
              description:
                'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
            },
          ),
          t.Null(),
        ]),
        inbound_wire_drawdown_payment: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              beneficiary_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
              beneficiary_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
              beneficiary_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
              beneficiary_name: t.Union([t.String({ description: '' }), t.Null()]),
              beneficiary_reference: t.Union([t.String({ description: '' }), t.Null()]),
              description: t.String({ description: '' }),
              input_message_accountability_data: t.Union([t.String({ description: '' }), t.Null()]),
              originator_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
              originator_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
              originator_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
              originator_name: t.Union([t.String({ description: '' }), t.Null()]),
              originator_to_beneficiary_information: t.Union([
                t.String({ description: '' }),
                t.Null(),
              ]),
            },
            {
              example: {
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
              title: 'Inbound Wire Drawdown Payment',
              description:
                'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
            },
          ),
          t.Null(),
        ]),
        inbound_wire_drawdown_payment_reversal: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description: 'The amount that was reversed.',
              }),
              description: t.String({
                description: 'The description on the reversal message from Fedwire.',
              }),
              input_cycle_date: t.Date({
                description: 'The Fedwire cycle date for the wire reversal.',
              }),
              input_message_accountability_data: t.String({
                description: 'The Fedwire transaction identifier.',
              }),
              input_sequence_number: t.String({ description: 'The Fedwire sequence number.' }),
              input_source: t.String({ description: 'The Fedwire input source identifier.' }),
              previous_message_input_cycle_date: t.Date({
                description: 'The Fedwire cycle date for the wire transfer that was reversed.',
              }),
              previous_message_input_message_accountability_data: t.String({
                description:
                  'The Fedwire transaction identifier for the wire transfer that was reversed.',
              }),
              previous_message_input_sequence_number: t.String({
                description: 'The Fedwire sequence number for the wire transfer that was reversed.',
              }),
              previous_message_input_source: t.String({
                description:
                  'The Fedwire input source identifier for the wire transfer that was reversed.',
              }),
            },
            {
              example: {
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
              title: 'Inbound Wire Drawdown Payment Reversal',
              description:
                'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
            },
          ),
          t.Null(),
        ]),
        inbound_wire_reversal: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description: 'The amount that was reversed.',
              }),
              description: t.String({
                description: 'The description on the reversal message from Fedwire.',
              }),
              financial_institution_to_financial_institution_information: t.Union([
                t.String({
                  description:
                    'Additional financial institution information included in the wire reversal.',
                }),
                t.Null(),
              ]),
              input_cycle_date: t.Date({
                description: 'The Fedwire cycle date for the wire reversal.',
              }),
              input_message_accountability_data: t.String({
                description: 'The Fedwire transaction identifier.',
              }),
              input_sequence_number: t.String({ description: 'The Fedwire sequence number.' }),
              input_source: t.String({ description: 'The Fedwire input source identifier.' }),
              previous_message_input_cycle_date: t.Date({
                description: 'The Fedwire cycle date for the wire transfer that was reversed.',
              }),
              previous_message_input_message_accountability_data: t.String({
                description:
                  'The Fedwire transaction identifier for the wire transfer that was reversed.',
              }),
              previous_message_input_sequence_number: t.String({
                description: 'The Fedwire sequence number for the wire transfer that was reversed.',
              }),
              previous_message_input_source: t.String({
                description:
                  'The Fedwire input source identifier for the wire transfer that was reversed.',
              }),
              receiver_financial_institution_information: t.Union([
                t.String({
                  description:
                    'Information included in the wire reversal for the receiving financial institution.',
                }),
                t.Null(),
              ]),
            },
            {
              example: {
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
              title: 'Inbound Wire Reversal',
              description:
                'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
            },
          ),
          t.Null(),
        ]),
        inbound_wire_transfer: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              beneficiary_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
              beneficiary_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
              beneficiary_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
              beneficiary_name: t.Union([t.String({ description: '' }), t.Null()]),
              beneficiary_reference: t.Union([t.String({ description: '' }), t.Null()]),
              description: t.String({ description: '' }),
              input_message_accountability_data: t.Union([t.String({ description: '' }), t.Null()]),
              originator_address_line1: t.Union([t.String({ description: '' }), t.Null()]),
              originator_address_line2: t.Union([t.String({ description: '' }), t.Null()]),
              originator_address_line3: t.Union([t.String({ description: '' }), t.Null()]),
              originator_name: t.Union([t.String({ description: '' }), t.Null()]),
              originator_to_beneficiary_information: t.Union([
                t.String({ description: '' }),
                t.Null(),
              ]),
              originator_to_beneficiary_information_line1: t.Union([
                t.String({ description: '' }),
                t.Null(),
              ]),
              originator_to_beneficiary_information_line2: t.Union([
                t.String({ description: '' }),
                t.Null(),
              ]),
              originator_to_beneficiary_information_line3: t.Union([
                t.String({ description: '' }),
                t.Null(),
              ]),
              originator_to_beneficiary_information_line4: t.Union([
                t.String({ description: '' }),
                t.Null(),
              ]),
            },
            {
              example: {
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
              title: 'Inbound Wire Transfer',
              description:
                'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
            },
          ),
          t.Null(),
        ]),
        interest_payment: t.Union([
          t.Object(
            {
              accrued_on_account_id: t.Union([
                t.String({ description: 'The account on which the interest was accrued.' }),
                t.Null(),
              ]),
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                default: undefined,
              }),
              period_end: t.Date({
                description: 'The end of the period for which this transaction paid interest.',
              }),
              period_start: t.Date({
                description: 'The start of the period for which this transaction paid interest.',
              }),
            },
            {
              example: {
                accrued_on_account_id: 'account_in71c4amph0vgo2qllky',
                amount: 100,
                currency: 'USD',
                period_end: '2023-03-31T23:59:59Z',
                period_start: '2023-03-01T00:00:00Z',
              },
              title: 'Interest Payment',
              description:
                'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
            },
          ),
          t.Null(),
        ]),
        internal_source: t.Union([
          t.Object(
            {
              amount: t.Integer({
                maximum: 9007199254740991,
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
              currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                default: undefined,
              }),
              reason: t.UnionEnum(
                [
                  'bank_migration',
                  'cashback',
                  'empyreal_adjustment',
                  'error',
                  'error_correction',
                  'fees',
                  'interest',
                  'sample_funds',
                  'sample_funds_return',
                ],
                { description: '', default: undefined },
              ),
            },
            {
              example: { amount: 100, currency: 'USD', reason: 'sample_funds' },
              title: 'Internal Source',
              description:
                'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
            },
          ),
          t.Null(),
        ]),
        sample_funds: t.Union([
          t.Object(
            { originator: t.String({ description: 'Where the sample funds came from.' }) },
            {
              example: { originator: 'dashboard' },
              title: 'Sample Funds',
              description:
                'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
            },
          ),
          t.Null(),
        ]),
        wire_drawdown_payment_intention: t.Union([
          t.Object(
            {
              account_number: t.String({ description: '' }),
              amount: t.Integer({
                maximum: 9007199254740991,
                description: 'The transfer amount in USD cents.',
              }),
              message_to_recipient: t.String({ description: '' }),
              routing_number: t.String({ description: '' }),
              transfer_id: t.String({ description: '' }),
            },
            {
              example: {
                account_number: '987654321',
                amount: 100,
                message_to_recipient: 'HELLO',
                routing_number: '101050001',
                transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
              },
              title: 'Wire Drawdown Payment Intention',
              description:
                'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
            },
          ),
          t.Null(),
        ]),
        wire_drawdown_payment_rejection: t.Union([
          t.Object(
            { transfer_id: t.String({ description: '' }) },
            {
              example: { transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' },
              title: 'Wire Drawdown Payment Rejection',
              description:
                'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
            },
          ),
          t.Null(),
        ]),
        wire_transfer_intention: t.Union([
          t.Object(
            {
              account_number: t.String({ description: 'The destination account number.' }),
              amount: t.Integer({
                maximum: 9007199254740991,
                description: 'The transfer amount in USD cents.',
              }),
              message_to_recipient: t.String({
                description: "The message that will show on the recipient's bank statement.",
              }),
              routing_number: t.String({
                description:
                  "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
              }),
              transfer_id: t.String({ description: '' }),
            },
            {
              example: {
                account_number: '987654321',
                amount: 100,
                message_to_recipient: 'HELLO',
                routing_number: '101050001',
                transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u',
              },
              title: 'Wire Transfer Intention',
              description:
                'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
            },
          ),
          t.Null(),
        ]),
        wire_transfer_rejection: t.Union([
          t.Object(
            { transfer_id: t.String({ description: '' }) },
            {
              example: { transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' },
              title: 'Wire Transfer Rejection',
              description:
                'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
            },
          ),
          t.Null(),
        ]),
      },
      {
        example: {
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
        title: 'Transaction Source',
        description:
          'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
      },
    ),
    type: t.Literal('transaction', {
      description:
        "A constant representing the object's type. For this resource it will always be `transaction`.",
    }),
  },
  {
    example: {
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
    title: 'Transaction',
    description:
      "Transactions are the immutable additions and removals of money from your bank account. They're the equivalent of line items on your bank statement.",
  },
)

export const TransactionListSchema = t.Object(
  {
    data: t.Array(TransactionSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Transaction List',
    description: 'A list of Transaction objects',
  },
)

export const UpdateACardParametersSchema = t.Object(
  {
    billing_address: t.Optional(
      t.Object(
        {
          city: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The city of the billing address.',
          }),
          line1: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The first line of the billing address.',
          }),
          line2: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 200,
              description: 'The second line of the billing address.',
            }),
          ),
          postal_code: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The postal code of the billing address.',
          }),
          state: t.String({
            minLength: 1,
            maxLength: 200,
            description: 'The US state of the billing address.',
          }),
        },
        { description: "The card's updated billing address." },
      ),
    ),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'The description you choose to give the card.',
      }),
    ),
    digital_wallet: t.Optional(
      t.Object(
        {
          card_profile_id: t.Optional(
            t.String({
              description:
                'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
            }),
          ),
          email: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 200,
              description:
                'An email address that can be used to verify the cardholder via one-time passcode over email.',
            }),
          ),
          phone: t.Optional(
            t.String({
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
    status: t.Optional(
      t.UnionEnum(['active', 'disabled', 'canceled'], {
        description: 'The status to update the Card with.',
        default: undefined,
      }),
    ),
  },
  { example: { description: 'New description' } },
)

export const UpdateALimitParametersSchema = t.Object(
  {
    status: t.UnionEnum(['inactive', 'active'], {
      description: 'The status to update the limit with.',
      default: undefined,
    }),
  },
  { example: { status: 'inactive' } },
)

export const UpdateAnAccountNumberParametersSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'The name you choose for the Account Number.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'disabled', 'canceled'], {
        description: 'This indicates if transfers can be made to the Account Number.',
        default: undefined,
      }),
    ),
  },
  { example: { status: 'disabled' } },
)

export const UpdateAnAccountParametersSchema = t.Object(
  {
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 200, description: 'The new name of the Account.' }),
    ),
  },
  { example: { name: 'My renamed account' } },
)

export const UpdateAnEventSubscriptionParametersSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(['active', 'disabled', 'deleted'], {
        description: 'The status to update the Event Subscription with.',
        default: undefined,
      }),
    ),
  },
  { example: {} },
)

export const UpdateAnExternalAccountParametersSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 200,
        description: 'The description you choose to give the external account.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'archived'], {
        description: 'The status of the External Account.',
        default: undefined,
      }),
    ),
  },
  { example: { description: 'New description' } },
)

export const WireDrawdownRequestSchema = t.Object(
  {
    account_number_id: t.String({
      description:
        'The Account Number to which the recipient of this request is being requested to send funds.',
    }),
    amount: t.Integer({
      maximum: 9007199254740991,
      description: 'The amount being requested in cents.',
    }),
    currency: t.String({
      description:
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
    }),
    fulfillment_transaction_id: t.Union([
      t.String({
        description:
          'If the recipient fulfills the drawdown request by sending funds, then this will be the identifier of the corresponding Transaction.',
      }),
      t.Null(),
    ]),
    id: t.String({ description: 'The Wire drawdown request identifier.' }),
    message_to_recipient: t.String({
      description: 'The message the recipient will see as part of the drawdown request.',
    }),
    recipient_account_number: t.String({
      description: "The drawdown request's recipient's account number.",
    }),
    recipient_address_line1: t.Union([
      t.String({ description: "Line 1 of the drawdown request's recipient's address." }),
      t.Null(),
    ]),
    recipient_address_line2: t.Union([
      t.String({ description: "Line 2 of the drawdown request's recipient's address." }),
      t.Null(),
    ]),
    recipient_address_line3: t.Union([
      t.String({ description: "Line 3 of the drawdown request's recipient's address." }),
      t.Null(),
    ]),
    recipient_name: t.Union([
      t.String({ description: "The drawdown request's recipient's name." }),
      t.Null(),
    ]),
    recipient_routing_number: t.String({
      description: "The drawdown request's recipient's routing number.",
    }),
    status: t.UnionEnum(['pending_submission', 'pending_response', 'fulfilled', 'refused'], {
      description: 'The lifecycle status of the drawdown request.',
      default: undefined,
    }),
    submission: t.Union([
      t.Object(
        {
          input_message_accountability_data: t.String({
            description:
              'The input message accountability data (IMAD) uniquely identifying the submission with Fedwire.',
          }),
        },
        {
          example: { input_message_accountability_data: '20220118MMQFMP0P000003' },
          title: 'Wire Drawdown Request Submission',
          description:
            'After the drawdown request is submitted to Fedwire, this will contain supplemental details.',
        },
      ),
      t.Null(),
    ]),
    type: t.Literal('wire_drawdown_request', {
      description:
        "A constant representing the object's type. For this resource it will always be `wire_drawdown_request`.",
    }),
  },
  {
    example: {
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
    title: 'Wire Drawdown Request',
    description:
      'Wire drawdown requests enable you to request that someone else send you a wire. This feature is in beta; reach out to [support@increase.com](mailto:support@increase.com) to learn more.',
  },
)

export const WireDrawdownRequestListSchema = t.Object(
  {
    data: t.Array(WireDrawdownRequestSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Wire Drawdown Request List',
    description: 'A list of Wire Drawdown Request objects',
  },
)

export const WireTransferSchema = t.Object(
  {
    account_id: t.String({ description: 'The Account to which the transfer belongs.' }),
    account_number: t.String({ description: 'The destination account number.' }),
    amount: t.Integer({
      maximum: 9007199254740991,
      description: 'The transfer amount in USD cents.',
    }),
    approval: t.Union([
      t.Object(
        {
          approved_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
          }),
        },
        {
          example: { approved_at: '2020-01-31T23:59:59Z' },
          title: 'Transfer Approval',
          description:
            'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
        },
      ),
      t.Null(),
    ]),
    beneficiary_address_line1: t.Union([
      t.String({ description: "The beneficiary's address line 1." }),
      t.Null(),
    ]),
    beneficiary_address_line2: t.Union([
      t.String({ description: "The beneficiary's address line 2." }),
      t.Null(),
    ]),
    beneficiary_address_line3: t.Union([
      t.String({ description: "The beneficiary's address line 3." }),
      t.Null(),
    ]),
    beneficiary_name: t.Union([t.String({ description: "The beneficiary's name." }), t.Null()]),
    cancellation: t.Union([
      t.Object(
        {
          canceled_at: t.Date({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
          }),
        },
        {
          example: { canceled_at: '2020-01-31T23:59:59Z' },
          title: 'Transfer Cancellation',
          description:
            'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
        },
      ),
      t.Null(),
    ]),
    created_at: t.Date({
      description:
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
    }),
    currency: t.UnionEnum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'], {
      description:
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For wire transfers this is always equal to `usd`.",
      default: undefined,
    }),
    external_account_id: t.Union([
      t.String({
        description: 'The identifier of the External Account the transfer was made to, if any.',
      }),
      t.Null(),
    ]),
    id: t.String({ description: "The wire transfer's identifier." }),
    message_to_recipient: t.Union([
      t.String({ description: "The message that will show on the recipient's bank statement." }),
      t.Null(),
    ]),
    network: t.Literal('wire', { description: "The transfer's network." }),
    reversal: t.Union([
      t.Object(
        {
          amount: t.Integer({
            maximum: 9007199254740991,
            description: 'The amount that was reversed.',
          }),
          description: t.String({
            description: 'The description on the reversal message from Fedwire.',
          }),
          financial_institution_to_financial_institution_information: t.Union([
            t.String({
              description:
                'Additional financial institution information included in the wire reversal.',
            }),
            t.Null(),
          ]),
          input_cycle_date: t.Date({
            description: 'The Fedwire cycle date for the wire reversal.',
          }),
          input_message_accountability_data: t.String({
            description: 'The Fedwire transaction identifier.',
          }),
          input_sequence_number: t.String({ description: 'The Fedwire sequence number.' }),
          input_source: t.String({ description: 'The Fedwire input source identifier.' }),
          previous_message_input_cycle_date: t.Date({
            description: 'The Fedwire cycle date for the wire transfer that was reversed.',
          }),
          previous_message_input_message_accountability_data: t.String({
            description:
              'The Fedwire transaction identifier for the wire transfer that was reversed.',
          }),
          previous_message_input_sequence_number: t.String({
            description: 'The Fedwire sequence number for the wire transfer that was reversed.',
          }),
          previous_message_input_source: t.String({
            description:
              'The Fedwire input source identifier for the wire transfer that was reversed.',
          }),
          receiver_financial_institution_information: t.Union([
            t.String({
              description:
                'Information included in the wire reversal for the receiving financial institution.',
            }),
            t.Null(),
          ]),
        },
        {
          example: {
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
          title: 'Inbound Wire Reversal',
          description: 'If your transfer is reversed, this will contain details of the reversal.',
        },
      ),
      t.Null(),
    ]),
    routing_number: t.String({
      description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
    }),
    status: t.UnionEnum(
      [
        'canceled',
        'requires_attention',
        'pending_approval',
        'rejected',
        'reversed',
        'complete',
        'pending_creating',
      ],
      { description: 'The lifecycle status of the transfer.', default: undefined },
    ),
    submission: t.Union([
      t.Object(
        {
          input_message_accountability_data: t.String({
            description: 'The accountability data for the submission.',
          }),
          submitted_at: t.Date({
            description: 'When this wire transfer was submitted to Fedwire.',
          }),
        },
        {
          example: {
            input_message_accountability_data: '20220118MMQFMP0P000002',
            submitted_at: '2020-01-31T23:59:59Z',
          },
          title: 'Wire Transfer Submission',
          description:
            'After the transfer is submitted to Fedwire, this will contain supplemental details.',
        },
      ),
      t.Null(),
    ]),
    template_id: t.Union([
      t.String({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
      t.Null(),
    ]),
    transaction_id: t.Union([
      t.String({ description: 'The ID for the transaction funding the transfer.' }),
      t.Null(),
    ]),
    type: t.Literal('wire_transfer', {
      description:
        "A constant representing the object's type. For this resource it will always be `wire_transfer`.",
    }),
  },
  {
    example: {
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
    title: 'Wire Transfer',
    description:
      'Wire transfers move funds between your Increase account and any other account accessible by Fedwire.',
  },
)

export const WireTransferListSchema = t.Object(
  {
    data: t.Array(WireTransferSchema, { description: 'The contents of the list.' }),
    next_cursor: t.Union([
      t.String({ description: 'A pointer to a place in the list.' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    title: 'Wire Transfer List',
    description: 'A list of Wire Transfer objects',
  },
)
