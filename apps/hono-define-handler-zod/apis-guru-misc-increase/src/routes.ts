import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountSchema = z
  .object({
    balances: z
      .object({
        available_balance: z
          .int()
          .meta({
            description:
              "The Account's available balance, representing the current balance less any open Pending Transactions on the Account.",
          }),
        current_balance: z
          .int()
          .meta({
            description:
              "The Account's current balance, representing the sum of all posted Transactions on the Account.",
          }),
      })
      .meta({
        description:
          "The Account's balances in the minor unit of its currency. For dollars, for example, these values will represent cents.",
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account was created.',
      }),
    currency: z
      .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Account currency.',
      }),
    entity_id: z
      .string()
      .nullable()
      .meta({ description: 'The identifier for the Entity the Account belongs to.' }),
    id: z.string().meta({ description: 'The Account identifier.' }),
    informational_entity_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The identifier of an Entity that, while not owning the Account, is associated with its activity.',
      }),
    interest_accrued: z
      .string()
      .meta({
        description:
          'The interest accrued but not yet paid, expressed as a string containing a floating-point value.',
      }),
    interest_accrued_at: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The latest [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which interest was accrued.',
      }),
    name: z.string().meta({ description: 'The name you choose for the Account.' }),
    status: z.enum(['open', 'closed']).meta({ description: 'The status of the Account.' }),
    type: z
      .literal('account')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `account`.",
      }),
  })
  .meta({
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
  })

export type Account = z.infer<typeof AccountSchema>

export const AccountListSchema = z
  .object({
    data: z.array(AccountSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type AccountList = z.infer<typeof AccountListSchema>

export const AccountNumberSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier for the account this Account Number belongs to.' }),
    account_number: z.string().meta({ description: 'The account number.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Number was created.',
      }),
    id: z.string().meta({ description: 'The Account Number identifier.' }),
    name: z.string().meta({ description: 'The name you choose for the Account Number.' }),
    routing_number: z
      .string()
      .meta({
        description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
      }),
    status: z
      .enum(['active', 'disabled', 'canceled'])
      .meta({ description: 'This indicates if payments can be made to the Account Number.' }),
    type: z
      .literal('account_number')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `account_number`.",
      }),
  })
  .meta({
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
  })

export type AccountNumber = z.infer<typeof AccountNumberSchema>

export const AccountNumberListSchema = z
  .object({
    data: z.array(AccountNumberSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type AccountNumberList = z.infer<typeof AccountNumberListSchema>

export const AccountStatementSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier for the Account this Account Statement belongs to.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Statement was created.',
      }),
    ending_balance: z
      .int()
      .meta({ description: "The Account's balance at the start of its statement period." }),
    file_id: z
      .string()
      .meta({ description: 'The identifier of the File containing a PDF of the statement.' }),
    id: z.string().meta({ description: 'The Account Statement identifier.' }),
    starting_balance: z
      .int()
      .meta({ description: "The Account's balance at the start of its statement period." }),
    statement_period_end: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the end of the period the Account Statement covers.',
      }),
    statement_period_start: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the start of the period the Account Statement covers.',
      }),
    type: z
      .literal('account_statement')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `account_statement`.",
      }),
  })
  .meta({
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
  })

export type AccountStatement = z.infer<typeof AccountStatementSchema>

export const AccountStatementListSchema = z
  .object({
    data: z.array(AccountStatementSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type AccountStatementList = z.infer<typeof AccountStatementListSchema>

export const AccountTransferSchema = z
  .object({
    account_id: z.string().meta({ description: 'The Account to which the transfer belongs.' }),
    amount: z
      .int()
      .meta({
        description:
          'The transfer amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
      }),
    approval: z
      .object({
        approved_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
          }),
      })
      .nullable()
      .meta({
        description:
          'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
        examples: [{ approved_at: '2020-01-31T23:59:59Z' }],
      }),
    cancellation: z
      .object({
        canceled_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
          }),
      })
      .nullable()
      .meta({
        description:
          'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
        examples: [{ canceled_at: '2020-01-31T23:59:59Z' }],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      }),
    currency: z
      .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
      }),
    description: z
      .string()
      .meta({ description: 'The description that will show on the transactions.' }),
    destination_account_id: z
      .string()
      .meta({ description: "The destination account's identifier." }),
    destination_transaction_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID for the transaction receiving the transfer.' }),
    id: z.string().meta({ description: "The account transfer's identifier." }),
    network: z.literal('account').meta({ description: "The transfer's network." }),
    status: z
      .enum([
        'pending_submission',
        'pending_approval',
        'canceled',
        'requires_attention',
        'flagged_by_operator',
        'complete',
      ])
      .meta({ description: 'The lifecycle status of the transfer.' }),
    template_id: z
      .string()
      .nullable()
      .meta({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
    transaction_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID for the transaction funding the transfer.' }),
    type: z
      .literal('account_transfer')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `account_transfer`.",
      }),
  })
  .meta({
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
  })

export type AccountTransfer = z.infer<typeof AccountTransferSchema>

export const AccountTransferListSchema = z
  .object({
    data: z.array(AccountTransferSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type AccountTransferList = z.infer<typeof AccountTransferListSchema>

export const AchPrenotificationSchema = z
  .object({
    account_number: z.string().meta({ description: 'The destination account number.' }),
    addendum: z
      .string()
      .nullable()
      .meta({ description: 'Additional information for the recipient.' }),
    company_descriptive_date: z
      .string()
      .nullable()
      .meta({ description: 'The description of the date of the notification.' }),
    company_discretionary_data: z
      .string()
      .nullable()
      .meta({ description: 'Optional data associated with the notification.' }),
    company_entry_description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the notification.' }),
    company_name: z
      .string()
      .nullable()
      .meta({ description: 'The name by which you know the company.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the prenotification was created.',
      }),
    credit_debit_indicator: z
      .enum(['credit', 'debit'])
      .nullable()
      .meta({ description: 'If the notification is for a future credit or debit.' }),
    effective_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    id: z.string().meta({ description: "The ACH Prenotification's identifier." }),
    prenotification_return: z
      .object({
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Prenotification was returned.',
          }),
        return_reason_code: z
          .string()
          .meta({ description: 'Why the Prenotification was returned.' }),
      })
      .nullable()
      .meta({
        description:
          'If your prenotification is returned, this will contain details of the return.',
        examples: [
          {
            created_at: '2020-01-31T23:59:59Z',
            return_reason_code: 'corporate_customer_advised_not_authorized',
          },
        ],
      }),
    routing_number: z
      .string()
      .meta({
        description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
      }),
    status: z
      .enum(['pending_submitting', 'requires_attention', 'returned', 'submitted'])
      .meta({ description: 'The lifecycle status of the ACH Prenotification.' }),
    type: z
      .literal('ach_prenotification')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `ach_prenotification`.",
      }),
  })
  .meta({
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
  })

export type AchPrenotification = z.infer<typeof AchPrenotificationSchema>

export const AchPrenotificationListSchema = z
  .object({
    data: z.array(AchPrenotificationSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type AchPrenotificationList = z.infer<typeof AchPrenotificationListSchema>

export const AchTransferSchema = z
  .object({
    account_id: z.string().meta({ description: 'The Account to which the transfer belongs.' }),
    account_number: z.string().meta({ description: 'The destination account number.' }),
    addendum: z
      .string()
      .nullable()
      .meta({ description: 'Additional information that will be sent to the recipient.' }),
    amount: z
      .int()
      .meta({
        description:
          'The transfer amount in USD cents. A positive amount indicates a credit transfer pushing funds to the receiving account. A negative amount indicates a debit transfer pulling funds from the receiving account.',
      }),
    approval: z
      .object({
        approved_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
          }),
      })
      .nullable()
      .meta({
        description:
          'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
        examples: [{ approved_at: '2020-01-31T23:59:59Z' }],
      }),
    cancellation: z
      .object({
        canceled_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
          }),
      })
      .nullable()
      .meta({
        description:
          'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
        examples: [{ canceled_at: '2020-01-31T23:59:59Z' }],
      }),
    company_descriptive_date: z
      .string()
      .nullable()
      .meta({ description: 'The description of the date of the transfer.' }),
    company_discretionary_data: z
      .string()
      .nullable()
      .meta({ description: 'The data you chose to associate with the transfer.' }),
    company_entry_description: z
      .string()
      .nullable()
      .meta({
        description: 'The description of the transfer you set to be shown to the recipient.',
      }),
    company_name: z
      .string()
      .nullable()
      .meta({ description: 'The name by which the recipient knows you.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      }),
    currency: z
      .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
      .meta({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For ACH transfers this is always equal to `usd`.",
      }),
    external_account_id: z
      .string()
      .nullable()
      .meta({
        description: 'The identifier of the External Account the transfer was made to, if any.',
      }),
    funding: z
      .enum(['checking', 'savings'])
      .meta({ description: 'The type of the account to which the transfer will be sent.' }),
    id: z.string().meta({ description: "The ACH transfer's identifier." }),
    individual_id: z
      .string()
      .nullable()
      .meta({ description: 'Your identifer for the transfer recipient.' }),
    individual_name: z
      .string()
      .nullable()
      .meta({
        description:
          "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
      }),
    network: z.literal('ach').meta({ description: "The transfer's network." }),
    notification_of_change: z
      .object({
        change_code: z.string().meta({ description: 'The type of change that occurred.' }),
        corrected_data: z.string().meta({ description: 'The corrected data.' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the notification occurred.',
          }),
      })
      .nullable()
      .meta({
        description:
          'If the receiving bank accepts the transfer but notifies that future transfers should use different details, this will contain those details.',
        examples: [
          {
            change_code: 'incorrect_transaction_code',
            corrected_data: '32',
            created_at: '2020-01-31T23:59:59Z',
          },
        ],
      }),
    return: z
      .object({
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
          }),
        return_reason_code: z
          .enum([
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
          ])
          .meta({ description: 'Why the ACH Transfer was returned.' }),
        transaction_id: z
          .string()
          .meta({ description: 'The identifier of the Tranasaction associated with this return.' }),
        transfer_id: z
          .string()
          .meta({ description: 'The identifier of the ACH Transfer associated with this return.' }),
      })
      .nullable()
      .meta({
        description: 'If your transfer is returned, this will contain details of the return.',
        examples: [
          {
            created_at: '2020-01-31T23:59:59Z',
            return_reason_code: 'insufficient_fund',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
            transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q',
          },
        ],
      }),
    routing_number: z
      .string()
      .meta({
        description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
      }),
    standard_entry_class_code: z
      .enum(['corporate_credit_or_debit', 'prearranged_payments_and_deposit', 'internet_initiated'])
      .meta({ description: 'The Standard Entry Class (SEC) code to use for the transfer.' }),
    statement_descriptor: z
      .string()
      .meta({ description: "The descriptor that will show on the recipient's bank statement." }),
    status: z
      .enum([
        'pending_approval',
        'canceled',
        'pending_submission',
        'submitted',
        'returned',
        'requires_attention',
        'rejected',
      ])
      .meta({ description: 'The lifecycle status of the transfer.' }),
    submission: z
      .object({
        submitted_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the ACH transfer was sent to FedACH.' }),
        trace_number: z.string().meta({ description: 'The trace number for the submission.' }),
      })
      .nullable()
      .meta({
        description:
          'After the transfer is submitted to FedACH, this will contain supplemental details.',
        examples: [{ submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' }],
      }),
    template_id: z
      .string()
      .nullable()
      .meta({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
    transaction_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID for the transaction funding the transfer.' }),
    type: z
      .literal('ach_transfer')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `ach_transfer`.",
      }),
  })
  .meta({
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
  })

export type AchTransfer = z.infer<typeof AchTransferSchema>

export const AchTransferListSchema = z
  .object({
    data: z.array(AchTransferSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type AchTransferList = z.infer<typeof AchTransferListSchema>

export const ActionARealTimeDecisionParametersSchema = z
  .object({
    card_authorization: z
      .object({
        decision: z
          .enum(['approve', 'decline'])
          .meta({ description: 'Whether the card authorization should be approved or declined.' }),
      })
      .meta({
        description:
          'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
      })
      .exactOptional(),
    digital_wallet_authentication: z
      .object({
        result: z
          .enum(['success', 'failure'])
          .meta({
            description: 'Whether your application was able to deliver the one-time passcode.',
          }),
      })
      .meta({
        description:
          'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
      })
      .exactOptional(),
    digital_wallet_token: z
      .object({
        approval: z
          .object({
            card_profile_id: z
              .string()
              .meta({
                description:
                  'The identifier of the Card Profile to assign to the Digital Wallet token.',
              }),
            email: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'An email address that can be used to verify the cardholder via one-time passcode.',
              })
              .exactOptional(),
            phone: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'If your application approves the provisioning attempt, this contains metadata about the digital wallet token that will be generated.',
          })
          .exactOptional(),
        decline: z
          .object({
            reason: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'Why the tokenization attempt was declined. This is for logging purposes only and is not displayed to the end-user.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'If your application declines the provisioning attempt, this contains details about the decline.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'If the Real-Time Decision relates to a digital wallet token provisioning attempt, this object contains your response to the attempt.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ card_authorization: { decision: 'approve' } }] })

export type ActionARealTimeDecisionParameters = z.infer<
  typeof ActionARealTimeDecisionParametersSchema
>

export const CardSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier for the account this card belongs to.' }),
    billing_address: z
      .object({
        city: z.string().nullable().meta({ description: 'The city of the billing address.' }),
        line1: z
          .string()
          .nullable()
          .meta({ description: 'The first line of the billing address.' }),
        line2: z
          .string()
          .nullable()
          .meta({ description: 'The second line of the billing address.' }),
        postal_code: z
          .string()
          .nullable()
          .meta({ description: 'The postal code of the billing address.' }),
        state: z.string().nullable().meta({ description: 'The US state of the billing address.' }),
      })
      .meta({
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
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
      }),
    description: z
      .string()
      .nullable()
      .meta({ description: "The card's description for display purposes." }),
    digital_wallet: z
      .object({
        card_profile_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
          }),
        email: z
          .string()
          .nullable()
          .meta({
            description:
              'An email address that can be used to verify the cardholder via one-time passcode over email.',
          }),
        phone: z
          .string()
          .nullable()
          .meta({
            description:
              'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
          }),
      })
      .nullable()
      .meta({
        description:
          'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
      }),
    expiration_month: z
      .int()
      .meta({ description: 'The month the card expires in M format (e.g., August is 8).' }),
    expiration_year: z
      .int()
      .meta({ description: 'The year the card expires in YYYY format (e.g., 2025).' }),
    id: z.string().meta({ description: 'The card identifier.' }),
    last4: z
      .string()
      .meta({ description: "The last 4 digits of the Card's Primary Account Number." }),
    status: z
      .enum(['active', 'disabled', 'canceled'])
      .meta({ description: 'This indicates if payments can be made with the card.' }),
    type: z
      .literal('card')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `card`.",
      }),
  })
  .meta({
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
  })

export type Card = z.infer<typeof CardSchema>

export const CardDetailsSchema = z
  .object({
    card_id: z
      .string()
      .meta({
        description: 'The identifier for the Card for which sensitive details have been returned.',
      }),
    expiration_month: z
      .int()
      .meta({ description: 'The month the card expires in M format (e.g., August is 8).' }),
    expiration_year: z
      .int()
      .meta({ description: 'The year the card expires in YYYY format (e.g., 2025).' }),
    primary_account_number: z.string().meta({ description: 'The card number.' }),
    type: z
      .literal('card_details')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `card_details`.",
      }),
    verification_code: z
      .string()
      .meta({
        description:
          "The three-digit verification code for the card. It's also known as the Card Verification Code (CVC), the Card Verification Value (CVV), or the Card Identification (CID).",
      }),
  })
  .meta({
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
  })

export type CardDetails = z.infer<typeof CardDetailsSchema>

export const CardDisputeSchema = z
  .object({
    acceptance: z
      .object({
        accepted_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
          }),
        card_dispute_id: z
          .string()
          .meta({ description: 'The identifier of the Card Dispute that was accepted.' }),
        transaction_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier of the Transaction that was created to return the disputed funds to your account.',
          }),
      })
      .nullable()
      .meta({
        description:
          "If the Card Dispute's status is `accepted`, this will contain details of the successful dispute.",
        examples: [
          {
            accepted_at: '2020-01-31T23:59:59Z',
            card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
            transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
          },
        ],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
      }),
    disputed_transaction_id: z
      .string()
      .meta({ description: 'The identifier of the Transaction that was disputed.' }),
    explanation: z.string().meta({ description: 'Why you disputed the Transaction in question.' }),
    id: z.string().meta({ description: 'The Card Dispute identifier.' }),
    rejection: z
      .object({
        card_dispute_id: z
          .string()
          .meta({ description: 'The identifier of the Card Dispute that was rejected.' }),
        explanation: z.string().meta({ description: 'Why the Card Dispute was rejected.' }),
        rejected_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was rejected.',
          }),
      })
      .nullable()
      .meta({
        description:
          "If the Card Dispute's status is `rejected`, this will contain details of the unsuccessful dispute.",
        examples: [
          {
            card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
            explanation: 'Acquirer provided evidence that the transaction was authorized.',
            rejected_at: '2020-01-31T23:59:59Z',
          },
        ],
      }),
    status: z
      .enum(['pending_reviewing', 'accepted', 'rejected'])
      .meta({ description: 'The results of the Dispute investigation.' }),
    type: z
      .literal('card_dispute')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `card_dispute`.",
      }),
  })
  .meta({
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
  })

export type CardDispute = z.infer<typeof CardDisputeSchema>

export const CardDisputeListSchema = z
  .object({
    data: z.array(CardDisputeSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type CardDisputeList = z.infer<typeof CardDisputeListSchema>

export const CardListSchema = z
  .object({
    data: z.array(CardSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type CardList = z.infer<typeof CardListSchema>

export const CardProfileSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
      }),
    description: z
      .string()
      .meta({ description: 'A description you can use to identify the Card Profile.' }),
    digital_wallets: z
      .object({
        app_icon_file_id: z
          .string()
          .meta({ description: "The identifier of the File containing the card's icon image." }),
        background_image_file_id: z
          .string()
          .meta({ description: "The identifier of the File containing the card's front image." }),
        card_description: z
          .string()
          .meta({ description: 'A user-facing description for the card itself.' }),
        contact_email: z
          .string()
          .nullable()
          .meta({
            description: 'An email address the user can contact to receive support for their card.',
          }),
        contact_phone: z
          .string()
          .nullable()
          .meta({
            description: 'A phone number the user can contact to receive support for their card.',
          }),
        contact_website: z
          .string()
          .nullable()
          .meta({
            description: 'A website the user can visit to view and receive support for their card.',
          }),
        issuer_name: z
          .string()
          .meta({ description: 'A user-facing description for whoever is issuing the card.' }),
        text_color: z
          .object({
            blue: z.int().meta({ description: 'The value of the blue channel in the RGB color.' }),
            green: z
              .int()
              .meta({ description: 'The value of the green channel in the RGB color.' }),
            red: z.int().meta({ description: 'The value of the red channel in the RGB color.' }),
          })
          .meta({ description: "The Card's text color, specified as an RGB triple." }),
      })
      .meta({
        description:
          'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
      }),
    id: z.string().meta({ description: 'The Card Profile identifier.' }),
    status: z
      .enum(['pending', 'rejected', 'active', 'archived'])
      .meta({ description: 'The status of the Card Profile.' }),
    type: z
      .literal('card_profile')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `card_profile`.",
      }),
  })
  .meta({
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
  })

export type CardProfile = z.infer<typeof CardProfileSchema>

export const CardProfileListSchema = z
  .object({
    data: z.array(CardProfileSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type CardProfileList = z.infer<typeof CardProfileListSchema>

export const CheckDepositSchema = z
  .object({
    account_id: z.string().meta({ description: 'The Account the check was deposited into.' }),
    amount: z
      .int()
      .meta({
        description:
          'The deposited amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
      }),
    back_image_file_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID for the File containing the image of the back of the check.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      }),
    currency: z
      .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
      .meta({
        description: 'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the deposit.',
      }),
    deposit_acceptance: z
      .object({
        account_number: z
          .string()
          .meta({ description: 'The account number printed on the check.' }),
        amount: z
          .int()
          .meta({
            description:
              "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
        auxiliary_on_us: z
          .string()
          .nullable()
          .meta({
            description:
              'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
          }),
        check_deposit_id: z
          .string()
          .meta({ description: 'The ID of the Check Deposit that was accepted.' }),
        currency: z
          .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
          .meta({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          }),
        routing_number: z
          .string()
          .meta({ description: 'The routing number printed on the check.' }),
        serial_number: z
          .string()
          .nullable()
          .meta({
            description:
              'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
          }),
      })
      .nullable()
      .meta({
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
      }),
    deposit_rejection: z
      .object({
        amount: z
          .int()
          .meta({
            description:
              "The rejected amount in the minor unit of check's currency. For dollars, for example, this is cents.",
          }),
        currency: z
          .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
          .meta({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
          }),
        reason: z
          .enum([
            'incomplete_image',
            'duplicate',
            'poor_image_quality',
            'incorrect_amount',
            'incorrect_recipient',
            'not_eligible_for_mobile_deposit',
            'unknown',
          ])
          .meta({ description: 'Why the check deposit was rejected.' }),
        rejected_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was rejected.',
          }),
      })
      .nullable()
      .meta({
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
      }),
    deposit_return: z
      .object({
        amount: z
          .int()
          .meta({
            description:
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          }),
        check_deposit_id: z
          .string()
          .meta({ description: 'The identifier of the Check Deposit that was returned.' }),
        currency: z
          .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
          .meta({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          }),
        return_reason: z
          .enum([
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
          ])
          .meta({ description: '' }),
        returned_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
          }),
        transaction_id: z
          .string()
          .meta({
            description:
              'The identifier of the transaction that reversed the original check deposit transaction.',
          }),
      })
      .nullable()
      .meta({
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
      }),
    front_image_file_id: z
      .string()
      .meta({ description: 'The ID for the File containing the image of the front of the check.' }),
    id: z.string().meta({ description: "The deposit's identifier." }),
    status: z
      .enum(['pending', 'submitted', 'rejected', 'returned'])
      .meta({ description: 'The status of the Check Deposit.' }),
    transaction_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID for the Transaction created by the deposit.' }),
    type: z
      .literal('check_deposit')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `check_deposit`.",
      }),
  })
  .meta({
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
  })

export type CheckDeposit = z.infer<typeof CheckDepositSchema>

export const CheckDepositListSchema = z
  .object({
    data: z.array(CheckDepositSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type CheckDepositList = z.infer<typeof CheckDepositListSchema>

export const CheckTransferSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier of the Account from which funds will be transferred.' }),
    address_city: z.string().meta({ description: "The city of the check's destination." }),
    address_line1: z
      .string()
      .meta({ description: "The street address of the check's destination." }),
    address_line2: z
      .string()
      .nullable()
      .meta({ description: "The second line of the address of the check's destination." }),
    address_state: z.string().meta({ description: "The state of the check's destination." }),
    address_zip: z.string().meta({ description: "The postal code of the check's destination." }),
    amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      }),
    currency: z
      .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
      .meta({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
      }),
    deposit: z
      .object({
        back_image_file_id: z
          .string()
          .nullable()
          .meta({
            description: 'The ID for the File containing the image of the rear of the check.',
          }),
        front_image_file_id: z
          .string()
          .nullable()
          .meta({
            description: 'The ID for the File containing the image of the front of the check.',
          }),
        type: z
          .literal('check_transfer_deposit')
          .meta({
            description:
              "A constant representing the object's type. For this resource it will always be `check_transfer_deposit`.",
          }),
      })
      .nullable()
      .meta({
        description: 'After a check transfer is deposited, this will contain supplemental details.',
        examples: [
          {
            back_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
            front_image_file_id: 'file_makxrc67oh9l6sg7w9yc',
            type: 'check_transfer_deposit',
          },
        ],
      }),
    id: z.string().meta({ description: "The Check transfer's identifier." }),
    mailed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was mailed.',
      }),
    message: z
      .string()
      .meta({ description: 'The descriptor that will be printed on the memo field on the check.' }),
    note: z
      .string()
      .nullable()
      .meta({
        description: 'The descriptor that will be printed on the letter included with the check.',
      }),
    recipient_name: z.string().meta({ description: 'The name that will be printed on the check.' }),
    return_address: z
      .object({
        city: z.string().nullable().meta({ description: 'The city of the address.' }),
        line1: z.string().nullable().meta({ description: 'The first line of the address.' }),
        line2: z.string().nullable().meta({ description: 'The second line of the address.' }),
        name: z.string().nullable().meta({ description: 'The name of the address.' }),
        state: z.string().nullable().meta({ description: 'The US state of the address.' }),
        zip: z.string().nullable().meta({ description: 'The postal code of the address.' }),
      })
      .nullable()
      .meta({ description: 'The return address to be printed on the check.' }),
    status: z
      .enum([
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
      ])
      .meta({ description: 'The lifecycle status of the transfer.' }),
    stop_payment_request: z
      .object({
        requested_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time the stop-payment was requested.' }),
        transaction_id: z
          .string()
          .meta({ description: 'The transaction ID of the corresponding credit transaction.' }),
        transfer_id: z
          .string()
          .meta({ description: 'The ID of the check transfer that was stopped.' }),
        type: z
          .literal('check_transfer_stop_payment_request')
          .meta({
            description:
              "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
          }),
      })
      .nullable()
      .meta({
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
      }),
    submission: z
      .object({
        check_number: z.string().meta({ description: 'The identitying number of the check.' }),
      })
      .nullable()
      .meta({
        description: 'After the transfer is submitted, this will contain supplemental details.',
        examples: [{ check_number: '130670' }],
      }),
    submitted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was submitted.',
      }),
    template_id: z
      .string()
      .nullable()
      .meta({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
    transaction_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID for the transaction caused by the transfer.' }),
    type: z
      .literal('check_transfer')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `check_transfer`.",
      }),
  })
  .meta({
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
  })

export type CheckTransfer = z.infer<typeof CheckTransferSchema>

export const CheckTransferListSchema = z
  .object({
    data: z.array(CheckTransferSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type CheckTransferList = z.infer<typeof CheckTransferListSchema>

export const CreateACardDisputeParametersSchema = z
  .object({
    disputed_transaction_id: z
      .string()
      .meta({
        description:
          'The Transaction you wish to dispute. This Transaction must have a `source_type` of `card_settlement`.',
      }),
    explanation: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'Why you are disputing this Transaction.' }),
  })
  .meta({
    examples: [
      {
        disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
        explanation: 'Unauthorized recurring transaction.',
      },
    ],
  })

export type CreateACardDisputeParameters = z.infer<typeof CreateACardDisputeParametersSchema>

export const CreateACardParametersSchema = z
  .object({
    account_id: z.string().meta({ description: 'The Account the card should belong to.' }),
    billing_address: z
      .object({
        city: z.string().min(1).max(200).meta({ description: 'The city of the billing address.' }),
        line1: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The first line of the billing address.' }),
        line2: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The second line of the billing address.' })
          .exactOptional(),
        postal_code: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The postal code of the billing address.' }),
        state: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The US state of the billing address.' }),
      })
      .meta({ description: "The card's billing address." })
      .exactOptional(),
    description: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The description you choose to give the card.' })
      .exactOptional(),
    digital_wallet: z
      .object({
        card_profile_id: z
          .string()
          .meta({
            description:
              'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
          })
          .exactOptional(),
        email: z
          .string()
          .min(1)
          .max(200)
          .meta({
            description:
              'An email address that can be used to verify the cardholder via one-time passcode over email.',
          })
          .exactOptional(),
        phone: z
          .string()
          .min(1)
          .max(200)
          .meta({
            description:
              'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [{ account_id: 'account_in71c4amph0vgo2qllky', description: 'Card for Ian Crease' }],
  })

export type CreateACardParameters = z.infer<typeof CreateACardParametersSchema>

export const CreateACardProfileParametersSchema = z
  .object({
    description: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'A description you can use to identify the Card Profile.' }),
    digital_wallets: z
      .object({
        app_icon_file_id: z
          .string()
          .meta({ description: "The identifier of the File containing the card's icon image." }),
        background_image_file_id: z
          .string()
          .meta({ description: "The identifier of the File containing the card's front image." }),
        card_description: z
          .string()
          .min(1)
          .max(32)
          .meta({ description: 'A user-facing description for the card itself.' }),
        contact_email: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description: 'An email address the user can contact to receive support for their card.',
          })
          .exactOptional(),
        contact_phone: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description: 'A phone number the user can contact to receive support for their card.',
          })
          .exactOptional(),
        contact_website: z
          .string()
          .meta({
            description: 'A website the user can visit to view and receive support for their card.',
          })
          .exactOptional(),
        issuer_name: z
          .string()
          .min(1)
          .max(32)
          .meta({ description: 'A user-facing description for whoever is issuing the card.' }),
        text_color: z
          .object({
            blue: z
              .int()
              .min(0)
              .max(255)
              .meta({ description: 'The value of the blue channel in the RGB color.' }),
            green: z
              .int()
              .min(0)
              .max(255)
              .meta({ description: 'The value of the green channel in the RGB color.' }),
            red: z
              .int()
              .min(0)
              .max(255)
              .meta({ description: 'The value of the red channel in the RGB color.' }),
          })
          .meta({
            description: "The Card's text color, specified as an RGB triple. The default is white.",
          })
          .exactOptional(),
      })
      .meta({
        description:
          'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
      }),
  })
  .meta({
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
  })

export type CreateACardProfileParameters = z.infer<typeof CreateACardProfileParametersSchema>

export const CreateACheckDepositParametersSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier for the Account to deposit the check in.' }),
    amount: z
      .int()
      .min(0)
      .meta({
        description:
          'The deposit amount in the minor unit of the account currency. For dollars, for example, this is cents.',
      }),
    back_image_file_id: z
      .string()
      .meta({ description: "The File containing the check's back image." }),
    currency: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The currency to use for the deposit.' }),
    front_image_file_id: z
      .string()
      .meta({ description: "The File containing the check's front image." }),
  })
  .meta({
    examples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 1000,
        back_image_file_id: 'file_26khfk98mzfz90a11oqx',
        currency: 'USD',
        front_image_file_id: 'file_hkv175ovmc2tb2v2zbrm',
      },
    ],
  })

export type CreateACheckDepositParameters = z.infer<typeof CreateACheckDepositParametersSchema>

export const CreateACheckTransferParametersSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier for the account that will send the transfer.' }),
    address_city: z
      .string()
      .min(1)
      .max(250)
      .meta({ description: "The city of the check's destination." }),
    address_line1: z
      .string()
      .min(1)
      .max(250)
      .meta({ description: "The street address of the check's destination." }),
    address_line2: z
      .string()
      .min(1)
      .max(250)
      .meta({ description: "The second line of the address of the check's destination." })
      .exactOptional(),
    address_state: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The state of the check's destination." }),
    address_zip: z
      .string()
      .min(1)
      .max(250)
      .meta({ description: "The postal code of the check's destination." }),
    amount: z.int().min(1).meta({ description: 'The transfer amount in cents.' }),
    message: z
      .string()
      .min(1)
      .max(73)
      .meta({ description: 'The descriptor that will be printed on the memo field on the check.' }),
    note: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description: 'The descriptor that will be printed on the letter included with the check.',
      })
      .exactOptional(),
    recipient_name: z
      .string()
      .min(1)
      .max(250)
      .meta({ description: 'The name that will be printed on the check.' }),
    require_approval: z
      .boolean()
      .meta({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      })
      .exactOptional(),
    return_address: z
      .object({
        city: z.string().min(1).max(200).meta({ description: 'The city of the return address.' }),
        line1: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The first line of the return address.' }),
        line2: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The second line of the return address.' })
          .exactOptional(),
        name: z.string().min(1).max(200).meta({ description: 'The name of the return address.' }),
        state: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The US state of the return address.' }),
        zip: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The postal code of the return address.' }),
      })
      .meta({
        description:
          'The return address to be printed on the check. If omitted this will default to the address of the Entity of the Account used to make the Check Transfer.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateACheckTransferParameters = z.infer<typeof CreateACheckTransferParametersSchema>

export const CreateAFileParametersSchema = z
  .object({
    description: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The description you choose to give the File.' })
      .exactOptional(),
    file: z
      .file()
      .meta({
        description:
          'The file contents. This should follow the specifications of [RFC 7578](https://datatracker.ietf.org/doc/html/rfc7578) which defines file transfers for the multipart/form-data protocol.',
      }),
    purpose: z
      .enum([
        'check_image_front',
        'check_image_back',
        'form_ss_4',
        'identity_document',
        'other',
        'trust_formation_document',
        'digital_wallet_artwork',
        'digital_wallet_app_icon',
        'entity_supplemental_document',
      ])
      .meta({ description: "What the File will be used for in Increase's systems." }),
  })
  .meta({ examples: [{ file: '"@tax_form.pdf"', purpose: 'check_image_front' }] })

export type CreateAFileParameters = z.infer<typeof CreateAFileParametersSchema>

export const CreateALimitParametersSchema = z
  .object({
    interval: z
      .enum(['transaction', 'day', 'week', 'month', 'year', 'all_time'])
      .meta({
        description: 'The interval for the metric. Required if `metric` is `count` or `volume`.',
      })
      .exactOptional(),
    metric: z.enum(['count', 'volume']).meta({ description: 'The metric for the limit.' }),
    model_id: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The identifier of the Account or Account Number you wish to associate the limit with.',
      }),
    value: z.int().min(0).meta({ description: 'The value to test the limit against.' }),
  })
  .meta({
    examples: [
      {
        interval: 'month',
        metric: 'volume',
        model_id: 'account_in71c4amph0vgo2qllky',
        value: 1234,
      },
    ],
  })

export type CreateALimitParameters = z.infer<typeof CreateALimitParametersSchema>

export const CreateASupplementalDocumentForAnEntityParametersSchema = z
  .object({
    file_id: z
      .string()
      .meta({ description: 'The identifier of the File containing the document.' }),
  })
  .meta({ examples: [{ file_id: 'file_makxrc67oh9l6sg7w9yc' }] })

export type CreateASupplementalDocumentForAnEntityParameters = z.infer<
  typeof CreateASupplementalDocumentForAnEntityParametersSchema
>

export const CreateAWireDrawdownRequestParametersSchema = z
  .object({
    account_number_id: z
      .string()
      .meta({ description: 'The Account Number to which the recipient should send funds.' }),
    amount: z
      .int()
      .min(1)
      .meta({ description: 'The amount requested from the recipient, in cents.' }),
    message_to_recipient: z
      .string()
      .min(1)
      .max(140)
      .meta({ description: 'A message the recipient will see as part of the request.' }),
    recipient_account_number: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The drawdown request's recipient's account number." }),
    recipient_address_line1: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "Line 1 of the drawdown request's recipient's address." })
      .exactOptional(),
    recipient_address_line2: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "Line 2 of the drawdown request's recipient's address." })
      .exactOptional(),
    recipient_address_line3: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "Line 3 of the drawdown request's recipient's address." })
      .exactOptional(),
    recipient_name: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "The drawdown request's recipient's name." }),
    recipient_routing_number: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The drawdown request's recipient's routing number." }),
  })
  .meta({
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
  })

export type CreateAWireDrawdownRequestParameters = z.infer<
  typeof CreateAWireDrawdownRequestParametersSchema
>

export const CreateAWireTransferParametersSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier for the account that will send the transfer.' }),
    account_number: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The account number for the destination account.' })
      .exactOptional(),
    amount: z.int().min(1).meta({ description: 'The transfer amount in cents.' }),
    beneficiary_address_line1: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The beneficiary's address line 1." })
      .exactOptional(),
    beneficiary_address_line2: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The beneficiary's address line 2." })
      .exactOptional(),
    beneficiary_address_line3: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The beneficiary's address line 3." })
      .exactOptional(),
    beneficiary_name: z.string().min(1).max(200).meta({ description: "The beneficiary's name." }),
    external_account_id: z
      .string()
      .meta({
        description:
          'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number` and `routing_number` must be absent.',
      })
      .exactOptional(),
    message_to_recipient: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The message that will show on the recipient's bank statement." }),
    require_approval: z
      .boolean()
      .meta({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      })
      .exactOptional(),
    routing_number: z
      .string()
      .length(9)
      .meta({
        description:
          "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateAWireTransferParameters = z.infer<typeof CreateAWireTransferParametersSchema>

export const CreateAnAccountNumberParametersSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The Account the Account Number should belong to.' }),
    name: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The name you choose for the Account Number.' }),
  })
  .meta({ examples: [{ account_id: 'account_in71c4amph0vgo2qllky', name: 'Rent payments' }] })

export type CreateAnAccountNumberParameters = z.infer<typeof CreateAnAccountNumberParametersSchema>

export const CreateAnAccountParametersSchema = z
  .object({
    entity_id: z
      .string()
      .meta({ description: 'The identifier for the Entity that will own the Account.' })
      .exactOptional(),
    informational_entity_id: z
      .string()
      .meta({
        description:
          'The identifier of an Entity that, while not owning the Account, is associated with its activity. Its relationship to your group must be `informational`.',
      })
      .exactOptional(),
    name: z.string().min(1).max(200).meta({ description: 'The name you choose for the Account.' }),
  })
  .meta({ examples: [{ name: 'New Account!' }] })

export type CreateAnAccountParameters = z.infer<typeof CreateAnAccountParametersSchema>

export const CreateAnAccountTransferParametersSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier for the account that will send the transfer.' }),
    amount: z
      .int()
      .min(1)
      .meta({
        description:
          'The transfer amount in the minor unit of the account currency. For dollars, for example, this is cents.',
      }),
    description: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The description you choose to give the transfer.' }),
    destination_account_id: z
      .string()
      .meta({ description: 'The identifier for the account that will receive the transfer.' }),
    require_approval: z
      .boolean()
      .meta({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        amount: 100,
        description: 'Creating liquidity',
        destination_account_id: 'account_uf16sut2ct5bevmq3eh',
      },
    ],
  })

export type CreateAnAccountTransferParameters = z.infer<
  typeof CreateAnAccountTransferParametersSchema
>

export const CreateAnAchPrenotificationParametersSchema = z
  .object({
    account_number: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The account number for the destination account.' }),
    addendum: z
      .string()
      .min(1)
      .max(80)
      .meta({ description: 'Additional information that will be sent to the recipient.' })
      .exactOptional(),
    company_descriptive_date: z
      .string()
      .min(1)
      .max(6)
      .meta({ description: 'The description of the date of the transfer.' })
      .exactOptional(),
    company_discretionary_data: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'The data you choose to associate with the transfer.' })
      .exactOptional(),
    company_entry_description: z
      .string()
      .min(1)
      .max(10)
      .meta({
        description: 'The description of the transfer you wish to be shown to the recipient.',
      })
      .exactOptional(),
    company_name: z
      .string()
      .min(1)
      .max(16)
      .meta({ description: 'The name by which the recipient knows you.' })
      .exactOptional(),
    credit_debit_indicator: z
      .enum(['credit', 'debit'])
      .meta({ description: 'Whether the Prenotification is for a future debit or credit.' })
      .exactOptional(),
    effective_date: z.iso
      .date()
      .meta({
        description:
          'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      })
      .exactOptional(),
    individual_id: z
      .string()
      .min(1)
      .max(22)
      .meta({ description: 'Your identifer for the transfer recipient.' })
      .exactOptional(),
    individual_name: z
      .string()
      .min(1)
      .max(22)
      .meta({
        description:
          "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
      })
      .exactOptional(),
    routing_number: z
      .string()
      .length(9)
      .meta({
        description:
          "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
      }),
    standard_entry_class_code: z
      .enum(['corporate_credit_or_debit', 'prearranged_payments_and_deposit', 'internet_initiated'])
      .meta({
        description: 'The Standard Entry Class (SEC) code to use for the ACH Prenotification.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ account_number: '987654321', routing_number: '101050001' }] })

export type CreateAnAchPrenotificationParameters = z.infer<
  typeof CreateAnAchPrenotificationParametersSchema
>

export const CreateAnAchReturnParametersSchema = z
  .object({
    reason: z
      .enum([
        'authorization_revoked_by_customer',
        'payment_stopped',
        'customer_advised_unauthorized_improper_ineligible_or_incomplete',
        'representative_payee_deceased_or_unable_to_continue_in_that_capacity',
        'beneficiary_or_account_holder_deceased',
        'credit_entry_refused_by_receiver',
        'duplicate_entry',
        'corporate_customer_advised_not_authorized',
      ])
      .meta({
        description:
          'The reason why this transfer will be returned. The most usual return codes are `payment_stopped` for debits and `credit_entry_refused_by_receiver` for credits.',
      }),
    transaction_id: z
      .string()
      .meta({
        description:
          'The transaction identifier of the Inbound ACH Transfer to return to the originating financial institution.',
      }),
  })
  .meta({
    examples: [{ reason: 'payment_stopped', transaction_id: 'transaction_uyrp7fld2ium70oa7oi' }],
  })

export type CreateAnAchReturnParameters = z.infer<typeof CreateAnAchReturnParametersSchema>

export const CreateAnAchTransferParametersSchema = z
  .object({
    account_id: z
      .string()
      .meta({
        description: 'The Increase identifier for the account that will send the transfer.',
      }),
    account_number: z
      .string()
      .min(1)
      .max(17)
      .meta({ description: 'The account number for the destination account.' })
      .exactOptional(),
    addendum: z
      .string()
      .min(1)
      .max(80)
      .meta({
        description:
          'Additional information that will be sent to the recipient. This is included in the transfer data sent to the receiving bank.',
      })
      .exactOptional(),
    amount: z
      .int()
      .meta({
        description:
          'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
      }),
    company_descriptive_date: z
      .string()
      .min(1)
      .max(6)
      .meta({
        description:
          'The description of the date of the transfer, usually in the format `YYYYMMDD`. This is included in the transfer data sent to the receiving bank.',
      })
      .exactOptional(),
    company_discretionary_data: z
      .string()
      .min(1)
      .max(20)
      .meta({
        description:
          'The data you choose to associate with the transfer. This is included in the transfer data sent to the receiving bank.',
      })
      .exactOptional(),
    company_entry_description: z
      .string()
      .min(1)
      .max(10)
      .meta({
        description:
          'A description of the transfer. This is included in the transfer data sent to the receiving bank.',
      })
      .exactOptional(),
    company_name: z
      .string()
      .min(1)
      .max(16)
      .meta({
        description:
          'The name by which the recipient knows you. This is included in the transfer data sent to the receiving bank.',
      })
      .exactOptional(),
    effective_date: z.iso
      .date()
      .meta({
        description:
          'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      })
      .exactOptional(),
    external_account_id: z
      .string()
      .meta({
        description:
          'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number`, `routing_number`, and `funding` must be absent.',
      })
      .exactOptional(),
    funding: z
      .enum(['checking', 'savings'])
      .meta({ description: 'The type of the account to which the transfer will be sent.' })
      .exactOptional(),
    individual_id: z
      .string()
      .min(1)
      .max(15)
      .meta({ description: 'Your identifer for the transfer recipient.' })
      .exactOptional(),
    individual_name: z
      .string()
      .min(1)
      .max(22)
      .meta({
        description:
          "The name of the transfer recipient. This value is informational and not verified by the recipient's bank.",
      })
      .exactOptional(),
    require_approval: z
      .boolean()
      .meta({
        description: 'Whether the transfer requires explicit approval via the dashboard or API.',
      })
      .exactOptional(),
    routing_number: z
      .string()
      .length(9)
      .meta({
        description:
          "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
      })
      .exactOptional(),
    standard_entry_class_code: z
      .enum(['corporate_credit_or_debit', 'prearranged_payments_and_deposit', 'internet_initiated'])
      .meta({ description: 'The Standard Entry Class (SEC) code to use for the transfer.' })
      .exactOptional(),
    statement_descriptor: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'A description you choose to give the transfer. This will be saved with the transfer details, displayed in the dashboard, and returned by the API. If `individual_name` and `company_name` are not explicitly set by this API, the `statement_descriptor` will be sent in those fields to the receiving bank to help the customer recognize the transfer. You are highly encouraged to pass `individual_name` and `company_name` instead of relying on this fallback.',
      }),
  })
  .meta({
    examples: [
      {
        account_id: 'account_in71c4amph0vgo2qllky',
        account_number: '987654321',
        amount: 100,
        routing_number: '101050001',
        statement_descriptor: 'New ACH transfer',
      },
    ],
  })

export type CreateAnAchTransferParameters = z.infer<typeof CreateAnAchTransferParametersSchema>

export const CreateAnEntityParametersSchema = z
  .object({
    corporation: z
      .object({
        address: z
          .object({
            city: z.string().min(1).max(200).meta({ description: 'The city of the address.' }),
            line1: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'The first line of the address. This is usually the street number and street.',
              }),
            line2: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'The second line of the address. This might be the floor or room number.',
              })
              .exactOptional(),
            state: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
            zip: z.string().min(1).max(200).meta({ description: 'The ZIP code of the address.' }),
          })
          .meta({ description: "The corporation's address." }),
        beneficial_owners: z
          .array(
            z.object({
              company_title: z
                .string()
                .min(1)
                .max(200)
                .meta({ description: "This person's role or title within the entity." })
                .exactOptional(),
              individual: z
                .object({
                  address: z
                    .object({
                      city: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({ description: 'The city of the address.' }),
                      line1: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({
                          description:
                            'The first line of the address. This is usually the street number and street.',
                        }),
                      line2: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({
                          description:
                            'The second line of the address. This might be the floor or room number.',
                        })
                        .exactOptional(),
                      state: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({
                          description:
                            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                        }),
                      zip: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({ description: 'The ZIP code of the address.' }),
                    })
                    .meta({ description: "The individual's address." }),
                  confirmed_no_us_tax_id: z
                    .boolean()
                    .meta({
                      description:
                        "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                    })
                    .exactOptional(),
                  date_of_birth: z.iso
                    .date()
                    .meta({ description: "The person's date of birth in YYYY-MM-DD format." }),
                  identification: z
                    .object({
                      drivers_license: z
                        .object({
                          expiration_date: z.iso
                            .date()
                            .meta({
                              description:
                                "The driver's license's expiration date in YYYY-MM-DD format.",
                            }),
                          file_id: z
                            .string()
                            .meta({
                              description:
                                "The identifier of the File containing the driver's license.",
                            }),
                          state: z
                            .string()
                            .min(1)
                            .max(200)
                            .meta({
                              description: "The state that issued the provided driver's license.",
                            }),
                        })
                        .meta({
                          description:
                            "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                        })
                        .exactOptional(),
                      method: z
                        .enum([
                          'social_security_number',
                          'individual_taxpayer_identification_number',
                          'passport',
                          'drivers_license',
                          'other',
                        ])
                        .meta({
                          description:
                            "A method that can be used to verify the individual's identity.",
                        }),
                      number: z
                        .string()
                        .min(4)
                        .max(200)
                        .meta({
                          description:
                            "An identification number that can be used to verify the individual's identity, such as a social security number.",
                        }),
                      other: z
                        .object({
                          country: z
                            .string()
                            .min(1)
                            .max(200)
                            .meta({
                              description:
                                'The two-character ISO 3166-1 code representing the country that issued the document.',
                            }),
                          description: z
                            .string()
                            .min(1)
                            .max(200)
                            .meta({ description: 'A description of the document submitted.' }),
                          expiration_date: z.iso
                            .date()
                            .meta({
                              description: "The document's expiration date in YYYY-MM-DD format.",
                            })
                            .exactOptional(),
                          file_id: z
                            .string()
                            .meta({
                              description: 'The identifier of the File containing the document.',
                            }),
                        })
                        .meta({
                          description:
                            'Information about the identification document provided. Required if `method` is equal to `other`.',
                        })
                        .exactOptional(),
                      passport: z
                        .object({
                          country: z
                            .string()
                            .min(1)
                            .max(200)
                            .meta({ description: 'The country that issued the passport.' }),
                          expiration_date: z.iso
                            .date()
                            .meta({
                              description: "The passport's expiration date in YYYY-MM-DD format.",
                            }),
                          file_id: z
                            .string()
                            .meta({
                              description: 'The identifier of the File containing the passport.',
                            }),
                        })
                        .meta({
                          description:
                            'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: "A means of verifying the person's identity." }),
                  name: z
                    .string()
                    .min(1)
                    .max(200)
                    .meta({ description: "The person's legal name." }),
                })
                .meta({ description: 'Personal details for the beneficial owner.' }),
              prong: z
                .enum(['ownership', 'control'])
                .meta({
                  description: 'Why this person is considered a beneficial owner of the entity.',
                }),
            }),
          )
          .meta({
            description:
              'The identifying details of anyone controlling or owning 25% or more of the corporation.',
          }),
        incorporation_state: z
          .string()
          .min(1)
          .max(200)
          .meta({
            description:
              "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The legal name of the corporation.' }),
        tax_identifier: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The Employer Identification Number (EIN) for the corporation.' }),
        website: z
          .string()
          .meta({ description: 'The website of the corporation.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Details of the corporation entity to create. Required if `structure` is equal to `corporation`.',
      })
      .exactOptional(),
    description: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The description you choose to give the entity.' })
      .exactOptional(),
    joint: z
      .object({
        individuals: z
          .array(
            z.object({
              address: z
                .object({
                  city: z
                    .string()
                    .min(1)
                    .max(200)
                    .meta({ description: 'The city of the address.' }),
                  line1: z
                    .string()
                    .min(1)
                    .max(200)
                    .meta({
                      description:
                        'The first line of the address. This is usually the street number and street.',
                    }),
                  line2: z
                    .string()
                    .min(1)
                    .max(200)
                    .meta({
                      description:
                        'The second line of the address. This might be the floor or room number.',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .min(1)
                    .max(200)
                    .meta({
                      description:
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                    }),
                  zip: z
                    .string()
                    .min(1)
                    .max(200)
                    .meta({ description: 'The ZIP code of the address.' }),
                })
                .meta({ description: "The individual's address." }),
              confirmed_no_us_tax_id: z
                .boolean()
                .meta({
                  description:
                    "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                })
                .exactOptional(),
              date_of_birth: z.iso
                .date()
                .meta({ description: "The person's date of birth in YYYY-MM-DD format." }),
              identification: z
                .object({
                  drivers_license: z
                    .object({
                      expiration_date: z.iso
                        .date()
                        .meta({
                          description:
                            "The driver's license's expiration date in YYYY-MM-DD format.",
                        }),
                      file_id: z
                        .string()
                        .meta({
                          description:
                            "The identifier of the File containing the driver's license.",
                        }),
                      state: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({
                          description: "The state that issued the provided driver's license.",
                        }),
                    })
                    .meta({
                      description:
                        "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                    })
                    .exactOptional(),
                  method: z
                    .enum([
                      'social_security_number',
                      'individual_taxpayer_identification_number',
                      'passport',
                      'drivers_license',
                      'other',
                    ])
                    .meta({
                      description: "A method that can be used to verify the individual's identity.",
                    }),
                  number: z
                    .string()
                    .min(4)
                    .max(200)
                    .meta({
                      description:
                        "An identification number that can be used to verify the individual's identity, such as a social security number.",
                    }),
                  other: z
                    .object({
                      country: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({
                          description:
                            'The two-character ISO 3166-1 code representing the country that issued the document.',
                        }),
                      description: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({ description: 'A description of the document submitted.' }),
                      expiration_date: z.iso
                        .date()
                        .meta({
                          description: "The document's expiration date in YYYY-MM-DD format.",
                        })
                        .exactOptional(),
                      file_id: z
                        .string()
                        .meta({
                          description: 'The identifier of the File containing the document.',
                        }),
                    })
                    .meta({
                      description:
                        'Information about the identification document provided. Required if `method` is equal to `other`.',
                    })
                    .exactOptional(),
                  passport: z
                    .object({
                      country: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({ description: 'The country that issued the passport.' }),
                      expiration_date: z.iso
                        .date()
                        .meta({
                          description: "The passport's expiration date in YYYY-MM-DD format.",
                        }),
                      file_id: z
                        .string()
                        .meta({
                          description: 'The identifier of the File containing the passport.',
                        }),
                    })
                    .meta({
                      description:
                        'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                    })
                    .exactOptional(),
                })
                .meta({ description: "A means of verifying the person's identity." }),
              name: z.string().min(1).max(200).meta({ description: "The person's legal name." }),
            }),
          )
          .meta({ description: 'The two individuals that share control of the entity.' }),
        name: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The name of the joint entity.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Details of the joint entity to create. Required if `structure` is equal to `joint`.',
      })
      .exactOptional(),
    natural_person: z
      .object({
        address: z
          .object({
            city: z.string().min(1).max(200).meta({ description: 'The city of the address.' }),
            line1: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'The first line of the address. This is usually the street number and street.',
              }),
            line2: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'The second line of the address. This might be the floor or room number.',
              })
              .exactOptional(),
            state: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
            zip: z.string().min(1).max(200).meta({ description: 'The ZIP code of the address.' }),
          })
          .meta({ description: "The individual's address." }),
        confirmed_no_us_tax_id: z
          .boolean()
          .meta({
            description:
              "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
          })
          .exactOptional(),
        date_of_birth: z.iso
          .date()
          .meta({ description: "The person's date of birth in YYYY-MM-DD format." }),
        identification: z
          .object({
            drivers_license: z
              .object({
                expiration_date: z.iso
                  .date()
                  .meta({
                    description: "The driver's license's expiration date in YYYY-MM-DD format.",
                  }),
                file_id: z
                  .string()
                  .meta({
                    description: "The identifier of the File containing the driver's license.",
                  }),
                state: z
                  .string()
                  .min(1)
                  .max(200)
                  .meta({ description: "The state that issued the provided driver's license." }),
              })
              .meta({
                description:
                  "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
              })
              .exactOptional(),
            method: z
              .enum([
                'social_security_number',
                'individual_taxpayer_identification_number',
                'passport',
                'drivers_license',
                'other',
              ])
              .meta({
                description: "A method that can be used to verify the individual's identity.",
              }),
            number: z
              .string()
              .min(4)
              .max(200)
              .meta({
                description:
                  "An identification number that can be used to verify the individual's identity, such as a social security number.",
              }),
            other: z
              .object({
                country: z
                  .string()
                  .min(1)
                  .max(200)
                  .meta({
                    description:
                      'The two-character ISO 3166-1 code representing the country that issued the document.',
                  }),
                description: z
                  .string()
                  .min(1)
                  .max(200)
                  .meta({ description: 'A description of the document submitted.' }),
                expiration_date: z.iso
                  .date()
                  .meta({ description: "The document's expiration date in YYYY-MM-DD format." })
                  .exactOptional(),
                file_id: z
                  .string()
                  .meta({ description: 'The identifier of the File containing the document.' }),
              })
              .meta({
                description:
                  'Information about the identification document provided. Required if `method` is equal to `other`.',
              })
              .exactOptional(),
            passport: z
              .object({
                country: z
                  .string()
                  .min(1)
                  .max(200)
                  .meta({ description: 'The country that issued the passport.' }),
                expiration_date: z.iso
                  .date()
                  .meta({ description: "The passport's expiration date in YYYY-MM-DD format." }),
                file_id: z
                  .string()
                  .meta({ description: 'The identifier of the File containing the passport.' }),
              })
              .meta({
                description:
                  'Information about the passport used for identification. Required if `method` is equal to `passport`.',
              })
              .exactOptional(),
          })
          .meta({ description: "A means of verifying the person's identity." }),
        name: z.string().min(1).max(200).meta({ description: "The person's legal name." }),
      })
      .meta({
        description:
          'Details of the natural person entity to create. Required if `structure` is equal to `natural_person`. Natural people entities should be submitted with `social_security_number` or `individual_taxpayer_identification_number` identification methods.',
      })
      .exactOptional(),
    relationship: z
      .enum(['affiliated', 'informational', 'unaffiliated'])
      .meta({ description: 'The relationship between your group and the entity.' }),
    structure: z
      .enum(['corporation', 'natural_person', 'joint', 'trust'])
      .meta({ description: 'The type of Entity to create.' }),
    supplemental_documents: z
      .array(
        z.object({
          file_id: z
            .string()
            .meta({ description: 'The identifier of the File containing the document.' }),
        }),
      )
      .meta({ description: 'Additional documentation associated with the entity.' })
      .exactOptional(),
    trust: z
      .object({
        address: z
          .object({
            city: z.string().min(1).max(200).meta({ description: 'The city of the address.' }),
            line1: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'The first line of the address. This is usually the street number and street.',
              }),
            line2: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'The second line of the address. This might be the floor or room number.',
              })
              .exactOptional(),
            state: z
              .string()
              .min(1)
              .max(200)
              .meta({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
            zip: z.string().min(1).max(200).meta({ description: 'The ZIP code of the address.' }),
          })
          .meta({ description: "The trust's address." }),
        category: z
          .enum(['revocable', 'irrevocable'])
          .meta({
            description:
              'Whether the trust is `revocable` or `irrevocable`. Irrevocable trusts require their own Employer Identification Number. Revocable trusts require information about the individual `grantor` who created the trust.',
          }),
        formation_document_file_id: z
          .string()
          .meta({
            description:
              'The identifier of the File containing the formation document of the trust.',
          })
          .exactOptional(),
        formation_state: z
          .string()
          .min(1)
          .max(200)
          .meta({
            description:
              'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
          })
          .exactOptional(),
        grantor: z
          .object({
            address: z
              .object({
                city: z.string().min(1).max(200).meta({ description: 'The city of the address.' }),
                line1: z
                  .string()
                  .min(1)
                  .max(200)
                  .meta({
                    description:
                      'The first line of the address. This is usually the street number and street.',
                  }),
                line2: z
                  .string()
                  .min(1)
                  .max(200)
                  .meta({
                    description:
                      'The second line of the address. This might be the floor or room number.',
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .min(1)
                  .max(200)
                  .meta({
                    description:
                      'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                  }),
                zip: z
                  .string()
                  .min(1)
                  .max(200)
                  .meta({ description: 'The ZIP code of the address.' }),
              })
              .meta({ description: "The individual's address." }),
            confirmed_no_us_tax_id: z
              .boolean()
              .meta({
                description:
                  "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
              })
              .exactOptional(),
            date_of_birth: z.iso
              .date()
              .meta({ description: "The person's date of birth in YYYY-MM-DD format." }),
            identification: z
              .object({
                drivers_license: z
                  .object({
                    expiration_date: z.iso
                      .date()
                      .meta({
                        description: "The driver's license's expiration date in YYYY-MM-DD format.",
                      }),
                    file_id: z
                      .string()
                      .meta({
                        description: "The identifier of the File containing the driver's license.",
                      }),
                    state: z
                      .string()
                      .min(1)
                      .max(200)
                      .meta({
                        description: "The state that issued the provided driver's license.",
                      }),
                  })
                  .meta({
                    description:
                      "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                  })
                  .exactOptional(),
                method: z
                  .enum([
                    'social_security_number',
                    'individual_taxpayer_identification_number',
                    'passport',
                    'drivers_license',
                    'other',
                  ])
                  .meta({
                    description: "A method that can be used to verify the individual's identity.",
                  }),
                number: z
                  .string()
                  .min(4)
                  .max(200)
                  .meta({
                    description:
                      "An identification number that can be used to verify the individual's identity, such as a social security number.",
                  }),
                other: z
                  .object({
                    country: z
                      .string()
                      .min(1)
                      .max(200)
                      .meta({
                        description:
                          'The two-character ISO 3166-1 code representing the country that issued the document.',
                      }),
                    description: z
                      .string()
                      .min(1)
                      .max(200)
                      .meta({ description: 'A description of the document submitted.' }),
                    expiration_date: z.iso
                      .date()
                      .meta({ description: "The document's expiration date in YYYY-MM-DD format." })
                      .exactOptional(),
                    file_id: z
                      .string()
                      .meta({ description: 'The identifier of the File containing the document.' }),
                  })
                  .meta({
                    description:
                      'Information about the identification document provided. Required if `method` is equal to `other`.',
                  })
                  .exactOptional(),
                passport: z
                  .object({
                    country: z
                      .string()
                      .min(1)
                      .max(200)
                      .meta({ description: 'The country that issued the passport.' }),
                    expiration_date: z.iso
                      .date()
                      .meta({
                        description: "The passport's expiration date in YYYY-MM-DD format.",
                      }),
                    file_id: z
                      .string()
                      .meta({ description: 'The identifier of the File containing the passport.' }),
                  })
                  .meta({
                    description:
                      'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                  })
                  .exactOptional(),
              })
              .meta({ description: "A means of verifying the person's identity." }),
            name: z.string().min(1).max(200).meta({ description: "The person's legal name." }),
          })
          .meta({
            description:
              'The grantor of the trust. Required if `category` is equal to `revocable`.',
          })
          .exactOptional(),
        name: z.string().min(1).max(200).meta({ description: 'The legal name of the trust.' }),
        tax_identifier: z
          .string()
          .min(1)
          .max(200)
          .meta({
            description:
              'The Employer Identification Number (EIN) for the trust. Required if `category` is equal to `irrevocable`.',
          })
          .exactOptional(),
        trustees: z
          .array(
            z.object({
              individual: z
                .object({
                  address: z
                    .object({
                      city: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({ description: 'The city of the address.' }),
                      line1: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({
                          description:
                            'The first line of the address. This is usually the street number and street.',
                        }),
                      line2: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({
                          description:
                            'The second line of the address. This might be the floor or room number.',
                        })
                        .exactOptional(),
                      state: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({
                          description:
                            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                        }),
                      zip: z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({ description: 'The ZIP code of the address.' }),
                    })
                    .meta({ description: "The individual's address." }),
                  confirmed_no_us_tax_id: z
                    .boolean()
                    .meta({
                      description:
                        "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
                    })
                    .exactOptional(),
                  date_of_birth: z.iso
                    .date()
                    .meta({ description: "The person's date of birth in YYYY-MM-DD format." }),
                  identification: z
                    .object({
                      drivers_license: z
                        .object({
                          expiration_date: z.iso
                            .date()
                            .meta({
                              description:
                                "The driver's license's expiration date in YYYY-MM-DD format.",
                            }),
                          file_id: z
                            .string()
                            .meta({
                              description:
                                "The identifier of the File containing the driver's license.",
                            }),
                          state: z
                            .string()
                            .min(1)
                            .max(200)
                            .meta({
                              description: "The state that issued the provided driver's license.",
                            }),
                        })
                        .meta({
                          description:
                            "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
                        })
                        .exactOptional(),
                      method: z
                        .enum([
                          'social_security_number',
                          'individual_taxpayer_identification_number',
                          'passport',
                          'drivers_license',
                          'other',
                        ])
                        .meta({
                          description:
                            "A method that can be used to verify the individual's identity.",
                        }),
                      number: z
                        .string()
                        .min(4)
                        .max(200)
                        .meta({
                          description:
                            "An identification number that can be used to verify the individual's identity, such as a social security number.",
                        }),
                      other: z
                        .object({
                          country: z
                            .string()
                            .min(1)
                            .max(200)
                            .meta({
                              description:
                                'The two-character ISO 3166-1 code representing the country that issued the document.',
                            }),
                          description: z
                            .string()
                            .min(1)
                            .max(200)
                            .meta({ description: 'A description of the document submitted.' }),
                          expiration_date: z.iso
                            .date()
                            .meta({
                              description: "The document's expiration date in YYYY-MM-DD format.",
                            })
                            .exactOptional(),
                          file_id: z
                            .string()
                            .meta({
                              description: 'The identifier of the File containing the document.',
                            }),
                        })
                        .meta({
                          description:
                            'Information about the identification document provided. Required if `method` is equal to `other`.',
                        })
                        .exactOptional(),
                      passport: z
                        .object({
                          country: z
                            .string()
                            .min(1)
                            .max(200)
                            .meta({ description: 'The country that issued the passport.' }),
                          expiration_date: z.iso
                            .date()
                            .meta({
                              description: "The passport's expiration date in YYYY-MM-DD format.",
                            }),
                          file_id: z
                            .string()
                            .meta({
                              description: 'The identifier of the File containing the passport.',
                            }),
                        })
                        .meta({
                          description:
                            'Information about the passport used for identification. Required if `method` is equal to `passport`.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: "A means of verifying the person's identity." }),
                  name: z
                    .string()
                    .min(1)
                    .max(200)
                    .meta({ description: "The person's legal name." }),
                })
                .meta({
                  description:
                    'Details of the individual trustee. Required when the trustee `structure` is equal to `individual`.',
                })
                .exactOptional(),
              structure: z
                .literal('individual')
                .meta({ description: 'The structure of the trustee.' }),
            }),
          )
          .meta({ description: 'The trustees of the trust.' }),
      })
      .meta({
        description:
          'Details of the trust entity to create. Required if `structure` is equal to `trust`.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateAnEntityParameters = z.infer<typeof CreateAnEntityParametersSchema>

export const CreateAnEventSubscriptionParametersSchema = z
  .object({
    selected_event_category: z
      .enum([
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
      ])
      .meta({
        description:
          'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
      })
      .exactOptional(),
    shared_secret: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description:
          'The key that will be used to sign webhooks. If no value is passed, a random string will be used as default.',
      })
      .exactOptional(),
    url: z.string().meta({ description: "The URL you'd like us to send webhooks to." }),
  })
  .meta({ examples: [{ url: 'https://website.com/webhooks' }] })

export type CreateAnEventSubscriptionParameters = z.infer<
  typeof CreateAnEventSubscriptionParametersSchema
>

export const CreateAnExternalAccountParametersSchema = z
  .object({
    account_number: z
      .string()
      .min(1)
      .max(17)
      .meta({ description: 'The account number for the destination account.' }),
    description: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The name you choose for the Account.' }),
    funding: z
      .enum(['checking', 'savings', 'other'])
      .meta({ description: 'The type of the destination account. Defaults to `checking`.' })
      .exactOptional(),
    routing_number: z
      .string()
      .length(9)
      .meta({
        description:
          "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
      }),
  })
  .meta({
    examples: [
      { account_number: '987654321', description: 'Landlord', routing_number: '101050001' },
    ],
  })

export type CreateAnExternalAccountParameters = z.infer<
  typeof CreateAnExternalAccountParametersSchema
>

export const DeclinedTransactionSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier for the Account the Declined Transaction belongs to.' }),
    amount: z
      .int()
      .meta({
        description:
          'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      }),
    currency: z
      .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
      .meta({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
      }),
    description: z.string().meta({ description: 'This is the description the vendor provides.' }),
    id: z.string().meta({ description: 'The Declined Transaction identifier.' }),
    route_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
      }),
    route_type: z
      .string()
      .nullable()
      .meta({ description: 'The type of the route this Declined Transaction came through.' }),
    source: z
      .object({
        ach_decline: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
            originator_company_descriptive_date: z.string().nullable().meta({ description: '' }),
            originator_company_discretionary_data: z.string().nullable().meta({ description: '' }),
            originator_company_id: z.string().meta({ description: '' }),
            originator_company_name: z.string().meta({ description: '' }),
            reason: z
              .enum([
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
              ])
              .meta({ description: 'Why the ACH transfer was declined.' }),
            receiver_id_number: z.string().nullable().meta({ description: '' }),
            receiver_name: z.string().nullable().meta({ description: '' }),
            trace_number: z.string().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        card_decline: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
              }),
            digital_wallet_token_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
              }),
            merchant_acceptor_id: z
              .string()
              .meta({
                description:
                  'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
              }),
            merchant_category_code: z
              .string()
              .nullable()
              .meta({
                description:
                  'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
              }),
            merchant_city: z
              .string()
              .nullable()
              .meta({ description: 'The city the merchant resides in.' }),
            merchant_country: z
              .string()
              .nullable()
              .meta({ description: 'The country the merchant resides in.' }),
            merchant_descriptor: z
              .string()
              .meta({
                description:
                  'The merchant descriptor of the merchant the card is transacting with.',
              }),
            merchant_state: z
              .string()
              .nullable()
              .meta({ description: 'The state the merchant resides in.' }),
            network: z
              .literal('visa')
              .meta({ description: 'The payment network used to process this card authorization' }),
            network_details: z
              .object({
                visa: z
                  .object({
                    electronic_commerce_indicator: z
                      .enum([
                        'mail_phone_order',
                        'recurring',
                        'installment',
                        'unknown_mail_phone_order',
                        'secure_electronic_commerce',
                        'non_authenticated_security_transaction_at_3ds_capable_merchant',
                        'non_authenticated_security_transaction',
                        'non_secure_transaction',
                      ])
                      .nullable()
                      .meta({
                        description:
                          "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                      }),
                    point_of_service_entry_mode: z
                      .enum([
                        'manual',
                        'magnetic_stripe_no_cvv',
                        'optical_code',
                        'integrated_circuit_card',
                        'contactless',
                        'credential_on_file',
                        'magnetic_stripe',
                        'contactless_magnetic_stripe',
                        'integrated_circuit_card_no_cvv',
                      ])
                      .nullable()
                      .meta({
                        description:
                          "The method used to enter the cardholder's primary account number and card expiration date",
                      }),
                  })
                  .meta({ description: 'Fields specific to the `visa` network' }),
              })
              .meta({ description: 'Fields specific to the `network`' }),
            real_time_decision_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
              }),
            reason: z
              .enum([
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
              ])
              .meta({ description: 'Why the transaction was declined.' }),
          })
          .nullable()
          .meta({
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
          }),
        card_route_decline: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
              }),
            merchant_acceptor_id: z.string().meta({ description: '' }),
            merchant_category_code: z.string().nullable().meta({ description: '' }),
            merchant_city: z.string().nullable().meta({ description: '' }),
            merchant_country: z.string().meta({ description: '' }),
            merchant_descriptor: z.string().meta({ description: '' }),
            merchant_state: z.string().nullable().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        category: z
          .enum([
            'ach_decline',
            'card_decline',
            'check_decline',
            'inbound_real_time_payments_transfer_decline',
            'international_ach_decline',
            'card_route_decline',
            'other',
          ])
          .meta({
            description:
              'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          }),
        check_decline: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
            auxiliary_on_us: z.string().nullable().meta({ description: '' }),
            reason: z
              .enum([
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
              ])
              .meta({ description: 'Why the check was declined.' }),
          })
          .nullable()
          .meta({
            description:
              'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
            examples: [{ amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' }],
          }),
        inbound_real_time_payments_transfer_decline: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
            creditor_name: z
              .string()
              .meta({
                description:
                  'The name the sender of the transfer specified as the recipient of the transfer.',
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
              }),
            debtor_account_number: z
              .string()
              .meta({ description: 'The account number of the account that sent the transfer.' }),
            debtor_name: z
              .string()
              .meta({ description: 'The name provided by the sender of the transfer.' }),
            debtor_routing_number: z
              .string()
              .meta({ description: 'The routing number of the account that sent the transfer.' }),
            reason: z
              .enum([
                'account_number_canceled',
                'account_number_disabled',
                'group_locked',
                'entity_not_active',
                'real_time_payments_not_enabled',
              ])
              .meta({ description: 'Why the transfer was declined.' }),
            remittance_information: z
              .string()
              .nullable()
              .meta({ description: 'Additional information included with the transfer.' }),
            transaction_identification: z
              .string()
              .meta({
                description:
                  'The Real Time Payments network identification of the declined transfer.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        international_ach_decline: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
            destination_country_code: z.string().meta({ description: '' }),
            destination_currency_code: z.string().meta({ description: '' }),
            foreign_exchange_indicator: z.string().meta({ description: '' }),
            foreign_exchange_reference: z.string().nullable().meta({ description: '' }),
            foreign_exchange_reference_indicator: z.string().meta({ description: '' }),
            foreign_payment_amount: z.int().meta({ description: '' }),
            foreign_trace_number: z.string().nullable().meta({ description: '' }),
            international_transaction_type_code: z.string().meta({ description: '' }),
            originating_currency_code: z.string().meta({ description: '' }),
            originating_depository_financial_institution_branch_country: z
              .string()
              .meta({ description: '' }),
            originating_depository_financial_institution_id: z.string().meta({ description: '' }),
            originating_depository_financial_institution_id_qualifier: z
              .string()
              .meta({ description: '' }),
            originating_depository_financial_institution_name: z.string().meta({ description: '' }),
            originator_city: z.string().meta({ description: '' }),
            originator_company_entry_description: z.string().meta({ description: '' }),
            originator_country: z.string().meta({ description: '' }),
            originator_identification: z.string().meta({ description: '' }),
            originator_name: z.string().meta({ description: '' }),
            originator_postal_code: z.string().nullable().meta({ description: '' }),
            originator_state_or_province: z.string().nullable().meta({ description: '' }),
            originator_street_address: z.string().meta({ description: '' }),
            payment_related_information: z.string().nullable().meta({ description: '' }),
            payment_related_information2: z.string().nullable().meta({ description: '' }),
            receiver_city: z.string().meta({ description: '' }),
            receiver_country: z.string().meta({ description: '' }),
            receiver_identification_number: z.string().nullable().meta({ description: '' }),
            receiver_postal_code: z.string().nullable().meta({ description: '' }),
            receiver_state_or_province: z.string().nullable().meta({ description: '' }),
            receiver_street_address: z.string().meta({ description: '' }),
            receiving_company_or_individual_name: z.string().meta({ description: '' }),
            receiving_depository_financial_institution_country: z
              .string()
              .meta({ description: '' }),
            receiving_depository_financial_institution_id: z.string().meta({ description: '' }),
            receiving_depository_financial_institution_id_qualifier: z
              .string()
              .meta({ description: '' }),
            receiving_depository_financial_institution_name: z.string().meta({ description: '' }),
            trace_number: z.string().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
      })
      .meta({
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
      }),
    type: z
      .literal('declined_transaction')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
      }),
  })
  .meta({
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
  })

export type DeclinedTransaction = z.infer<typeof DeclinedTransactionSchema>

export const DeclinedTransactionListSchema = z
  .object({
    data: z.array(DeclinedTransactionSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type DeclinedTransactionList = z.infer<typeof DeclinedTransactionListSchema>

export const DigitalWalletTokenSchema = z
  .object({
    card_id: z
      .string()
      .meta({ description: 'The identifier for the Card this Digital Wallet Token belongs to.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
      }),
    id: z.string().meta({ description: 'The Digital Wallet Token identifier.' }),
    status: z
      .enum(['active', 'inactive', 'suspended', 'deactivated'])
      .meta({
        description: 'This indicates if payments can be made with the Digital Wallet Token.',
      }),
    token_requestor: z
      .enum(['apple_pay', 'google_pay'])
      .meta({ description: 'The digital wallet app being used.' }),
    type: z
      .literal('digital_wallet_token')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `digital_wallet_token`.",
      }),
  })
  .meta({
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
  })

export type DigitalWalletToken = z.infer<typeof DigitalWalletTokenSchema>

export const DigitalWalletTokenListSchema = z
  .object({
    data: z.array(DigitalWalletTokenSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type DigitalWalletTokenList = z.infer<typeof DigitalWalletTokenListSchema>

export const DocumentSchema = z
  .object({
    category: z.literal('form_1099_int').meta({ description: 'The type of document.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Document was created.',
      }),
    entity_id: z
      .string()
      .nullable()
      .meta({ description: 'The identifier of the Entity the document was generated for.' }),
    file_id: z
      .string()
      .meta({ description: "The identifier of the File containing the Document's contents." }),
    id: z.string().meta({ description: 'The Document identifier.' }),
    type: z
      .literal('document')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `document`.",
      }),
  })
  .meta({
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
  })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentListSchema = z
  .object({
    data: z.array(DocumentSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type DocumentList = z.infer<typeof DocumentListSchema>

export const EntitySchema = z
  .object({
    corporation: z
      .object({
        address: z
          .object({
            city: z.string().meta({ description: 'The city of the address.' }),
            line1: z.string().meta({ description: 'The first line of the address.' }),
            line2: z.string().nullable().meta({ description: 'The second line of the address.' }),
            state: z
              .string()
              .meta({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
            zip: z.string().meta({ description: 'The ZIP code of the address.' }),
          })
          .meta({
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
          }),
        beneficial_owners: z
          .array(
            z.object({
              company_title: z
                .string()
                .nullable()
                .meta({ description: "This person's role or title within the entity." }),
              individual: z
                .object({
                  address: z
                    .object({
                      city: z.string().meta({ description: 'The city of the address.' }),
                      line1: z.string().meta({ description: 'The first line of the address.' }),
                      line2: z
                        .string()
                        .nullable()
                        .meta({ description: 'The second line of the address.' }),
                      state: z
                        .string()
                        .meta({
                          description:
                            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                        }),
                      zip: z.string().meta({ description: 'The ZIP code of the address.' }),
                    })
                    .meta({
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
                    }),
                  date_of_birth: z.iso
                    .date()
                    .meta({ description: "The person's date of birth in YYYY-MM-DD format." }),
                  identification: z
                    .object({
                      method: z
                        .enum([
                          'social_security_number',
                          'individual_taxpayer_identification_number',
                          'passport',
                          'drivers_license',
                          'other',
                        ])
                        .meta({
                          description:
                            "A method that can be used to verify the individual's identity.",
                        }),
                      number_last4: z
                        .string()
                        .meta({
                          description:
                            "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                        }),
                    })
                    .meta({ description: "A means of verifying the person's identity." }),
                  name: z.string().meta({ description: "The person's legal name." }),
                })
                .meta({ description: 'Personal details for the beneficial owner.' }),
              prong: z
                .enum(['ownership', 'control'])
                .meta({
                  description: 'Why this person is considered a beneficial owner of the entity.',
                }),
            }),
          )
          .meta({
            description:
              'The identifying details of anyone controlling or owning 25% or more of the corporation.',
          }),
        incorporation_state: z
          .string()
          .nullable()
          .meta({
            description:
              "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
          }),
        name: z.string().meta({ description: 'The legal name of the corporation.' }),
        tax_identifier: z
          .string()
          .nullable()
          .meta({ description: 'The Employer Identification Number (EIN) for the corporation.' }),
        website: z.string().nullable().meta({ description: 'The website of the corporation.' }),
      })
      .nullable()
      .meta({
        description:
          'Details of the corporation entity. Will be present if `structure` is equal to `corporation`.',
      }),
    description: z
      .string()
      .nullable()
      .meta({ description: "The entity's description for display purposes." }),
    id: z.string().meta({ description: "The entity's identifier." }),
    joint: z
      .object({
        individuals: z
          .array(
            z.object({
              address: z
                .object({
                  city: z.string().meta({ description: 'The city of the address.' }),
                  line1: z.string().meta({ description: 'The first line of the address.' }),
                  line2: z
                    .string()
                    .nullable()
                    .meta({ description: 'The second line of the address.' }),
                  state: z
                    .string()
                    .meta({
                      description:
                        'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                    }),
                  zip: z.string().meta({ description: 'The ZIP code of the address.' }),
                })
                .meta({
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
                }),
              date_of_birth: z.iso
                .date()
                .meta({ description: "The person's date of birth in YYYY-MM-DD format." }),
              identification: z
                .object({
                  method: z
                    .enum([
                      'social_security_number',
                      'individual_taxpayer_identification_number',
                      'passport',
                      'drivers_license',
                      'other',
                    ])
                    .meta({
                      description: "A method that can be used to verify the individual's identity.",
                    }),
                  number_last4: z
                    .string()
                    .meta({
                      description:
                        "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                    }),
                })
                .meta({ description: "A means of verifying the person's identity." }),
              name: z.string().meta({ description: "The person's legal name." }),
            }),
          )
          .meta({ description: 'The two individuals that share control of the entity.' }),
        name: z.string().meta({ description: "The entity's name." }),
      })
      .nullable()
      .meta({
        description:
          'Details of the joint entity. Will be present if `structure` is equal to `joint`.',
      }),
    natural_person: z
      .object({
        address: z
          .object({
            city: z.string().meta({ description: 'The city of the address.' }),
            line1: z.string().meta({ description: 'The first line of the address.' }),
            line2: z.string().nullable().meta({ description: 'The second line of the address.' }),
            state: z
              .string()
              .meta({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
            zip: z.string().meta({ description: 'The ZIP code of the address.' }),
          })
          .meta({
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
          }),
        date_of_birth: z.iso
          .date()
          .meta({ description: "The person's date of birth in YYYY-MM-DD format." }),
        identification: z
          .object({
            method: z
              .enum([
                'social_security_number',
                'individual_taxpayer_identification_number',
                'passport',
                'drivers_license',
                'other',
              ])
              .meta({
                description: "A method that can be used to verify the individual's identity.",
              }),
            number_last4: z
              .string()
              .meta({
                description:
                  "The last 4 digits of the identification number that can be used to verify the individual's identity.",
              }),
          })
          .meta({ description: "A means of verifying the person's identity." }),
        name: z.string().meta({ description: "The person's legal name." }),
      })
      .nullable()
      .meta({
        description:
          'Details of the natural person entity. Will be present if `structure` is equal to `natural_person`.',
      }),
    relationship: z
      .enum(['affiliated', 'informational', 'unaffiliated'])
      .meta({ description: 'The relationship between your group and the entity.' }),
    structure: z
      .enum(['corporation', 'natural_person', 'joint', 'trust'])
      .meta({ description: "The entity's legal structure." }),
    supplemental_documents: z
      .array(
        z.object({
          file_id: z.string().meta({ description: 'The File containing the document.' }),
        }),
      )
      .meta({ description: 'Additional documentation associated with the entity.' }),
    trust: z
      .object({
        address: z
          .object({
            city: z.string().meta({ description: 'The city of the address.' }),
            line1: z.string().meta({ description: 'The first line of the address.' }),
            line2: z.string().nullable().meta({ description: 'The second line of the address.' }),
            state: z
              .string()
              .meta({
                description:
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              }),
            zip: z.string().meta({ description: 'The ZIP code of the address.' }),
          })
          .meta({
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
          }),
        category: z
          .enum(['revocable', 'irrevocable'])
          .meta({ description: 'Whether the trust is `revocable` or `irrevocable`.' }),
        formation_document_file_id: z
          .string()
          .nullable()
          .meta({
            description: 'The ID for the File containing the formation document of the trust.',
          }),
        formation_state: z
          .string()
          .nullable()
          .meta({
            description:
              'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
          }),
        grantor: z
          .object({
            address: z
              .object({
                city: z.string().meta({ description: 'The city of the address.' }),
                line1: z.string().meta({ description: 'The first line of the address.' }),
                line2: z
                  .string()
                  .nullable()
                  .meta({ description: 'The second line of the address.' }),
                state: z
                  .string()
                  .meta({
                    description:
                      'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                  }),
                zip: z.string().meta({ description: 'The ZIP code of the address.' }),
              })
              .meta({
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
              }),
            date_of_birth: z.iso
              .date()
              .meta({ description: "The person's date of birth in YYYY-MM-DD format." }),
            identification: z
              .object({
                method: z
                  .enum([
                    'social_security_number',
                    'individual_taxpayer_identification_number',
                    'passport',
                    'drivers_license',
                    'other',
                  ])
                  .meta({
                    description: "A method that can be used to verify the individual's identity.",
                  }),
                number_last4: z
                  .string()
                  .meta({
                    description:
                      "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                  }),
              })
              .meta({ description: "A means of verifying the person's identity." }),
            name: z.string().meta({ description: "The person's legal name." }),
          })
          .nullable()
          .meta({
            description:
              'The grantor of the trust. Will be present if the `category` is `revocable`.',
          }),
        name: z.string().meta({ description: "The trust's name" }),
        tax_identifier: z
          .string()
          .nullable()
          .meta({ description: 'The Employer Identification Number (EIN) of the trust itself.' }),
        trustees: z
          .array(
            z.object({
              individual: z
                .object({
                  address: z
                    .object({
                      city: z.string().meta({ description: 'The city of the address.' }),
                      line1: z.string().meta({ description: 'The first line of the address.' }),
                      line2: z
                        .string()
                        .nullable()
                        .meta({ description: 'The second line of the address.' }),
                      state: z
                        .string()
                        .meta({
                          description:
                            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                        }),
                      zip: z.string().meta({ description: 'The ZIP code of the address.' }),
                    })
                    .meta({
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
                    }),
                  date_of_birth: z.iso
                    .date()
                    .meta({ description: "The person's date of birth in YYYY-MM-DD format." }),
                  identification: z
                    .object({
                      method: z
                        .enum([
                          'social_security_number',
                          'individual_taxpayer_identification_number',
                          'passport',
                          'drivers_license',
                          'other',
                        ])
                        .meta({
                          description:
                            "A method that can be used to verify the individual's identity.",
                        }),
                      number_last4: z
                        .string()
                        .meta({
                          description:
                            "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                        }),
                    })
                    .meta({ description: "A means of verifying the person's identity." }),
                  name: z.string().meta({ description: "The person's legal name." }),
                })
                .nullable()
                .meta({
                  description:
                    "The individual trustee of the trust. Will be present if the trustee's `structure` is equal to `individual`.",
                }),
              structure: z
                .literal('individual')
                .meta({
                  description:
                    'The structure of the trustee. Will always be equal to `individual`.',
                }),
            }),
          )
          .meta({ description: 'The trustees of the trust.' }),
      })
      .nullable()
      .meta({
        description:
          'Details of the trust entity. Will be present if `structure` is equal to `trust`.',
      }),
    type: z
      .literal('entity')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `entity`.",
      }),
  })
  .meta({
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
  })

export type Entity = z.infer<typeof EntitySchema>

export const EntityListSchema = z
  .object({
    data: z.array(EntitySchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type EntityList = z.infer<typeof EntityListSchema>

export const ErrorSchema = z.union([
  z.object({
    detail: z.string().nullable(),
    status: z.literal(404),
    title: z.string(),
    type: z.literal('api_method_not_found_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    status: z.literal(403),
    title: z.string(),
    type: z.literal('environment_mismatch_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    status: z.literal(409),
    title: z.string(),
    type: z.literal('idempotency_conflict_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    status: z.literal(422),
    title: z.string(),
    type: z.literal('idempotency_unprocessable_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    status: z.literal(403),
    title: z.string(),
    type: z.literal('insufficient_permissions_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    status: z.literal(500),
    title: z.string(),
    type: z.literal('internal_server_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    status: z.literal(401),
    title: z.string(),
    type: z.literal('invalid_api_key_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    status: z.literal(409),
    title: z.string(),
    type: z.literal('invalid_operation_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    errors: z
      .array(z.object({}))
      .meta({ description: 'All errors related to parsing the request parameters.' })
      .exactOptional(),
    status: z.literal(400),
    title: z.string(),
    type: z.literal('invalid_parameters_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    status: z.literal(400),
    title: z.string(),
    type: z.literal('malformed_request_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    status: z.literal(404),
    title: z.string(),
    type: z.literal('object_not_found_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    status: z.literal(403),
    title: z.string(),
    type: z.literal('private_feature_error'),
  }),
  z.object({
    detail: z.string().nullable(),
    retry_after: z.int().nullable().meta({ description: '' }).exactOptional(),
    status: z.literal(429),
    title: z.string(),
    type: z.literal('rate_limited_error'),
  }),
])

export type Error = z.infer<typeof ErrorSchema>

export const EventSchema = z
  .object({
    associated_object_id: z
      .string()
      .meta({ description: 'The identifier of the object that generated this Event.' }),
    associated_object_type: z
      .string()
      .meta({ description: 'The type of the object that generated this Event.' }),
    category: z
      .enum([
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
      ])
      .meta({
        description:
          'The category of the Event. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the Event was created.' }),
    id: z.string().meta({ description: 'The Event identifier.' }),
    type: z
      .literal('event')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `event`.",
      }),
  })
  .meta({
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
  })

export type Event = z.infer<typeof EventSchema>

export const EventListSchema = z
  .object({
    data: z.array(EventSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type EventList = z.infer<typeof EventListSchema>

export const EventSubscriptionSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the event subscription was created.' }),
    id: z.string().meta({ description: 'The event subscription identifier.' }),
    selected_event_category: z
      .enum([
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
      ])
      .nullable()
      .meta({
        description:
          'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
      }),
    shared_secret: z.string().meta({ description: 'The key that will be used to sign webhooks.' }),
    status: z
      .enum(['active', 'disabled', 'deleted', 'requires_attention'])
      .meta({ description: "This indicates if we'll send notifications to this subscription." }),
    type: z
      .literal('event_subscription')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `event_subscription`.",
      }),
    url: z.string().meta({ description: "The webhook url where we'll send notifications." }),
  })
  .meta({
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
  })

export type EventSubscription = z.infer<typeof EventSubscriptionSchema>

export const EventSubscriptionListSchema = z
  .object({
    data: z.array(EventSubscriptionSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type EventSubscriptionList = z.infer<typeof EventSubscriptionListSchema>

export const ExternalAccountSchema = z
  .object({
    account_number: z.string().meta({ description: 'The destination account number.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the External Account was created.',
      }),
    description: z
      .string()
      .meta({ description: "The External Account's description for display purposes." }),
    funding: z
      .enum(['checking', 'savings', 'other'])
      .meta({ description: 'The type of the account to which the transfer will be sent.' }),
    id: z.string().meta({ description: "The External Account's identifier." }),
    routing_number: z
      .string()
      .meta({
        description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
      }),
    status: z.enum(['active', 'archived']).meta({ description: "The External Account's status." }),
    type: z
      .literal('external_account')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `external_account`.",
      }),
    verification_status: z
      .enum(['unverified', 'pending', 'verified'])
      .meta({ description: 'If you have verified ownership of the External Account.' }),
  })
  .meta({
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
  })

export type ExternalAccount = z.infer<typeof ExternalAccountSchema>

export const ExternalAccountListSchema = z
  .object({
    data: z.array(ExternalAccountSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type ExternalAccountList = z.infer<typeof ExternalAccountListSchema>

export const FileSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the File was created.' }),
    description: z.string().nullable().meta({ description: 'A description of the File.' }),
    direction: z
      .enum(['to_increase', 'from_increase'])
      .meta({
        description: 'Whether the File was generated by Increase or by you and sent to Increase.',
      }),
    download_url: z
      .string()
      .nullable()
      .meta({
        description:
          'A URL from where the File can be downloaded at this point in time. The location of this URL may change over time.',
      }),
    filename: z
      .string()
      .nullable()
      .meta({
        description: 'The filename that was provided upon upload or generated by Increase.',
      }),
    id: z.string().meta({ description: "The File's identifier." }),
    purpose: z
      .enum([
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
      ])
      .meta({
        description:
          'What the File will be used for. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
      }),
    type: z
      .literal('file')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `file`.",
      }),
  })
  .meta({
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
  })

export type File = z.infer<typeof FileSchema>

export const FileListSchema = z
  .object({
    data: z.array(FileSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type FileList = z.infer<typeof FileListSchema>

export const GroupSchema = z
  .object({
    ach_debit_status: z
      .enum(['disabled', 'enabled'])
      .meta({ description: 'If the Group is allowed to create ACH debits.' }),
    activation_status: z
      .enum(['unactivated', 'activated'])
      .meta({ description: 'If the Group is activated or not.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Group was created.',
      }),
    id: z.string().meta({ description: 'The Group identifier.' }),
    type: z
      .literal('group')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `group`.",
      }),
  })
  .meta({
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
  })

export type Group = z.infer<typeof GroupSchema>

export const InboundAchTransferReturnSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the Inbound ACH Transfer Return.' }),
    inbound_ach_transfer_transaction_id: z
      .string()
      .meta({ description: 'The ID for the Transaction that is being returned.' }),
    reason: z
      .enum([
        'authorization_revoked_by_customer',
        'payment_stopped',
        'customer_advised_unauthorized_improper_ineligible_or_incomplete',
        'representative_payee_deceased_or_unable_to_continue_in_that_capacity',
        'beneficiary_or_account_holder_deceased',
        'credit_entry_refused_by_receiver',
        'duplicate_entry',
        'corporate_customer_advised_not_authorized',
      ])
      .meta({
        description:
          'The reason why this transfer will be returned. This is sent to the initiating bank.',
      }),
    status: z
      .enum(['pending_submitting', 'submitted'])
      .meta({ description: 'The lifecycle status of the transfer.' }),
    submission: z
      .object({
        submitted_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the ACH transfer return was sent to FedACH.' }),
        trace_number: z.string().meta({ description: 'The trace number for the submission.' }),
      })
      .nullable()
      .meta({
        description:
          'After the return is submitted to FedACH, this will contain supplemental details.',
        examples: [{ submitted_at: '2020-01-31T23:59:59Z', trace_number: '058349238292834' }],
      }),
    transaction_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID for the transaction refunding the transfer.' }),
    type: z
      .literal('inbound_ach_transfer_return')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_return`.",
      }),
  })
  .meta({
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
  })

export type InboundAchTransferReturn = z.infer<typeof InboundAchTransferReturnSchema>

export const InboundAchTransferReturnListSchema = z
  .object({
    data: z
      .array(InboundAchTransferReturnSchema)
      .meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type InboundAchTransferReturnList = z.infer<typeof InboundAchTransferReturnListSchema>

export const InboundAchTransferSimulationResultSchema = z
  .object({
    declined_transaction: z
      .object({
        account_id: z
          .string()
          .meta({
            description: 'The identifier for the Account the Declined Transaction belongs to.',
          }),
        amount: z
          .int()
          .meta({
            description:
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
        currency: z
          .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
          .meta({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
          }),
        description: z
          .string()
          .meta({ description: 'This is the description the vendor provides.' }),
        id: z.string().meta({ description: 'The Declined Transaction identifier.' }),
        route_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
          }),
        route_type: z
          .string()
          .nullable()
          .meta({ description: 'The type of the route this Declined Transaction came through.' }),
        source: z
          .object({
            ach_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                originator_company_descriptive_date: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_discretionary_data: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_id: z.string().meta({ description: '' }),
                originator_company_name: z.string().meta({ description: '' }),
                reason: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the ACH transfer was declined.' }),
                receiver_id_number: z.string().nullable().meta({ description: '' }),
                receiver_name: z.string().nullable().meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            card_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                  }),
                digital_wallet_token_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                  }),
                merchant_acceptor_id: z
                  .string()
                  .meta({
                    description:
                      'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                  }),
                merchant_category_code: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                  }),
                merchant_city: z
                  .string()
                  .nullable()
                  .meta({ description: 'The city the merchant resides in.' }),
                merchant_country: z
                  .string()
                  .nullable()
                  .meta({ description: 'The country the merchant resides in.' }),
                merchant_descriptor: z
                  .string()
                  .meta({
                    description:
                      'The merchant descriptor of the merchant the card is transacting with.',
                  }),
                merchant_state: z
                  .string()
                  .nullable()
                  .meta({ description: 'The state the merchant resides in.' }),
                network: z
                  .literal('visa')
                  .meta({
                    description: 'The payment network used to process this card authorization',
                  }),
                network_details: z
                  .object({
                    visa: z
                      .object({
                        electronic_commerce_indicator: z
                          .enum([
                            'mail_phone_order',
                            'recurring',
                            'installment',
                            'unknown_mail_phone_order',
                            'secure_electronic_commerce',
                            'non_authenticated_security_transaction_at_3ds_capable_merchant',
                            'non_authenticated_security_transaction',
                            'non_secure_transaction',
                          ])
                          .nullable()
                          .meta({
                            description:
                              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                          }),
                        point_of_service_entry_mode: z
                          .enum([
                            'manual',
                            'magnetic_stripe_no_cvv',
                            'optical_code',
                            'integrated_circuit_card',
                            'contactless',
                            'credential_on_file',
                            'magnetic_stripe',
                            'contactless_magnetic_stripe',
                            'integrated_circuit_card_no_cvv',
                          ])
                          .nullable()
                          .meta({
                            description:
                              "The method used to enter the cardholder's primary account number and card expiration date",
                          }),
                      })
                      .meta({ description: 'Fields specific to the `visa` network' }),
                  })
                  .meta({ description: 'Fields specific to the `network`' }),
                real_time_decision_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                  }),
                reason: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the transaction was declined.' }),
              })
              .nullable()
              .meta({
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
              }),
            card_route_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                  }),
                merchant_acceptor_id: z.string().meta({ description: '' }),
                merchant_category_code: z.string().nullable().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().meta({ description: '' }),
                merchant_descriptor: z.string().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            category: z
              .enum([
                'ach_decline',
                'card_decline',
                'check_decline',
                'inbound_real_time_payments_transfer_decline',
                'international_ach_decline',
                'card_route_decline',
                'other',
              ])
              .meta({
                description:
                  'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
              }),
            check_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                auxiliary_on_us: z.string().nullable().meta({ description: '' }),
                reason: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the check was declined.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                examples: [
                  { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
                ],
              }),
            inbound_real_time_payments_transfer_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                creditor_name: z
                  .string()
                  .meta({
                    description:
                      'The name the sender of the transfer specified as the recipient of the transfer.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                  }),
                debtor_account_number: z
                  .string()
                  .meta({
                    description: 'The account number of the account that sent the transfer.',
                  }),
                debtor_name: z
                  .string()
                  .meta({ description: 'The name provided by the sender of the transfer.' }),
                debtor_routing_number: z
                  .string()
                  .meta({
                    description: 'The routing number of the account that sent the transfer.',
                  }),
                reason: z
                  .enum([
                    'account_number_canceled',
                    'account_number_disabled',
                    'group_locked',
                    'entity_not_active',
                    'real_time_payments_not_enabled',
                  ])
                  .meta({ description: 'Why the transfer was declined.' }),
                remittance_information: z
                  .string()
                  .nullable()
                  .meta({ description: 'Additional information included with the transfer.' }),
                transaction_identification: z
                  .string()
                  .meta({
                    description:
                      'The Real Time Payments network identification of the declined transfer.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            international_ach_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                destination_country_code: z.string().meta({ description: '' }),
                destination_currency_code: z.string().meta({ description: '' }),
                foreign_exchange_indicator: z.string().meta({ description: '' }),
                foreign_exchange_reference: z.string().nullable().meta({ description: '' }),
                foreign_exchange_reference_indicator: z.string().meta({ description: '' }),
                foreign_payment_amount: z.int().meta({ description: '' }),
                foreign_trace_number: z.string().nullable().meta({ description: '' }),
                international_transaction_type_code: z.string().meta({ description: '' }),
                originating_currency_code: z.string().meta({ description: '' }),
                originating_depository_financial_institution_branch_country: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                originator_city: z.string().meta({ description: '' }),
                originator_company_entry_description: z.string().meta({ description: '' }),
                originator_country: z.string().meta({ description: '' }),
                originator_identification: z.string().meta({ description: '' }),
                originator_name: z.string().meta({ description: '' }),
                originator_postal_code: z.string().nullable().meta({ description: '' }),
                originator_state_or_province: z.string().nullable().meta({ description: '' }),
                originator_street_address: z.string().meta({ description: '' }),
                payment_related_information: z.string().nullable().meta({ description: '' }),
                payment_related_information2: z.string().nullable().meta({ description: '' }),
                receiver_city: z.string().meta({ description: '' }),
                receiver_country: z.string().meta({ description: '' }),
                receiver_identification_number: z.string().nullable().meta({ description: '' }),
                receiver_postal_code: z.string().nullable().meta({ description: '' }),
                receiver_state_or_province: z.string().nullable().meta({ description: '' }),
                receiver_street_address: z.string().meta({ description: '' }),
                receiving_company_or_individual_name: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_country: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_id: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
          })
          .meta({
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
          }),
        type: z
          .literal('declined_transaction')
          .meta({
            description:
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
          }),
      })
      .nullable()
      .meta({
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
      }),
    transaction: z
      .object({
        account_id: z
          .string()
          .meta({ description: 'The identifier for the Account the Transaction belongs to.' }),
        amount: z
          .int()
          .meta({
            description:
              'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
        currency: z
          .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
          .meta({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
          }),
        description: z
          .string()
          .meta({
            description:
              'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
          }),
        id: z.string().meta({ description: 'The Transaction identifier.' }),
        route_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
          }),
        route_type: z
          .string()
          .nullable()
          .meta({ description: 'The type of the route this Transaction came through.' }),
        source: z
          .object({
            account_transfer_intention: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                  }),
                description: z
                  .string()
                  .meta({ description: 'The description you chose to give the transfer.' }),
                destination_account_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Account to where the Account Transfer was sent.',
                  }),
                source_account_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Account from where the Account Transfer was sent.',
                  }),
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Account Transfer that led to this Pending Transaction.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            ach_check_conversion: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                file_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the File containing an image of the returned check.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
              }),
            ach_check_conversion_return: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                return_reason_code: z
                  .string()
                  .meta({ description: 'Why the transfer was returned.' }),
              })
              .nullable()
              .meta({
                description:
                  'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                examples: [{ amount: 100, return_reason_code: '' }],
              }),
            ach_transfer_intention: z
              .object({
                account_number: z.string().meta({ description: '' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                routing_number: z.string().meta({ description: '' }),
                statement_descriptor: z.string().meta({ description: '' }),
                transfer_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the ACH Transfer that led to this Transaction.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            ach_transfer_rejection: z
              .object({
                transfer_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the ACH Transfer that led to this Transaction.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
              }),
            ach_transfer_return: z
              .object({
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                  }),
                return_reason_code: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the ACH Transfer was returned.' }),
                transaction_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the Tranasaction associated with this return.',
                  }),
                transfer_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the ACH Transfer associated with this return.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            card_dispute_acceptance: z
              .object({
                accepted_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                  }),
                card_dispute_id: z
                  .string()
                  .meta({ description: 'The identifier of the Card Dispute that was accepted.' }),
                transaction_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the Transaction that was created to return the disputed funds to your account.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                examples: [
                  {
                    accepted_at: '2020-01-31T23:59:59Z',
                    card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                    transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                ],
              }),
            card_refund: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                card_settlement_transaction_id: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'The identifier for the Transaction this refunds, if any.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                type: z
                  .literal('card_refund')
                  .meta({
                    description:
                      "A constant representing the object's type. For this resource it will always be `card_refund`.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            card_route_refund: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                  }),
                merchant_acceptor_id: z.string().meta({ description: '' }),
                merchant_category_code: z.string().nullable().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().meta({ description: '' }),
                merchant_descriptor: z.string().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            card_route_settlement: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                  }),
                merchant_acceptor_id: z.string().meta({ description: '' }),
                merchant_category_code: z.string().nullable().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().nullable().meta({ description: '' }),
                merchant_descriptor: z.string().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            card_settlement: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                  }),
                merchant_category_code: z.string().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().meta({ description: '' }),
                merchant_name: z.string().nullable().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
                pending_transaction_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the Pending Transaction associated with this Transaction.',
                  }),
                presentment_amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's presentment currency.",
                  }),
                presentment_currency: z
                  .string()
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                  }),
                type: z
                  .literal('card_settlement')
                  .meta({
                    description:
                      "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            category: z
              .enum([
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
              ])
              .meta({
                description:
                  'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
              }),
            check_deposit_acceptance: z
              .object({
                account_number: z
                  .string()
                  .meta({ description: 'The account number printed on the check.' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                auxiliary_on_us: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                  }),
                check_deposit_id: z
                  .string()
                  .meta({ description: 'The ID of the Check Deposit that was accepted.' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                routing_number: z
                  .string()
                  .meta({ description: 'The routing number printed on the check.' }),
                serial_number: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            check_deposit_return: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                check_deposit_id: z
                  .string()
                  .meta({ description: 'The identifier of the Check Deposit that was returned.' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                return_reason: z
                  .enum([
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
                  ])
                  .meta({ description: '' }),
                returned_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                  }),
                transaction_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the transaction that reversed the original check deposit transaction.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            check_transfer_intention: z
              .object({
                address_city: z
                  .string()
                  .meta({ description: "The city of the check's destination." }),
                address_line1: z
                  .string()
                  .meta({ description: "The street address of the check's destination." }),
                address_line2: z
                  .string()
                  .nullable()
                  .meta({
                    description: "The second line of the address of the check's destination.",
                  }),
                address_state: z
                  .string()
                  .meta({ description: "The state of the check's destination." }),
                address_zip: z
                  .string()
                  .meta({ description: "The postal code of the check's destination." }),
                amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                  }),
                recipient_name: z
                  .string()
                  .meta({ description: 'The name that will be printed on the check.' }),
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Check Transfer with which this is associated.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            check_transfer_rejection: z
              .object({
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Check Transfer that led to this Transaction.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
              }),
            check_transfer_return: z
              .object({
                file_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'If available, a document with additional information about the return.',
                  }),
                transfer_id: z
                  .string()
                  .meta({ description: 'The identifier of the returned Check Transfer.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                examples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
              }),
            check_transfer_stop_payment_request: z
              .object({
                requested_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The time the stop-payment was requested.' }),
                transaction_id: z
                  .string()
                  .meta({
                    description: 'The transaction ID of the corresponding credit transaction.',
                  }),
                transfer_id: z
                  .string()
                  .meta({ description: 'The ID of the check transfer that was stopped.' }),
                type: z
                  .literal('check_transfer_stop_payment_request')
                  .meta({
                    description:
                      "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            dispute_resolution: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                disputed_transaction_id: z
                  .string()
                  .meta({ description: 'The identifier of the Transaction that was disputed.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                examples: [
                  {
                    amount: 100,
                    currency: 'USD',
                    disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                ],
              }),
            empyreal_cash_deposit: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                bag_id: z.string().meta({ description: '' }),
                deposit_date: z.iso.datetime({ offset: true }).meta({ description: '' }),
              })
              .nullable()
              .meta({
                description:
                  'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                examples: [{ amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' }],
              }),
            inbound_ach_transfer: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                originator_company_descriptive_date: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_discretionary_data: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_entry_description: z.string().meta({ description: '' }),
                originator_company_id: z.string().meta({ description: '' }),
                originator_company_name: z.string().meta({ description: '' }),
                receiver_id_number: z.string().nullable().meta({ description: '' }),
                receiver_name: z.string().nullable().meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_check: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                check_front_image_file_id: z.string().nullable().meta({ description: '' }),
                check_number: z.string().nullable().meta({ description: '' }),
                check_rear_image_file_id: z.string().nullable().meta({ description: '' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_international_ach_transfer: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                destination_country_code: z.string().meta({ description: '' }),
                destination_currency_code: z.string().meta({ description: '' }),
                foreign_exchange_indicator: z.string().meta({ description: '' }),
                foreign_exchange_reference: z.string().nullable().meta({ description: '' }),
                foreign_exchange_reference_indicator: z.string().meta({ description: '' }),
                foreign_payment_amount: z.int().meta({ description: '' }),
                foreign_trace_number: z.string().nullable().meta({ description: '' }),
                international_transaction_type_code: z.string().meta({ description: '' }),
                originating_currency_code: z.string().meta({ description: '' }),
                originating_depository_financial_institution_branch_country: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                originator_city: z.string().meta({ description: '' }),
                originator_company_entry_description: z.string().meta({ description: '' }),
                originator_country: z.string().meta({ description: '' }),
                originator_identification: z.string().meta({ description: '' }),
                originator_name: z.string().meta({ description: '' }),
                originator_postal_code: z.string().nullable().meta({ description: '' }),
                originator_state_or_province: z.string().nullable().meta({ description: '' }),
                originator_street_address: z.string().meta({ description: '' }),
                payment_related_information: z.string().nullable().meta({ description: '' }),
                payment_related_information2: z.string().nullable().meta({ description: '' }),
                receiver_city: z.string().meta({ description: '' }),
                receiver_country: z.string().meta({ description: '' }),
                receiver_identification_number: z.string().nullable().meta({ description: '' }),
                receiver_postal_code: z.string().nullable().meta({ description: '' }),
                receiver_state_or_province: z.string().nullable().meta({ description: '' }),
                receiver_street_address: z.string().meta({ description: '' }),
                receiving_company_or_individual_name: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_country: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_id: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_real_time_payments_transfer_confirmation: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                  }),
                creditor_name: z
                  .string()
                  .meta({
                    description:
                      'The name the sender of the transfer specified as the recipient of the transfer.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                  }),
                debtor_account_number: z
                  .string()
                  .meta({
                    description: 'The account number of the account that sent the transfer.',
                  }),
                debtor_name: z
                  .string()
                  .meta({ description: 'The name provided by the sender of the transfer.' }),
                debtor_routing_number: z
                  .string()
                  .meta({
                    description: 'The routing number of the account that sent the transfer.',
                  }),
                remittance_information: z
                  .string()
                  .nullable()
                  .meta({ description: 'Additional information included with the transfer.' }),
                transaction_identification: z
                  .string()
                  .meta({
                    description: 'The Real Time Payments network identification of the transfer',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_drawdown_payment: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                beneficiary_address_line1: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line2: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line3: z.string().nullable().meta({ description: '' }),
                beneficiary_name: z.string().nullable().meta({ description: '' }),
                beneficiary_reference: z.string().nullable().meta({ description: '' }),
                description: z.string().meta({ description: '' }),
                input_message_accountability_data: z.string().nullable().meta({ description: '' }),
                originator_address_line1: z.string().nullable().meta({ description: '' }),
                originator_address_line2: z.string().nullable().meta({ description: '' }),
                originator_address_line3: z.string().nullable().meta({ description: '' }),
                originator_name: z.string().nullable().meta({ description: '' }),
                originator_to_beneficiary_information: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_drawdown_payment_reversal: z
              .object({
                amount: z.int().meta({ description: 'The amount that was reversed.' }),
                description: z
                  .string()
                  .meta({ description: 'The description on the reversal message from Fedwire.' }),
                input_cycle_date: z.iso
                  .date()
                  .meta({ description: 'The Fedwire cycle date for the wire reversal.' }),
                input_message_accountability_data: z
                  .string()
                  .meta({ description: 'The Fedwire transaction identifier.' }),
                input_sequence_number: z
                  .string()
                  .meta({ description: 'The Fedwire sequence number.' }),
                input_source: z
                  .string()
                  .meta({ description: 'The Fedwire input source identifier.' }),
                previous_message_input_cycle_date: z.iso
                  .date()
                  .meta({
                    description: 'The Fedwire cycle date for the wire transfer that was reversed.',
                  }),
                previous_message_input_message_accountability_data: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                  }),
                previous_message_input_sequence_number: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                  }),
                previous_message_input_source: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_reversal: z
              .object({
                amount: z.int().meta({ description: 'The amount that was reversed.' }),
                description: z
                  .string()
                  .meta({ description: 'The description on the reversal message from Fedwire.' }),
                financial_institution_to_financial_institution_information: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Additional financial institution information included in the wire reversal.',
                  }),
                input_cycle_date: z.iso
                  .date()
                  .meta({ description: 'The Fedwire cycle date for the wire reversal.' }),
                input_message_accountability_data: z
                  .string()
                  .meta({ description: 'The Fedwire transaction identifier.' }),
                input_sequence_number: z
                  .string()
                  .meta({ description: 'The Fedwire sequence number.' }),
                input_source: z
                  .string()
                  .meta({ description: 'The Fedwire input source identifier.' }),
                previous_message_input_cycle_date: z.iso
                  .date()
                  .meta({
                    description: 'The Fedwire cycle date for the wire transfer that was reversed.',
                  }),
                previous_message_input_message_accountability_data: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                  }),
                previous_message_input_sequence_number: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                  }),
                previous_message_input_source: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                  }),
                receiver_financial_institution_information: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Information included in the wire reversal for the receiving financial institution.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_transfer: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                beneficiary_address_line1: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line2: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line3: z.string().nullable().meta({ description: '' }),
                beneficiary_name: z.string().nullable().meta({ description: '' }),
                beneficiary_reference: z.string().nullable().meta({ description: '' }),
                description: z.string().meta({ description: '' }),
                input_message_accountability_data: z.string().nullable().meta({ description: '' }),
                originator_address_line1: z.string().nullable().meta({ description: '' }),
                originator_address_line2: z.string().nullable().meta({ description: '' }),
                originator_address_line3: z.string().nullable().meta({ description: '' }),
                originator_name: z.string().nullable().meta({ description: '' }),
                originator_to_beneficiary_information: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line1: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line2: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line3: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line4: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            interest_payment: z
              .object({
                accrued_on_account_id: z
                  .string()
                  .nullable()
                  .meta({ description: 'The account on which the interest was accrued.' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                  }),
                period_end: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The end of the period for which this transaction paid interest.',
                  }),
                period_start: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The start of the period for which this transaction paid interest.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            internal_source: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                  }),
                reason: z
                  .enum([
                    'bank_migration',
                    'cashback',
                    'empyreal_adjustment',
                    'error',
                    'error_correction',
                    'fees',
                    'interest',
                    'sample_funds',
                    'sample_funds_return',
                  ])
                  .meta({ description: '' }),
              })
              .nullable()
              .meta({
                description:
                  'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
              }),
            sample_funds: z
              .object({
                originator: z.string().meta({ description: 'Where the sample funds came from.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                examples: [{ originator: 'dashboard' }],
              }),
            wire_drawdown_payment_intention: z
              .object({
                account_number: z.string().meta({ description: '' }),
                amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
                message_to_recipient: z.string().meta({ description: '' }),
                routing_number: z.string().meta({ description: '' }),
                transfer_id: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            wire_drawdown_payment_rejection: z
              .object({ transfer_id: z.string().meta({ description: '' }) })
              .nullable()
              .meta({
                description:
                  'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
              }),
            wire_transfer_intention: z
              .object({
                account_number: z.string().meta({ description: 'The destination account number.' }),
                amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
                message_to_recipient: z
                  .string()
                  .meta({
                    description: "The message that will show on the recipient's bank statement.",
                  }),
                routing_number: z
                  .string()
                  .meta({
                    description:
                      "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                  }),
                transfer_id: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            wire_transfer_rejection: z
              .object({ transfer_id: z.string().meta({ description: '' }) })
              .nullable()
              .meta({
                description:
                  'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
              }),
          })
          .meta({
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
          }),
        type: z
          .literal('transaction')
          .meta({
            description:
              "A constant representing the object's type. For this resource it will always be `transaction`.",
          }),
      })
      .nullable()
      .meta({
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
      }),
    type: z
      .literal('inbound_ach_transfer_simulation_result')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_simulation_result`.",
      }),
  })
  .meta({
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
  })

export type InboundAchTransferSimulationResult = z.infer<
  typeof InboundAchTransferSimulationResultSchema
>

export const InboundCardAuthorizationSimulationResultSchema = z
  .object({
    declined_transaction: z
      .object({
        account_id: z
          .string()
          .meta({
            description: 'The identifier for the Account the Declined Transaction belongs to.',
          }),
        amount: z
          .int()
          .meta({
            description:
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
        currency: z
          .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
          .meta({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
          }),
        description: z
          .string()
          .meta({ description: 'This is the description the vendor provides.' }),
        id: z.string().meta({ description: 'The Declined Transaction identifier.' }),
        route_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
          }),
        route_type: z
          .string()
          .nullable()
          .meta({ description: 'The type of the route this Declined Transaction came through.' }),
        source: z
          .object({
            ach_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                originator_company_descriptive_date: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_discretionary_data: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_id: z.string().meta({ description: '' }),
                originator_company_name: z.string().meta({ description: '' }),
                reason: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the ACH transfer was declined.' }),
                receiver_id_number: z.string().nullable().meta({ description: '' }),
                receiver_name: z.string().nullable().meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            card_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                  }),
                digital_wallet_token_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                  }),
                merchant_acceptor_id: z
                  .string()
                  .meta({
                    description:
                      'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                  }),
                merchant_category_code: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                  }),
                merchant_city: z
                  .string()
                  .nullable()
                  .meta({ description: 'The city the merchant resides in.' }),
                merchant_country: z
                  .string()
                  .nullable()
                  .meta({ description: 'The country the merchant resides in.' }),
                merchant_descriptor: z
                  .string()
                  .meta({
                    description:
                      'The merchant descriptor of the merchant the card is transacting with.',
                  }),
                merchant_state: z
                  .string()
                  .nullable()
                  .meta({ description: 'The state the merchant resides in.' }),
                network: z
                  .literal('visa')
                  .meta({
                    description: 'The payment network used to process this card authorization',
                  }),
                network_details: z
                  .object({
                    visa: z
                      .object({
                        electronic_commerce_indicator: z
                          .enum([
                            'mail_phone_order',
                            'recurring',
                            'installment',
                            'unknown_mail_phone_order',
                            'secure_electronic_commerce',
                            'non_authenticated_security_transaction_at_3ds_capable_merchant',
                            'non_authenticated_security_transaction',
                            'non_secure_transaction',
                          ])
                          .nullable()
                          .meta({
                            description:
                              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                          }),
                        point_of_service_entry_mode: z
                          .enum([
                            'manual',
                            'magnetic_stripe_no_cvv',
                            'optical_code',
                            'integrated_circuit_card',
                            'contactless',
                            'credential_on_file',
                            'magnetic_stripe',
                            'contactless_magnetic_stripe',
                            'integrated_circuit_card_no_cvv',
                          ])
                          .nullable()
                          .meta({
                            description:
                              "The method used to enter the cardholder's primary account number and card expiration date",
                          }),
                      })
                      .meta({ description: 'Fields specific to the `visa` network' }),
                  })
                  .meta({ description: 'Fields specific to the `network`' }),
                real_time_decision_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                  }),
                reason: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the transaction was declined.' }),
              })
              .nullable()
              .meta({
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
              }),
            card_route_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                  }),
                merchant_acceptor_id: z.string().meta({ description: '' }),
                merchant_category_code: z.string().nullable().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().meta({ description: '' }),
                merchant_descriptor: z.string().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            category: z
              .enum([
                'ach_decline',
                'card_decline',
                'check_decline',
                'inbound_real_time_payments_transfer_decline',
                'international_ach_decline',
                'card_route_decline',
                'other',
              ])
              .meta({
                description:
                  'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
              }),
            check_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                auxiliary_on_us: z.string().nullable().meta({ description: '' }),
                reason: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the check was declined.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                examples: [
                  { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
                ],
              }),
            inbound_real_time_payments_transfer_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                creditor_name: z
                  .string()
                  .meta({
                    description:
                      'The name the sender of the transfer specified as the recipient of the transfer.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                  }),
                debtor_account_number: z
                  .string()
                  .meta({
                    description: 'The account number of the account that sent the transfer.',
                  }),
                debtor_name: z
                  .string()
                  .meta({ description: 'The name provided by the sender of the transfer.' }),
                debtor_routing_number: z
                  .string()
                  .meta({
                    description: 'The routing number of the account that sent the transfer.',
                  }),
                reason: z
                  .enum([
                    'account_number_canceled',
                    'account_number_disabled',
                    'group_locked',
                    'entity_not_active',
                    'real_time_payments_not_enabled',
                  ])
                  .meta({ description: 'Why the transfer was declined.' }),
                remittance_information: z
                  .string()
                  .nullable()
                  .meta({ description: 'Additional information included with the transfer.' }),
                transaction_identification: z
                  .string()
                  .meta({
                    description:
                      'The Real Time Payments network identification of the declined transfer.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            international_ach_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                destination_country_code: z.string().meta({ description: '' }),
                destination_currency_code: z.string().meta({ description: '' }),
                foreign_exchange_indicator: z.string().meta({ description: '' }),
                foreign_exchange_reference: z.string().nullable().meta({ description: '' }),
                foreign_exchange_reference_indicator: z.string().meta({ description: '' }),
                foreign_payment_amount: z.int().meta({ description: '' }),
                foreign_trace_number: z.string().nullable().meta({ description: '' }),
                international_transaction_type_code: z.string().meta({ description: '' }),
                originating_currency_code: z.string().meta({ description: '' }),
                originating_depository_financial_institution_branch_country: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                originator_city: z.string().meta({ description: '' }),
                originator_company_entry_description: z.string().meta({ description: '' }),
                originator_country: z.string().meta({ description: '' }),
                originator_identification: z.string().meta({ description: '' }),
                originator_name: z.string().meta({ description: '' }),
                originator_postal_code: z.string().nullable().meta({ description: '' }),
                originator_state_or_province: z.string().nullable().meta({ description: '' }),
                originator_street_address: z.string().meta({ description: '' }),
                payment_related_information: z.string().nullable().meta({ description: '' }),
                payment_related_information2: z.string().nullable().meta({ description: '' }),
                receiver_city: z.string().meta({ description: '' }),
                receiver_country: z.string().meta({ description: '' }),
                receiver_identification_number: z.string().nullable().meta({ description: '' }),
                receiver_postal_code: z.string().nullable().meta({ description: '' }),
                receiver_state_or_province: z.string().nullable().meta({ description: '' }),
                receiver_street_address: z.string().meta({ description: '' }),
                receiving_company_or_individual_name: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_country: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_id: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
          })
          .meta({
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
          }),
        type: z
          .literal('declined_transaction')
          .meta({
            description:
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
          }),
      })
      .nullable()
      .meta({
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
      }),
    pending_transaction: z
      .object({
        account_id: z
          .string()
          .meta({
            description: 'The identifier for the account this Pending Transaction belongs to.',
          }),
        amount: z
          .int()
          .meta({
            description:
              'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
          }),
        currency: z
          .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
          .meta({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
          }),
        description: z
          .string()
          .meta({
            description:
              'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
          }),
        id: z.string().meta({ description: 'The Pending Transaction identifier.' }),
        route_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
          }),
        route_type: z
          .string()
          .nullable()
          .meta({ description: 'The type of the route this Pending Transaction came through.' }),
        source: z
          .object({
            account_transfer_instruction: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                  }),
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Account Transfer that led to this Pending Transaction.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
                examples: [
                  {
                    amount: 100,
                    currency: 'USD',
                    transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
                  },
                ],
              }),
            ach_transfer_instruction: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the ACH Transfer that led to this Pending Transaction.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
                examples: [{ amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' }],
              }),
            card_authorization: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                digital_wallet_token_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                  }),
                merchant_acceptor_id: z
                  .string()
                  .meta({
                    description:
                      'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                  }),
                merchant_category_code: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                  }),
                merchant_city: z
                  .string()
                  .nullable()
                  .meta({ description: 'The city the merchant resides in.' }),
                merchant_country: z
                  .string()
                  .nullable()
                  .meta({ description: 'The country the merchant resides in.' }),
                merchant_descriptor: z
                  .string()
                  .meta({
                    description:
                      'The merchant descriptor of the merchant the card is transacting with.',
                  }),
                network: z
                  .literal('visa')
                  .meta({
                    description: 'The payment network used to process this card authorization',
                  }),
                network_details: z
                  .object({
                    visa: z
                      .object({
                        electronic_commerce_indicator: z
                          .enum([
                            'mail_phone_order',
                            'recurring',
                            'installment',
                            'unknown_mail_phone_order',
                            'secure_electronic_commerce',
                            'non_authenticated_security_transaction_at_3ds_capable_merchant',
                            'non_authenticated_security_transaction',
                            'non_secure_transaction',
                          ])
                          .nullable()
                          .meta({
                            description:
                              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                          }),
                        point_of_service_entry_mode: z
                          .enum([
                            'manual',
                            'magnetic_stripe_no_cvv',
                            'optical_code',
                            'integrated_circuit_card',
                            'contactless',
                            'credential_on_file',
                            'magnetic_stripe',
                            'contactless_magnetic_stripe',
                            'integrated_circuit_card_no_cvv',
                          ])
                          .nullable()
                          .meta({
                            description:
                              "The method used to enter the cardholder's primary account number and card expiration date",
                          }),
                      })
                      .meta({ description: 'Fields specific to the `visa` network' }),
                  })
                  .meta({ description: 'Fields specific to the `network`' }),
                real_time_decision_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            card_route_authorization: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                merchant_acceptor_id: z.string().meta({ description: '' }),
                merchant_category_code: z.string().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().meta({ description: '' }),
                merchant_descriptor: z.string().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            category: z
              .enum([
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
              ])
              .meta({
                description:
                  'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
              }),
            check_deposit_instruction: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                back_image_file_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the File containing the image of the back of the check that was deposited.',
                  }),
                check_deposit_id: z
                  .string()
                  .nullable()
                  .meta({ description: 'The identifier of the Check Deposit.' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                front_image_file_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the File containing the image of the front of the check that was deposited.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            check_transfer_instruction: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                  }),
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Check Transfer that led to this Pending Transaction.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
                examples: [
                  {
                    amount: 100,
                    currency: 'USD',
                    transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5',
                  },
                ],
              }),
            inbound_funds_hold: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
                  }),
                automatically_releases_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
                  }),
                held_transaction_id: z
                  .string()
                  .nullable()
                  .meta({ description: 'The ID of the Transaction for which funds were held.' }),
                released_at: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the hold was released (if it has been released).' }),
                status: z
                  .enum(['held', 'complete'])
                  .meta({ description: 'The status of the hold.' }),
              })
              .nullable()
              .meta({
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
              }),
            wire_drawdown_payment_instruction: z
              .object({
                account_number: z.string().meta({ description: '' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                message_to_recipient: z.string().meta({ description: '' }),
                routing_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            wire_transfer_instruction: z
              .object({
                account_number: z.string().meta({ description: '' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                message_to_recipient: z.string().meta({ description: '' }),
                routing_number: z.string().meta({ description: '' }),
                transfer_id: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
          })
          .meta({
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
          }),
        status: z
          .enum(['pending', 'complete'])
          .meta({
            description:
              'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
          }),
        type: z
          .literal('pending_transaction')
          .meta({
            description:
              "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
          }),
      })
      .nullable()
      .meta({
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
      }),
    type: z
      .literal('inbound_card_authorization_simulation_result')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `inbound_card_authorization_simulation_result`.",
      }),
  })
  .meta({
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
  })

export type InboundCardAuthorizationSimulationResult = z.infer<
  typeof InboundCardAuthorizationSimulationResultSchema
>

export const InboundDigitalWalletTokenRequestSimulationResultSchema = z
  .object({
    decline_reason: z
      .enum(['card_not_active', 'no_verification_method', 'webhook_timed_out', 'webhook_declined'])
      .nullable()
      .meta({
        description:
          'If the simulated tokenization attempt was declined, this field contains details as to why.',
      }),
    digital_wallet_token_id: z
      .string()
      .nullable()
      .meta({
        description:
          'If the simulated tokenization attempt was accepted, this field contains the id of the Digital Wallet Token that was created.',
      }),
    type: z
      .literal('inbound_digital_wallet_token_request_simulation_result')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `inbound_digital_wallet_token_request_simulation_result`.",
      }),
  })
  .meta({
    description: 'The results of a Digital Wallet Token simulation.',
    examples: [
      {
        decline_reason: null,
        digital_wallet_token_id: 'digital_wallet_token_izi62go3h51p369jrie0',
        type: 'inbound_digital_wallet_token_request_simulation_result',
      },
    ],
  })

export type InboundDigitalWalletTokenRequestSimulationResult = z.infer<
  typeof InboundDigitalWalletTokenRequestSimulationResultSchema
>

export const InboundRealTimePaymentsTransferSimulationResultSchema = z
  .object({
    declined_transaction: z
      .object({
        account_id: z
          .string()
          .meta({
            description: 'The identifier for the Account the Declined Transaction belongs to.',
          }),
        amount: z
          .int()
          .meta({
            description:
              'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
        currency: z
          .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
          .meta({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
          }),
        description: z
          .string()
          .meta({ description: 'This is the description the vendor provides.' }),
        id: z.string().meta({ description: 'The Declined Transaction identifier.' }),
        route_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
          }),
        route_type: z
          .string()
          .nullable()
          .meta({ description: 'The type of the route this Declined Transaction came through.' }),
        source: z
          .object({
            ach_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                originator_company_descriptive_date: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_discretionary_data: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_id: z.string().meta({ description: '' }),
                originator_company_name: z.string().meta({ description: '' }),
                reason: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the ACH transfer was declined.' }),
                receiver_id_number: z.string().nullable().meta({ description: '' }),
                receiver_name: z.string().nullable().meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            card_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                  }),
                digital_wallet_token_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
                  }),
                merchant_acceptor_id: z
                  .string()
                  .meta({
                    description:
                      'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
                  }),
                merchant_category_code: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
                  }),
                merchant_city: z
                  .string()
                  .nullable()
                  .meta({ description: 'The city the merchant resides in.' }),
                merchant_country: z
                  .string()
                  .nullable()
                  .meta({ description: 'The country the merchant resides in.' }),
                merchant_descriptor: z
                  .string()
                  .meta({
                    description:
                      'The merchant descriptor of the merchant the card is transacting with.',
                  }),
                merchant_state: z
                  .string()
                  .nullable()
                  .meta({ description: 'The state the merchant resides in.' }),
                network: z
                  .literal('visa')
                  .meta({
                    description: 'The payment network used to process this card authorization',
                  }),
                network_details: z
                  .object({
                    visa: z
                      .object({
                        electronic_commerce_indicator: z
                          .enum([
                            'mail_phone_order',
                            'recurring',
                            'installment',
                            'unknown_mail_phone_order',
                            'secure_electronic_commerce',
                            'non_authenticated_security_transaction_at_3ds_capable_merchant',
                            'non_authenticated_security_transaction',
                            'non_secure_transaction',
                          ])
                          .nullable()
                          .meta({
                            description:
                              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                          }),
                        point_of_service_entry_mode: z
                          .enum([
                            'manual',
                            'magnetic_stripe_no_cvv',
                            'optical_code',
                            'integrated_circuit_card',
                            'contactless',
                            'credential_on_file',
                            'magnetic_stripe',
                            'contactless_magnetic_stripe',
                            'integrated_circuit_card_no_cvv',
                          ])
                          .nullable()
                          .meta({
                            description:
                              "The method used to enter the cardholder's primary account number and card expiration date",
                          }),
                      })
                      .meta({ description: 'Fields specific to the `visa` network' }),
                  })
                  .meta({ description: 'Fields specific to the `network`' }),
                real_time_decision_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
                  }),
                reason: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the transaction was declined.' }),
              })
              .nullable()
              .meta({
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
              }),
            card_route_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                  }),
                merchant_acceptor_id: z.string().meta({ description: '' }),
                merchant_category_code: z.string().nullable().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().meta({ description: '' }),
                merchant_descriptor: z.string().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            category: z
              .enum([
                'ach_decline',
                'card_decline',
                'check_decline',
                'inbound_real_time_payments_transfer_decline',
                'international_ach_decline',
                'card_route_decline',
                'other',
              ])
              .meta({
                description:
                  'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
              }),
            check_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                auxiliary_on_us: z.string().nullable().meta({ description: '' }),
                reason: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the check was declined.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
                examples: [
                  { amount: -1000, auxiliary_on_us: '99999', reason: 'insufficient_funds' },
                ],
              }),
            inbound_real_time_payments_transfer_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                creditor_name: z
                  .string()
                  .meta({
                    description:
                      'The name the sender of the transfer specified as the recipient of the transfer.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                  }),
                debtor_account_number: z
                  .string()
                  .meta({
                    description: 'The account number of the account that sent the transfer.',
                  }),
                debtor_name: z
                  .string()
                  .meta({ description: 'The name provided by the sender of the transfer.' }),
                debtor_routing_number: z
                  .string()
                  .meta({
                    description: 'The routing number of the account that sent the transfer.',
                  }),
                reason: z
                  .enum([
                    'account_number_canceled',
                    'account_number_disabled',
                    'group_locked',
                    'entity_not_active',
                    'real_time_payments_not_enabled',
                  ])
                  .meta({ description: 'Why the transfer was declined.' }),
                remittance_information: z
                  .string()
                  .nullable()
                  .meta({ description: 'Additional information included with the transfer.' }),
                transaction_identification: z
                  .string()
                  .meta({
                    description:
                      'The Real Time Payments network identification of the declined transfer.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            international_ach_decline: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                destination_country_code: z.string().meta({ description: '' }),
                destination_currency_code: z.string().meta({ description: '' }),
                foreign_exchange_indicator: z.string().meta({ description: '' }),
                foreign_exchange_reference: z.string().nullable().meta({ description: '' }),
                foreign_exchange_reference_indicator: z.string().meta({ description: '' }),
                foreign_payment_amount: z.int().meta({ description: '' }),
                foreign_trace_number: z.string().nullable().meta({ description: '' }),
                international_transaction_type_code: z.string().meta({ description: '' }),
                originating_currency_code: z.string().meta({ description: '' }),
                originating_depository_financial_institution_branch_country: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                originator_city: z.string().meta({ description: '' }),
                originator_company_entry_description: z.string().meta({ description: '' }),
                originator_country: z.string().meta({ description: '' }),
                originator_identification: z.string().meta({ description: '' }),
                originator_name: z.string().meta({ description: '' }),
                originator_postal_code: z.string().nullable().meta({ description: '' }),
                originator_state_or_province: z.string().nullable().meta({ description: '' }),
                originator_street_address: z.string().meta({ description: '' }),
                payment_related_information: z.string().nullable().meta({ description: '' }),
                payment_related_information2: z.string().nullable().meta({ description: '' }),
                receiver_city: z.string().meta({ description: '' }),
                receiver_country: z.string().meta({ description: '' }),
                receiver_identification_number: z.string().nullable().meta({ description: '' }),
                receiver_postal_code: z.string().nullable().meta({ description: '' }),
                receiver_state_or_province: z.string().nullable().meta({ description: '' }),
                receiver_street_address: z.string().meta({ description: '' }),
                receiving_company_or_individual_name: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_country: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_id: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
          })
          .meta({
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
          }),
        type: z
          .literal('declined_transaction')
          .meta({
            description:
              "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
          }),
      })
      .nullable()
      .meta({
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
      }),
    transaction: z
      .object({
        account_id: z
          .string()
          .meta({ description: 'The identifier for the Account the Transaction belongs to.' }),
        amount: z
          .int()
          .meta({
            description:
              'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
        currency: z
          .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
          .meta({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
          }),
        description: z
          .string()
          .meta({
            description:
              'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
          }),
        id: z.string().meta({ description: 'The Transaction identifier.' }),
        route_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
          }),
        route_type: z
          .string()
          .nullable()
          .meta({ description: 'The type of the route this Transaction came through.' }),
        source: z
          .object({
            account_transfer_intention: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                  }),
                description: z
                  .string()
                  .meta({ description: 'The description you chose to give the transfer.' }),
                destination_account_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Account to where the Account Transfer was sent.',
                  }),
                source_account_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Account from where the Account Transfer was sent.',
                  }),
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Account Transfer that led to this Pending Transaction.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            ach_check_conversion: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                file_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the File containing an image of the returned check.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
              }),
            ach_check_conversion_return: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                return_reason_code: z
                  .string()
                  .meta({ description: 'Why the transfer was returned.' }),
              })
              .nullable()
              .meta({
                description:
                  'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                examples: [{ amount: 100, return_reason_code: '' }],
              }),
            ach_transfer_intention: z
              .object({
                account_number: z.string().meta({ description: '' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                routing_number: z.string().meta({ description: '' }),
                statement_descriptor: z.string().meta({ description: '' }),
                transfer_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the ACH Transfer that led to this Transaction.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            ach_transfer_rejection: z
              .object({
                transfer_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the ACH Transfer that led to this Transaction.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
              }),
            ach_transfer_return: z
              .object({
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                  }),
                return_reason_code: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the ACH Transfer was returned.' }),
                transaction_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the Tranasaction associated with this return.',
                  }),
                transfer_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the ACH Transfer associated with this return.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            card_dispute_acceptance: z
              .object({
                accepted_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                  }),
                card_dispute_id: z
                  .string()
                  .meta({ description: 'The identifier of the Card Dispute that was accepted.' }),
                transaction_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the Transaction that was created to return the disputed funds to your account.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                examples: [
                  {
                    accepted_at: '2020-01-31T23:59:59Z',
                    card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                    transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                ],
              }),
            card_refund: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                card_settlement_transaction_id: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'The identifier for the Transaction this refunds, if any.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                type: z
                  .literal('card_refund')
                  .meta({
                    description:
                      "A constant representing the object's type. For this resource it will always be `card_refund`.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            card_route_refund: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                  }),
                merchant_acceptor_id: z.string().meta({ description: '' }),
                merchant_category_code: z.string().nullable().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().meta({ description: '' }),
                merchant_descriptor: z.string().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            card_route_settlement: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                  }),
                merchant_acceptor_id: z.string().meta({ description: '' }),
                merchant_category_code: z.string().nullable().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().nullable().meta({ description: '' }),
                merchant_descriptor: z.string().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            card_settlement: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                  }),
                merchant_category_code: z.string().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().meta({ description: '' }),
                merchant_name: z.string().nullable().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
                pending_transaction_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the Pending Transaction associated with this Transaction.',
                  }),
                presentment_amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's presentment currency.",
                  }),
                presentment_currency: z
                  .string()
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                  }),
                type: z
                  .literal('card_settlement')
                  .meta({
                    description:
                      "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            category: z
              .enum([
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
              ])
              .meta({
                description:
                  'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
              }),
            check_deposit_acceptance: z
              .object({
                account_number: z
                  .string()
                  .meta({ description: 'The account number printed on the check.' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                auxiliary_on_us: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                  }),
                check_deposit_id: z
                  .string()
                  .meta({ description: 'The ID of the Check Deposit that was accepted.' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                routing_number: z
                  .string()
                  .meta({ description: 'The routing number printed on the check.' }),
                serial_number: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            check_deposit_return: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                check_deposit_id: z
                  .string()
                  .meta({ description: 'The identifier of the Check Deposit that was returned.' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                return_reason: z
                  .enum([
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
                  ])
                  .meta({ description: '' }),
                returned_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                  }),
                transaction_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the transaction that reversed the original check deposit transaction.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            check_transfer_intention: z
              .object({
                address_city: z
                  .string()
                  .meta({ description: "The city of the check's destination." }),
                address_line1: z
                  .string()
                  .meta({ description: "The street address of the check's destination." }),
                address_line2: z
                  .string()
                  .nullable()
                  .meta({
                    description: "The second line of the address of the check's destination.",
                  }),
                address_state: z
                  .string()
                  .meta({ description: "The state of the check's destination." }),
                address_zip: z
                  .string()
                  .meta({ description: "The postal code of the check's destination." }),
                amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                  }),
                recipient_name: z
                  .string()
                  .meta({ description: 'The name that will be printed on the check.' }),
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Check Transfer with which this is associated.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            check_transfer_rejection: z
              .object({
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Check Transfer that led to this Transaction.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
              }),
            check_transfer_return: z
              .object({
                file_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'If available, a document with additional information about the return.',
                  }),
                transfer_id: z
                  .string()
                  .meta({ description: 'The identifier of the returned Check Transfer.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                examples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
              }),
            check_transfer_stop_payment_request: z
              .object({
                requested_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The time the stop-payment was requested.' }),
                transaction_id: z
                  .string()
                  .meta({
                    description: 'The transaction ID of the corresponding credit transaction.',
                  }),
                transfer_id: z
                  .string()
                  .meta({ description: 'The ID of the check transfer that was stopped.' }),
                type: z
                  .literal('check_transfer_stop_payment_request')
                  .meta({
                    description:
                      "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            dispute_resolution: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                disputed_transaction_id: z
                  .string()
                  .meta({ description: 'The identifier of the Transaction that was disputed.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                examples: [
                  {
                    amount: 100,
                    currency: 'USD',
                    disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                ],
              }),
            empyreal_cash_deposit: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                bag_id: z.string().meta({ description: '' }),
                deposit_date: z.iso.datetime({ offset: true }).meta({ description: '' }),
              })
              .nullable()
              .meta({
                description:
                  'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                examples: [{ amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' }],
              }),
            inbound_ach_transfer: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                originator_company_descriptive_date: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_discretionary_data: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_entry_description: z.string().meta({ description: '' }),
                originator_company_id: z.string().meta({ description: '' }),
                originator_company_name: z.string().meta({ description: '' }),
                receiver_id_number: z.string().nullable().meta({ description: '' }),
                receiver_name: z.string().nullable().meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_check: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                check_front_image_file_id: z.string().nullable().meta({ description: '' }),
                check_number: z.string().nullable().meta({ description: '' }),
                check_rear_image_file_id: z.string().nullable().meta({ description: '' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_international_ach_transfer: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                destination_country_code: z.string().meta({ description: '' }),
                destination_currency_code: z.string().meta({ description: '' }),
                foreign_exchange_indicator: z.string().meta({ description: '' }),
                foreign_exchange_reference: z.string().nullable().meta({ description: '' }),
                foreign_exchange_reference_indicator: z.string().meta({ description: '' }),
                foreign_payment_amount: z.int().meta({ description: '' }),
                foreign_trace_number: z.string().nullable().meta({ description: '' }),
                international_transaction_type_code: z.string().meta({ description: '' }),
                originating_currency_code: z.string().meta({ description: '' }),
                originating_depository_financial_institution_branch_country: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                originator_city: z.string().meta({ description: '' }),
                originator_company_entry_description: z.string().meta({ description: '' }),
                originator_country: z.string().meta({ description: '' }),
                originator_identification: z.string().meta({ description: '' }),
                originator_name: z.string().meta({ description: '' }),
                originator_postal_code: z.string().nullable().meta({ description: '' }),
                originator_state_or_province: z.string().nullable().meta({ description: '' }),
                originator_street_address: z.string().meta({ description: '' }),
                payment_related_information: z.string().nullable().meta({ description: '' }),
                payment_related_information2: z.string().nullable().meta({ description: '' }),
                receiver_city: z.string().meta({ description: '' }),
                receiver_country: z.string().meta({ description: '' }),
                receiver_identification_number: z.string().nullable().meta({ description: '' }),
                receiver_postal_code: z.string().nullable().meta({ description: '' }),
                receiver_state_or_province: z.string().nullable().meta({ description: '' }),
                receiver_street_address: z.string().meta({ description: '' }),
                receiving_company_or_individual_name: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_country: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_id: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_real_time_payments_transfer_confirmation: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                  }),
                creditor_name: z
                  .string()
                  .meta({
                    description:
                      'The name the sender of the transfer specified as the recipient of the transfer.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                  }),
                debtor_account_number: z
                  .string()
                  .meta({
                    description: 'The account number of the account that sent the transfer.',
                  }),
                debtor_name: z
                  .string()
                  .meta({ description: 'The name provided by the sender of the transfer.' }),
                debtor_routing_number: z
                  .string()
                  .meta({
                    description: 'The routing number of the account that sent the transfer.',
                  }),
                remittance_information: z
                  .string()
                  .nullable()
                  .meta({ description: 'Additional information included with the transfer.' }),
                transaction_identification: z
                  .string()
                  .meta({
                    description: 'The Real Time Payments network identification of the transfer',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_drawdown_payment: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                beneficiary_address_line1: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line2: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line3: z.string().nullable().meta({ description: '' }),
                beneficiary_name: z.string().nullable().meta({ description: '' }),
                beneficiary_reference: z.string().nullable().meta({ description: '' }),
                description: z.string().meta({ description: '' }),
                input_message_accountability_data: z.string().nullable().meta({ description: '' }),
                originator_address_line1: z.string().nullable().meta({ description: '' }),
                originator_address_line2: z.string().nullable().meta({ description: '' }),
                originator_address_line3: z.string().nullable().meta({ description: '' }),
                originator_name: z.string().nullable().meta({ description: '' }),
                originator_to_beneficiary_information: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_drawdown_payment_reversal: z
              .object({
                amount: z.int().meta({ description: 'The amount that was reversed.' }),
                description: z
                  .string()
                  .meta({ description: 'The description on the reversal message from Fedwire.' }),
                input_cycle_date: z.iso
                  .date()
                  .meta({ description: 'The Fedwire cycle date for the wire reversal.' }),
                input_message_accountability_data: z
                  .string()
                  .meta({ description: 'The Fedwire transaction identifier.' }),
                input_sequence_number: z
                  .string()
                  .meta({ description: 'The Fedwire sequence number.' }),
                input_source: z
                  .string()
                  .meta({ description: 'The Fedwire input source identifier.' }),
                previous_message_input_cycle_date: z.iso
                  .date()
                  .meta({
                    description: 'The Fedwire cycle date for the wire transfer that was reversed.',
                  }),
                previous_message_input_message_accountability_data: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                  }),
                previous_message_input_sequence_number: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                  }),
                previous_message_input_source: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_reversal: z
              .object({
                amount: z.int().meta({ description: 'The amount that was reversed.' }),
                description: z
                  .string()
                  .meta({ description: 'The description on the reversal message from Fedwire.' }),
                financial_institution_to_financial_institution_information: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Additional financial institution information included in the wire reversal.',
                  }),
                input_cycle_date: z.iso
                  .date()
                  .meta({ description: 'The Fedwire cycle date for the wire reversal.' }),
                input_message_accountability_data: z
                  .string()
                  .meta({ description: 'The Fedwire transaction identifier.' }),
                input_sequence_number: z
                  .string()
                  .meta({ description: 'The Fedwire sequence number.' }),
                input_source: z
                  .string()
                  .meta({ description: 'The Fedwire input source identifier.' }),
                previous_message_input_cycle_date: z.iso
                  .date()
                  .meta({
                    description: 'The Fedwire cycle date for the wire transfer that was reversed.',
                  }),
                previous_message_input_message_accountability_data: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                  }),
                previous_message_input_sequence_number: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                  }),
                previous_message_input_source: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                  }),
                receiver_financial_institution_information: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Information included in the wire reversal for the receiving financial institution.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_transfer: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                beneficiary_address_line1: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line2: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line3: z.string().nullable().meta({ description: '' }),
                beneficiary_name: z.string().nullable().meta({ description: '' }),
                beneficiary_reference: z.string().nullable().meta({ description: '' }),
                description: z.string().meta({ description: '' }),
                input_message_accountability_data: z.string().nullable().meta({ description: '' }),
                originator_address_line1: z.string().nullable().meta({ description: '' }),
                originator_address_line2: z.string().nullable().meta({ description: '' }),
                originator_address_line3: z.string().nullable().meta({ description: '' }),
                originator_name: z.string().nullable().meta({ description: '' }),
                originator_to_beneficiary_information: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line1: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line2: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line3: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line4: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            interest_payment: z
              .object({
                accrued_on_account_id: z
                  .string()
                  .nullable()
                  .meta({ description: 'The account on which the interest was accrued.' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                  }),
                period_end: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The end of the period for which this transaction paid interest.',
                  }),
                period_start: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The start of the period for which this transaction paid interest.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            internal_source: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                  }),
                reason: z
                  .enum([
                    'bank_migration',
                    'cashback',
                    'empyreal_adjustment',
                    'error',
                    'error_correction',
                    'fees',
                    'interest',
                    'sample_funds',
                    'sample_funds_return',
                  ])
                  .meta({ description: '' }),
              })
              .nullable()
              .meta({
                description:
                  'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
              }),
            sample_funds: z
              .object({
                originator: z.string().meta({ description: 'Where the sample funds came from.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                examples: [{ originator: 'dashboard' }],
              }),
            wire_drawdown_payment_intention: z
              .object({
                account_number: z.string().meta({ description: '' }),
                amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
                message_to_recipient: z.string().meta({ description: '' }),
                routing_number: z.string().meta({ description: '' }),
                transfer_id: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            wire_drawdown_payment_rejection: z
              .object({ transfer_id: z.string().meta({ description: '' }) })
              .nullable()
              .meta({
                description:
                  'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
              }),
            wire_transfer_intention: z
              .object({
                account_number: z.string().meta({ description: 'The destination account number.' }),
                amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
                message_to_recipient: z
                  .string()
                  .meta({
                    description: "The message that will show on the recipient's bank statement.",
                  }),
                routing_number: z
                  .string()
                  .meta({
                    description:
                      "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                  }),
                transfer_id: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            wire_transfer_rejection: z
              .object({ transfer_id: z.string().meta({ description: '' }) })
              .nullable()
              .meta({
                description:
                  'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
              }),
          })
          .meta({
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
          }),
        type: z
          .literal('transaction')
          .meta({
            description:
              "A constant representing the object's type. For this resource it will always be `transaction`.",
          }),
      })
      .nullable()
      .meta({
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
      }),
    type: z
      .literal('inbound_real_time_payments_transfer_simulation_result')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `inbound_real_time_payments_transfer_simulation_result`.",
      }),
  })
  .meta({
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
  })

export type InboundRealTimePaymentsTransferSimulationResult = z.infer<
  typeof InboundRealTimePaymentsTransferSimulationResultSchema
>

export const InboundWireDrawdownRequestSchema = z
  .object({
    amount: z.int().meta({ description: 'The amount being requested in cents.' }),
    beneficiary_account_number: z
      .string()
      .meta({ description: "The drawdown request's beneficiary's account number." }),
    beneficiary_address_line1: z
      .string()
      .nullable()
      .meta({ description: "Line 1 of the drawdown request's beneficiary's address." }),
    beneficiary_address_line2: z
      .string()
      .nullable()
      .meta({ description: "Line 2 of the drawdown request's beneficiary's address." }),
    beneficiary_address_line3: z
      .string()
      .nullable()
      .meta({ description: "Line 3 of the drawdown request's beneficiary's address." }),
    beneficiary_name: z
      .string()
      .nullable()
      .meta({ description: "The drawdown request's beneficiary's name." }),
    beneficiary_routing_number: z
      .string()
      .meta({ description: "The drawdown request's beneficiary's routing number." }),
    currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
      }),
    id: z.string().meta({ description: 'The Wire drawdown request identifier.' }),
    message_to_recipient: z
      .string()
      .nullable()
      .meta({ description: "A message from the drawdown request's originator." }),
    originator_account_number: z
      .string()
      .meta({ description: "The drawdown request's originator's account number." }),
    originator_address_line1: z
      .string()
      .nullable()
      .meta({ description: "Line 1 of the drawdown request's originator's address." }),
    originator_address_line2: z
      .string()
      .nullable()
      .meta({ description: "Line 2 of the drawdown request's originator's address." }),
    originator_address_line3: z
      .string()
      .nullable()
      .meta({ description: "Line 3 of the drawdown request's originator's address." }),
    originator_name: z
      .string()
      .nullable()
      .meta({ description: "The drawdown request's originator's name." }),
    originator_routing_number: z
      .string()
      .meta({ description: "The drawdown request's originator's routing number." }),
    originator_to_beneficiary_information_line1: z
      .string()
      .nullable()
      .meta({
        description:
          'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    originator_to_beneficiary_information_line2: z
      .string()
      .nullable()
      .meta({
        description:
          'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    originator_to_beneficiary_information_line3: z
      .string()
      .nullable()
      .meta({
        description:
          'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    originator_to_beneficiary_information_line4: z
      .string()
      .nullable()
      .meta({
        description:
          'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
      }),
    recipient_account_number_id: z
      .string()
      .meta({
        description:
          'The Account Number from which the recipient of this request is being requested to send funds.',
      }),
    type: z
      .literal('inbound_wire_drawdown_request')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `inbound_wire_drawdown_request`.",
      }),
  })
  .meta({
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
  })

export type InboundWireDrawdownRequest = z.infer<typeof InboundWireDrawdownRequestSchema>

export const InboundWireDrawdownRequestListSchema = z
  .object({
    data: z
      .array(InboundWireDrawdownRequestSchema)
      .meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type InboundWireDrawdownRequestList = z.infer<typeof InboundWireDrawdownRequestListSchema>

export const InboundWireTransferSimulationResultSchema = z
  .object({
    transaction: z
      .object({
        account_id: z
          .string()
          .meta({ description: 'The identifier for the Account the Transaction belongs to.' }),
        amount: z
          .int()
          .meta({
            description:
              'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
          }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
          }),
        currency: z
          .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
          .meta({
            description:
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
          }),
        description: z
          .string()
          .meta({
            description:
              'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
          }),
        id: z.string().meta({ description: 'The Transaction identifier.' }),
        route_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
          }),
        route_type: z
          .string()
          .nullable()
          .meta({ description: 'The type of the route this Transaction came through.' }),
        source: z
          .object({
            account_transfer_intention: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
                  }),
                description: z
                  .string()
                  .meta({ description: 'The description you chose to give the transfer.' }),
                destination_account_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Account to where the Account Transfer was sent.',
                  }),
                source_account_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Account from where the Account Transfer was sent.',
                  }),
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Account Transfer that led to this Pending Transaction.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            ach_check_conversion: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                file_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the File containing an image of the returned check.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
                examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
              }),
            ach_check_conversion_return: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                return_reason_code: z
                  .string()
                  .meta({ description: 'Why the transfer was returned.' }),
              })
              .nullable()
              .meta({
                description:
                  'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
                examples: [{ amount: 100, return_reason_code: '' }],
              }),
            ach_transfer_intention: z
              .object({
                account_number: z.string().meta({ description: '' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                routing_number: z.string().meta({ description: '' }),
                statement_descriptor: z.string().meta({ description: '' }),
                transfer_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the ACH Transfer that led to this Transaction.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            ach_transfer_rejection: z
              .object({
                transfer_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the ACH Transfer that led to this Transaction.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
                examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
              }),
            ach_transfer_return: z
              .object({
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
                  }),
                return_reason_code: z
                  .enum([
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
                  ])
                  .meta({ description: 'Why the ACH Transfer was returned.' }),
                transaction_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the Tranasaction associated with this return.',
                  }),
                transfer_id: z
                  .string()
                  .meta({
                    description: 'The identifier of the ACH Transfer associated with this return.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            card_dispute_acceptance: z
              .object({
                accepted_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
                  }),
                card_dispute_id: z
                  .string()
                  .meta({ description: 'The identifier of the Card Dispute that was accepted.' }),
                transaction_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the Transaction that was created to return the disputed funds to your account.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
                examples: [
                  {
                    accepted_at: '2020-01-31T23:59:59Z',
                    card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                    transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                ],
              }),
            card_refund: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                card_settlement_transaction_id: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'The identifier for the Transaction this refunds, if any.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                type: z
                  .literal('card_refund')
                  .meta({
                    description:
                      "A constant representing the object's type. For this resource it will always be `card_refund`.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            card_route_refund: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
                  }),
                merchant_acceptor_id: z.string().meta({ description: '' }),
                merchant_category_code: z.string().nullable().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().meta({ description: '' }),
                merchant_descriptor: z.string().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            card_route_settlement: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
                  }),
                merchant_acceptor_id: z.string().meta({ description: '' }),
                merchant_category_code: z.string().nullable().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().nullable().meta({ description: '' }),
                merchant_descriptor: z.string().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            card_settlement: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
                  }),
                merchant_category_code: z.string().meta({ description: '' }),
                merchant_city: z.string().nullable().meta({ description: '' }),
                merchant_country: z.string().meta({ description: '' }),
                merchant_name: z.string().nullable().meta({ description: '' }),
                merchant_state: z.string().nullable().meta({ description: '' }),
                pending_transaction_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The identifier of the Pending Transaction associated with this Transaction.',
                  }),
                presentment_amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's presentment currency.",
                  }),
                presentment_currency: z
                  .string()
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
                  }),
                type: z
                  .literal('card_settlement')
                  .meta({
                    description:
                      "A constant representing the object's type. For this resource it will always be `card_settlement`.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            category: z
              .enum([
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
              ])
              .meta({
                description:
                  'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
              }),
            check_deposit_acceptance: z
              .object({
                account_number: z
                  .string()
                  .meta({ description: 'The account number printed on the check.' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                auxiliary_on_us: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
                  }),
                check_deposit_id: z
                  .string()
                  .meta({ description: 'The ID of the Check Deposit that was accepted.' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                routing_number: z
                  .string()
                  .meta({ description: 'The routing number printed on the check.' }),
                serial_number: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            check_deposit_return: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                check_deposit_id: z
                  .string()
                  .meta({ description: 'The identifier of the Check Deposit that was returned.' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                return_reason: z
                  .enum([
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
                  ])
                  .meta({ description: '' }),
                returned_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
                  }),
                transaction_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the transaction that reversed the original check deposit transaction.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            check_transfer_intention: z
              .object({
                address_city: z
                  .string()
                  .meta({ description: "The city of the check's destination." }),
                address_line1: z
                  .string()
                  .meta({ description: "The street address of the check's destination." }),
                address_line2: z
                  .string()
                  .nullable()
                  .meta({
                    description: "The second line of the address of the check's destination.",
                  }),
                address_state: z
                  .string()
                  .meta({ description: "The state of the check's destination." }),
                address_zip: z
                  .string()
                  .meta({ description: "The postal code of the check's destination." }),
                amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
                  }),
                recipient_name: z
                  .string()
                  .meta({ description: 'The name that will be printed on the check.' }),
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Check Transfer with which this is associated.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            check_transfer_rejection: z
              .object({
                transfer_id: z
                  .string()
                  .meta({
                    description:
                      'The identifier of the Check Transfer that led to this Transaction.',
                  }),
              })
              .nullable()
              .meta({
                description:
                  'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
                examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
              }),
            check_transfer_return: z
              .object({
                file_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'If available, a document with additional information about the return.',
                  }),
                transfer_id: z
                  .string()
                  .meta({ description: 'The identifier of the returned Check Transfer.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
                examples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
              }),
            check_transfer_stop_payment_request: z
              .object({
                requested_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The time the stop-payment was requested.' }),
                transaction_id: z
                  .string()
                  .meta({
                    description: 'The transaction ID of the corresponding credit transaction.',
                  }),
                transfer_id: z
                  .string()
                  .meta({ description: 'The ID of the check transfer that was stopped.' }),
                type: z
                  .literal('check_transfer_stop_payment_request')
                  .meta({
                    description:
                      "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            dispute_resolution: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
                disputed_transaction_id: z
                  .string()
                  .meta({ description: 'The identifier of the Transaction that was disputed.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
                examples: [
                  {
                    amount: 100,
                    currency: 'USD',
                    disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
                  },
                ],
              }),
            empyreal_cash_deposit: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                bag_id: z.string().meta({ description: '' }),
                deposit_date: z.iso.datetime({ offset: true }).meta({ description: '' }),
              })
              .nullable()
              .meta({
                description:
                  'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
                examples: [{ amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' }],
              }),
            inbound_ach_transfer: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                originator_company_descriptive_date: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_discretionary_data: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_company_entry_description: z.string().meta({ description: '' }),
                originator_company_id: z.string().meta({ description: '' }),
                originator_company_name: z.string().meta({ description: '' }),
                receiver_id_number: z.string().nullable().meta({ description: '' }),
                receiver_name: z.string().nullable().meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_check: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                check_front_image_file_id: z.string().nullable().meta({ description: '' }),
                check_number: z.string().nullable().meta({ description: '' }),
                check_rear_image_file_id: z.string().nullable().meta({ description: '' }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_international_ach_transfer: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
                  }),
                destination_country_code: z.string().meta({ description: '' }),
                destination_currency_code: z.string().meta({ description: '' }),
                foreign_exchange_indicator: z.string().meta({ description: '' }),
                foreign_exchange_reference: z.string().nullable().meta({ description: '' }),
                foreign_exchange_reference_indicator: z.string().meta({ description: '' }),
                foreign_payment_amount: z.int().meta({ description: '' }),
                foreign_trace_number: z.string().nullable().meta({ description: '' }),
                international_transaction_type_code: z.string().meta({ description: '' }),
                originating_currency_code: z.string().meta({ description: '' }),
                originating_depository_financial_institution_branch_country: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                originating_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                originator_city: z.string().meta({ description: '' }),
                originator_company_entry_description: z.string().meta({ description: '' }),
                originator_country: z.string().meta({ description: '' }),
                originator_identification: z.string().meta({ description: '' }),
                originator_name: z.string().meta({ description: '' }),
                originator_postal_code: z.string().nullable().meta({ description: '' }),
                originator_state_or_province: z.string().nullable().meta({ description: '' }),
                originator_street_address: z.string().meta({ description: '' }),
                payment_related_information: z.string().nullable().meta({ description: '' }),
                payment_related_information2: z.string().nullable().meta({ description: '' }),
                receiver_city: z.string().meta({ description: '' }),
                receiver_country: z.string().meta({ description: '' }),
                receiver_identification_number: z.string().nullable().meta({ description: '' }),
                receiver_postal_code: z.string().nullable().meta({ description: '' }),
                receiver_state_or_province: z.string().nullable().meta({ description: '' }),
                receiver_street_address: z.string().meta({ description: '' }),
                receiving_company_or_individual_name: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_country: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_id: z.string().meta({ description: '' }),
                receiving_depository_financial_institution_id_qualifier: z
                  .string()
                  .meta({ description: '' }),
                receiving_depository_financial_institution_name: z
                  .string()
                  .meta({ description: '' }),
                trace_number: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_real_time_payments_transfer_confirmation: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
                  }),
                creditor_name: z
                  .string()
                  .meta({
                    description:
                      'The name the sender of the transfer specified as the recipient of the transfer.',
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
                  }),
                debtor_account_number: z
                  .string()
                  .meta({
                    description: 'The account number of the account that sent the transfer.',
                  }),
                debtor_name: z
                  .string()
                  .meta({ description: 'The name provided by the sender of the transfer.' }),
                debtor_routing_number: z
                  .string()
                  .meta({
                    description: 'The routing number of the account that sent the transfer.',
                  }),
                remittance_information: z
                  .string()
                  .nullable()
                  .meta({ description: 'Additional information included with the transfer.' }),
                transaction_identification: z
                  .string()
                  .meta({
                    description: 'The Real Time Payments network identification of the transfer',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_drawdown_payment: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                beneficiary_address_line1: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line2: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line3: z.string().nullable().meta({ description: '' }),
                beneficiary_name: z.string().nullable().meta({ description: '' }),
                beneficiary_reference: z.string().nullable().meta({ description: '' }),
                description: z.string().meta({ description: '' }),
                input_message_accountability_data: z.string().nullable().meta({ description: '' }),
                originator_address_line1: z.string().nullable().meta({ description: '' }),
                originator_address_line2: z.string().nullable().meta({ description: '' }),
                originator_address_line3: z.string().nullable().meta({ description: '' }),
                originator_name: z.string().nullable().meta({ description: '' }),
                originator_to_beneficiary_information: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_drawdown_payment_reversal: z
              .object({
                amount: z.int().meta({ description: 'The amount that was reversed.' }),
                description: z
                  .string()
                  .meta({ description: 'The description on the reversal message from Fedwire.' }),
                input_cycle_date: z.iso
                  .date()
                  .meta({ description: 'The Fedwire cycle date for the wire reversal.' }),
                input_message_accountability_data: z
                  .string()
                  .meta({ description: 'The Fedwire transaction identifier.' }),
                input_sequence_number: z
                  .string()
                  .meta({ description: 'The Fedwire sequence number.' }),
                input_source: z
                  .string()
                  .meta({ description: 'The Fedwire input source identifier.' }),
                previous_message_input_cycle_date: z.iso
                  .date()
                  .meta({
                    description: 'The Fedwire cycle date for the wire transfer that was reversed.',
                  }),
                previous_message_input_message_accountability_data: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                  }),
                previous_message_input_sequence_number: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                  }),
                previous_message_input_source: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_reversal: z
              .object({
                amount: z.int().meta({ description: 'The amount that was reversed.' }),
                description: z
                  .string()
                  .meta({ description: 'The description on the reversal message from Fedwire.' }),
                financial_institution_to_financial_institution_information: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Additional financial institution information included in the wire reversal.',
                  }),
                input_cycle_date: z.iso
                  .date()
                  .meta({ description: 'The Fedwire cycle date for the wire reversal.' }),
                input_message_accountability_data: z
                  .string()
                  .meta({ description: 'The Fedwire transaction identifier.' }),
                input_sequence_number: z
                  .string()
                  .meta({ description: 'The Fedwire sequence number.' }),
                input_source: z
                  .string()
                  .meta({ description: 'The Fedwire input source identifier.' }),
                previous_message_input_cycle_date: z.iso
                  .date()
                  .meta({
                    description: 'The Fedwire cycle date for the wire transfer that was reversed.',
                  }),
                previous_message_input_message_accountability_data: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire transaction identifier for the wire transfer that was reversed.',
                  }),
                previous_message_input_sequence_number: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire sequence number for the wire transfer that was reversed.',
                  }),
                previous_message_input_source: z
                  .string()
                  .meta({
                    description:
                      'The Fedwire input source identifier for the wire transfer that was reversed.',
                  }),
                receiver_financial_institution_information: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Information included in the wire reversal for the receiving financial institution.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            inbound_wire_transfer: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                beneficiary_address_line1: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line2: z.string().nullable().meta({ description: '' }),
                beneficiary_address_line3: z.string().nullable().meta({ description: '' }),
                beneficiary_name: z.string().nullable().meta({ description: '' }),
                beneficiary_reference: z.string().nullable().meta({ description: '' }),
                description: z.string().meta({ description: '' }),
                input_message_accountability_data: z.string().nullable().meta({ description: '' }),
                originator_address_line1: z.string().nullable().meta({ description: '' }),
                originator_address_line2: z.string().nullable().meta({ description: '' }),
                originator_address_line3: z.string().nullable().meta({ description: '' }),
                originator_name: z.string().nullable().meta({ description: '' }),
                originator_to_beneficiary_information: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line1: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line2: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line3: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
                originator_to_beneficiary_information_line4: z
                  .string()
                  .nullable()
                  .meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            interest_payment: z
              .object({
                accrued_on_account_id: z
                  .string()
                  .nullable()
                  .meta({ description: 'The account on which the interest was accrued.' }),
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                  }),
                period_end: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The end of the period for which this transaction paid interest.',
                  }),
                period_start: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The start of the period for which this transaction paid interest.',
                  }),
              })
              .nullable()
              .meta({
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
              }),
            internal_source: z
              .object({
                amount: z
                  .int()
                  .meta({
                    description:
                      "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
                  }),
                currency: z
                  .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
                  .meta({
                    description:
                      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
                  }),
                reason: z
                  .enum([
                    'bank_migration',
                    'cashback',
                    'empyreal_adjustment',
                    'error',
                    'error_correction',
                    'fees',
                    'interest',
                    'sample_funds',
                    'sample_funds_return',
                  ])
                  .meta({ description: '' }),
              })
              .nullable()
              .meta({
                description:
                  'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
                examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
              }),
            sample_funds: z
              .object({
                originator: z.string().meta({ description: 'Where the sample funds came from.' }),
              })
              .nullable()
              .meta({
                description:
                  'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
                examples: [{ originator: 'dashboard' }],
              }),
            wire_drawdown_payment_intention: z
              .object({
                account_number: z.string().meta({ description: '' }),
                amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
                message_to_recipient: z.string().meta({ description: '' }),
                routing_number: z.string().meta({ description: '' }),
                transfer_id: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            wire_drawdown_payment_rejection: z
              .object({ transfer_id: z.string().meta({ description: '' }) })
              .nullable()
              .meta({
                description:
                  'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
                examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
              }),
            wire_transfer_intention: z
              .object({
                account_number: z.string().meta({ description: 'The destination account number.' }),
                amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
                message_to_recipient: z
                  .string()
                  .meta({
                    description: "The message that will show on the recipient's bank statement.",
                  }),
                routing_number: z
                  .string()
                  .meta({
                    description:
                      "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
                  }),
                transfer_id: z.string().meta({ description: '' }),
              })
              .nullable()
              .meta({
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
              }),
            wire_transfer_rejection: z
              .object({ transfer_id: z.string().meta({ description: '' }) })
              .nullable()
              .meta({
                description:
                  'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
                examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
              }),
          })
          .meta({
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
          }),
        type: z
          .literal('transaction')
          .meta({
            description:
              "A constant representing the object's type. For this resource it will always be `transaction`.",
          }),
      })
      .meta({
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
      }),
    type: z
      .literal('inbound_wire_transfer_simulation_result')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `inbound_wire_transfer_simulation_result`.",
      }),
  })
  .meta({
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
  })

export type InboundWireTransferSimulationResult = z.infer<
  typeof InboundWireTransferSimulationResultSchema
>

export const LimitSchema = z
  .object({
    id: z.string().meta({ description: 'The Limit identifier.' }),
    interval: z
      .enum(['transaction', 'day', 'week', 'month', 'year', 'all_time'])
      .nullable()
      .meta({
        description:
          'The interval for the metric. This is required if `metric` is `count` or `volume`.',
      }),
    metric: z.enum(['count', 'volume']).meta({ description: 'The metric for the Limit.' }),
    model_id: z
      .string()
      .meta({
        description: 'The identifier of the Account Number, Account, or Card the Limit applies to.',
      }),
    model_type: z
      .enum(['account', 'account_number', 'card'])
      .meta({ description: 'The type of the model you wish to associate the Limit with.' }),
    status: z
      .enum(['active', 'inactive'])
      .meta({ description: 'The current status of the Limit.' }),
    type: z
      .literal('limit')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `limit`.",
      }),
    value: z.int().meta({ description: 'The value to evaluate the Limit against.' }),
  })
  .meta({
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
  })

export type Limit = z.infer<typeof LimitSchema>

export const LimitListSchema = z
  .object({
    data: z.array(LimitSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type LimitList = z.infer<typeof LimitListSchema>

export const OauthConnectionSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the OAuth Connection was created.',
      }),
    group_id: z
      .string()
      .meta({
        description: 'The identifier of the Group that has authorized your OAuth application.',
      }),
    id: z.string().meta({ description: "The OAuth Connection's identifier." }),
    status: z
      .enum(['active', 'inactive'])
      .meta({ description: 'Whether the connection is active.' }),
    type: z
      .literal('oauth_connection')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `oauth_connection`.",
      }),
  })
  .meta({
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
  })

export type OauthConnection = z.infer<typeof OauthConnectionSchema>

export const OauthConnectionListSchema = z
  .object({
    data: z.array(OauthConnectionSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type OauthConnectionList = z.infer<typeof OauthConnectionListSchema>

export const PendingTransactionSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier for the account this Pending Transaction belongs to.' }),
    amount: z
      .int()
      .meta({
        description:
          'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
      }),
    currency: z
      .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
      .meta({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
      }),
    description: z
      .string()
      .meta({
        description:
          'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
      }),
    id: z.string().meta({ description: 'The Pending Transaction identifier.' }),
    route_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
      }),
    route_type: z
      .string()
      .nullable()
      .meta({ description: 'The type of the route this Pending Transaction came through.' }),
    source: z
      .object({
        account_transfer_instruction: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
              }),
            transfer_id: z
              .string()
              .meta({
                description:
                  'The identifier of the Account Transfer that led to this Pending Transaction.',
              }),
          })
          .nullable()
          .meta({
            description:
              'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
            examples: [
              {
                amount: 100,
                currency: 'USD',
                transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n',
              },
            ],
          }),
        ach_transfer_instruction: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            transfer_id: z
              .string()
              .meta({
                description:
                  'The identifier of the ACH Transfer that led to this Pending Transaction.',
              }),
          })
          .nullable()
          .meta({
            description:
              'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
            examples: [{ amount: 100, transfer_id: 'ach_transfer_uoxatyh3lt5evrsdvo7q' }],
          }),
        card_authorization: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
              }),
            digital_wallet_token_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
              }),
            merchant_acceptor_id: z
              .string()
              .meta({
                description:
                  'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
              }),
            merchant_category_code: z
              .string()
              .nullable()
              .meta({
                description:
                  'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
              }),
            merchant_city: z
              .string()
              .nullable()
              .meta({ description: 'The city the merchant resides in.' }),
            merchant_country: z
              .string()
              .nullable()
              .meta({ description: 'The country the merchant resides in.' }),
            merchant_descriptor: z
              .string()
              .meta({
                description:
                  'The merchant descriptor of the merchant the card is transacting with.',
              }),
            network: z
              .literal('visa')
              .meta({ description: 'The payment network used to process this card authorization' }),
            network_details: z
              .object({
                visa: z
                  .object({
                    electronic_commerce_indicator: z
                      .enum([
                        'mail_phone_order',
                        'recurring',
                        'installment',
                        'unknown_mail_phone_order',
                        'secure_electronic_commerce',
                        'non_authenticated_security_transaction_at_3ds_capable_merchant',
                        'non_authenticated_security_transaction',
                        'non_secure_transaction',
                      ])
                      .nullable()
                      .meta({
                        description:
                          "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                      }),
                    point_of_service_entry_mode: z
                      .enum([
                        'manual',
                        'magnetic_stripe_no_cvv',
                        'optical_code',
                        'integrated_circuit_card',
                        'contactless',
                        'credential_on_file',
                        'magnetic_stripe',
                        'contactless_magnetic_stripe',
                        'integrated_circuit_card_no_cvv',
                      ])
                      .nullable()
                      .meta({
                        description:
                          "The method used to enter the cardholder's primary account number and card expiration date",
                      }),
                  })
                  .meta({ description: 'Fields specific to the `visa` network' }),
              })
              .meta({ description: 'Fields specific to the `network`' }),
            real_time_decision_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        card_route_authorization: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
              }),
            merchant_acceptor_id: z.string().meta({ description: '' }),
            merchant_category_code: z.string().meta({ description: '' }),
            merchant_city: z.string().nullable().meta({ description: '' }),
            merchant_country: z.string().meta({ description: '' }),
            merchant_descriptor: z.string().meta({ description: '' }),
            merchant_state: z.string().nullable().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        category: z
          .enum([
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
          ])
          .meta({
            description:
              'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          }),
        check_deposit_instruction: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            back_image_file_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The identifier of the File containing the image of the back of the check that was deposited.',
              }),
            check_deposit_id: z
              .string()
              .nullable()
              .meta({ description: 'The identifier of the Check Deposit.' }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
              }),
            front_image_file_id: z
              .string()
              .meta({
                description:
                  'The identifier of the File containing the image of the front of the check that was deposited.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        check_transfer_instruction: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
              }),
            transfer_id: z
              .string()
              .meta({
                description:
                  'The identifier of the Check Transfer that led to this Pending Transaction.',
              }),
          })
          .nullable()
          .meta({
            description:
              'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
            examples: [
              { amount: 100, currency: 'USD', transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' },
            ],
          }),
        inbound_funds_hold: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
              }),
            automatically_releases_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
              }),
            held_transaction_id: z
              .string()
              .nullable()
              .meta({ description: 'The ID of the Transaction for which funds were held.' }),
            released_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When the hold was released (if it has been released).' }),
            status: z.enum(['held', 'complete']).meta({ description: 'The status of the hold.' }),
          })
          .nullable()
          .meta({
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
          }),
        wire_drawdown_payment_instruction: z
          .object({
            account_number: z.string().meta({ description: '' }),
            amount: z
              .int()
              .meta({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            message_to_recipient: z.string().meta({ description: '' }),
            routing_number: z.string().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        wire_transfer_instruction: z
          .object({
            account_number: z.string().meta({ description: '' }),
            amount: z
              .int()
              .meta({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            message_to_recipient: z.string().meta({ description: '' }),
            routing_number: z.string().meta({ description: '' }),
            transfer_id: z.string().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
      })
      .meta({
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
      }),
    status: z
      .enum(['pending', 'complete'])
      .meta({
        description:
          'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
      }),
    type: z
      .literal('pending_transaction')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
      }),
  })
  .meta({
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
  })

export type PendingTransaction = z.infer<typeof PendingTransactionSchema>

export const PendingTransactionListSchema = z
  .object({
    data: z.array(PendingTransactionSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type PendingTransactionList = z.infer<typeof PendingTransactionListSchema>

export const RealTimeDecisionSchema = z
  .object({
    card_authorization: z
      .object({
        account_id: z
          .string()
          .meta({ description: 'The identifier of the Account the authorization will debit.' }),
        card_id: z
          .string()
          .meta({ description: 'The identifier of the Card that is being authorized.' }),
        decision: z
          .enum(['approve', 'decline'])
          .nullable()
          .meta({ description: 'Whether or not the authorization was approved.' }),
        merchant_acceptor_id: z
          .string()
          .meta({
            description:
              'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
          }),
        merchant_category_code: z
          .string()
          .nullable()
          .meta({
            description:
              'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
          }),
        merchant_city: z
          .string()
          .nullable()
          .meta({ description: 'The city the merchant resides in.' }),
        merchant_country: z
          .string()
          .nullable()
          .meta({ description: 'The country the merchant resides in.' }),
        merchant_descriptor: z
          .string()
          .meta({
            description: 'The merchant descriptor of the merchant the card is transacting with.',
          }),
        network: z
          .literal('visa')
          .meta({ description: 'The payment network used to process this card authorization' }),
        network_details: z
          .object({
            visa: z
              .object({
                electronic_commerce_indicator: z
                  .enum([
                    'mail_phone_order',
                    'recurring',
                    'installment',
                    'unknown_mail_phone_order',
                    'secure_electronic_commerce',
                    'non_authenticated_security_transaction_at_3ds_capable_merchant',
                    'non_authenticated_security_transaction',
                    'non_secure_transaction',
                  ])
                  .nullable()
                  .meta({
                    description:
                      "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                  }),
                point_of_service_entry_mode: z
                  .enum([
                    'manual',
                    'magnetic_stripe_no_cvv',
                    'optical_code',
                    'integrated_circuit_card',
                    'contactless',
                    'credential_on_file',
                    'magnetic_stripe',
                    'contactless_magnetic_stripe',
                    'integrated_circuit_card_no_cvv',
                  ])
                  .nullable()
                  .meta({
                    description:
                      "The method used to enter the cardholder's primary account number and card expiration date",
                  }),
              })
              .meta({ description: 'Fields specific to the `visa` network' }),
          })
          .meta({ description: 'Fields specific to the `network`' }),
        presentment_amount: z
          .int()
          .meta({
            description:
              'The amount of the attempted authorization in the currency the card user sees at the time of purchase, in the minor unit of that currency. For dollars, for example, this is cents.',
          }),
        presentment_currency: z
          .string()
          .meta({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the user sees at the time of purchase.',
          }),
        settlement_amount: z
          .int()
          .meta({
            description:
              'The amount of the attempted authorization in the currency it will be settled in. This currency is the same as that of the Account the card belongs to.',
          }),
        settlement_currency: z
          .string()
          .meta({
            description:
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the transaction will be settled in.',
          }),
      })
      .nullable()
      .meta({ description: 'Fields related to a card authorization.' }),
    category: z
      .enum([
        'card_authorization_requested',
        'digital_wallet_token_requested',
        'digital_wallet_authentication_requested',
      ])
      .meta({ description: 'The category of the Real-Time Decision.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Real-Time Decision was created.',
      }),
    digital_wallet_authentication: z
      .object({
        card_id: z
          .string()
          .meta({ description: 'The identifier of the Card that is being tokenized.' }),
        channel: z
          .enum(['sms', 'email'])
          .meta({ description: 'The channel to send the card user their one-time passcode.' }),
        digital_wallet: z
          .enum(['apple_pay', 'google_pay'])
          .meta({ description: 'The digital wallet app being used.' }),
        email: z
          .string()
          .nullable()
          .meta({
            description:
              'The email to send the one-time passcode to if `channel` is equal to `email`.',
          }),
        one_time_passcode: z
          .string()
          .meta({ description: 'The one-time passcode to send the card user.' }),
        phone: z
          .string()
          .nullable()
          .meta({
            description:
              'The phone number to send the one-time passcode to if `channel` is equal to `sms`.',
          }),
        result: z
          .enum(['success', 'failure'])
          .nullable()
          .meta({
            description: 'Whether your application successfully delivered the one-time passcode.',
          }),
      })
      .nullable()
      .meta({ description: 'Fields related to a digital wallet authentication attempt.' }),
    digital_wallet_token: z
      .object({
        card_id: z
          .string()
          .meta({ description: 'The identifier of the Card that is being tokenized.' }),
        card_profile_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier of the Card Profile that was set via the real time decision. This will be null until the real time decision is responded to or if the real time decision did not set a card profile.',
          }),
        decision: z
          .enum(['approve', 'decline'])
          .nullable()
          .meta({
            description:
              'Whether or not the provisioning request was approved. This will be null until the real time decision is responded to.',
          }),
        digital_wallet: z
          .enum(['apple_pay', 'google_pay'])
          .meta({ description: 'The digital wallet app being used.' }),
      })
      .nullable()
      .meta({ description: 'Fields related to a digital wallet token provisioning attempt.' }),
    id: z.string().meta({ description: 'The Real-Time Decision identifier.' }),
    status: z
      .enum(['pending', 'responded', 'timed_out'])
      .meta({ description: 'The status of the Real-Time Decision.' }),
    timeout_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which your application can no longer respond to the Real-Time Decision.',
      }),
    type: z
      .literal('real_time_decision')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `real_time_decision`.",
      }),
  })
  .meta({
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
  })

export type RealTimeDecision = z.infer<typeof RealTimeDecisionSchema>

export const ReturnASandboxAchTransferParametersSchema = z
  .object({
    reason: z
      .enum([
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
      ])
      .meta({
        description:
          'The reason why the Federal Reserve or destination bank returned this transfer. Defaults to `no_account`.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{}] })

export type ReturnASandboxAchTransferParameters = z.infer<
  typeof ReturnASandboxAchTransferParametersSchema
>

export const RoutingNumberSchema = z
  .object({
    ach_transfers: z
      .enum(['supported', 'not_supported'])
      .meta({ description: "This routing number's support for ACH Transfers." }),
    name: z
      .string()
      .meta({
        description: 'The name of the financial institution belonging to a routing number.',
      }),
    real_time_payments_transfers: z
      .enum(['supported', 'not_supported'])
      .meta({ description: "This routing number's support for Real Time Payments Transfers." }),
    routing_number: z.string().meta({ description: 'The nine digit routing number identifier.' }),
    type: z
      .literal('routing_number')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `routing_number`.",
      }),
    wire_transfers: z
      .enum(['supported', 'not_supported'])
      .meta({ description: "This routing number's support for Wire Transfers." }),
  })
  .meta({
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
  })

export type RoutingNumber = z.infer<typeof RoutingNumberSchema>

export const RoutingNumberListSchema = z
  .object({
    data: z.array(RoutingNumberSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type RoutingNumberList = z.infer<typeof RoutingNumberListSchema>

export const SimulateARealTimePaymentsTransferToYourAccountParametersSchema = z
  .object({
    account_number_id: z
      .string()
      .meta({
        description:
          'The identifier of the Account Number the inbound Real Time Payments Transfer is for.',
      }),
    amount: z
      .int()
      .min(1)
      .meta({ description: 'The transfer amount in USD cents. Must be positive.' }),
    debtor_account_number: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The account number of the account that sent the transfer.' })
      .exactOptional(),
    debtor_name: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The name provided by the sender of the transfer.' })
      .exactOptional(),
    debtor_routing_number: z
      .string()
      .length(9)
      .meta({ description: 'The routing number of the account that sent the transfer.' })
      .exactOptional(),
    remittance_information: z
      .string()
      .min(1)
      .max(140)
      .meta({ description: 'Additional information included with the transfer.' })
      .exactOptional(),
    request_for_payment_id: z
      .string()
      .meta({
        description:
          'The identifier of a pending Request for Payment that this transfer will fulfill.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        account_number_id: 'account_number_v18nkfqm6afpsrvy82b2',
        amount: 1000,
        request_for_payment_id: 'real_time_payments_request_for_payment_28kcliz1oevcnqyn9qp7',
      },
    ],
  })

export type SimulateARealTimePaymentsTransferToYourAccountParameters = z.infer<
  typeof SimulateARealTimePaymentsTransferToYourAccountParametersSchema
>

export const SimulateARefundOnACardParametersSchema = z
  .object({
    transaction_id: z
      .string()
      .meta({
        description:
          "The identifier for the Transaction to refund. The Transaction's source must have a category of card_settlement.",
      }),
  })
  .meta({ examples: [{ transaction_id: 'transaction_uyrp7fld2ium70oa7oi' }] })

export type SimulateARefundOnACardParameters = z.infer<
  typeof SimulateARefundOnACardParametersSchema
>

export const SimulateATaxDocumentBeingCreatedParametersSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier of the Account the tax document is for.' }),
  })
  .meta({ examples: [{ account_id: 'account_in71c4amph0vgo2qllky' }] })

export type SimulateATaxDocumentBeingCreatedParameters = z.infer<
  typeof SimulateATaxDocumentBeingCreatedParametersSchema
>

export const SimulateAWireTransferToYourAccountParametersSchema = z
  .object({
    account_number_id: z
      .string()
      .meta({
        description: 'The identifier of the Account Number the inbound Wire Transfer is for.',
      }),
    amount: z.int().min(1).meta({ description: 'The transfer amount in cents. Must be positive.' }),
    beneficiary_address_line1: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set beneficiary_address_line1 in production. You can simulate any value here.',
      })
      .exactOptional(),
    beneficiary_address_line2: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set beneficiary_address_line2 in production. You can simulate any value here.',
      })
      .exactOptional(),
    beneficiary_address_line3: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set beneficiary_address_line3 in production. You can simulate any value here.',
      })
      .exactOptional(),
    beneficiary_name: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set beneficiary_name in production. You can simulate any value here.',
      })
      .exactOptional(),
    beneficiary_reference: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set beneficiary_reference in production. You can simulate any value here.',
      })
      .exactOptional(),
    originator_address_line1: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set originator_address_line1 in production. You can simulate any value here.',
      })
      .exactOptional(),
    originator_address_line2: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set originator_address_line2 in production. You can simulate any value here.',
      })
      .exactOptional(),
    originator_address_line3: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set originator_address_line3 in production. You can simulate any value here.',
      })
      .exactOptional(),
    originator_name: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set originator_name in production. You can simulate any value here.',
      })
      .exactOptional(),
    originator_to_beneficiary_information_line1: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set originator_to_beneficiary_information_line1 in production. You can simulate any value here.',
      })
      .exactOptional(),
    originator_to_beneficiary_information_line2: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set originator_to_beneficiary_information_line2 in production. You can simulate any value here.',
      })
      .exactOptional(),
    originator_to_beneficiary_information_line3: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set originator_to_beneficiary_information_line3 in production. You can simulate any value here.',
      })
      .exactOptional(),
    originator_to_beneficiary_information_line4: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The sending bank will set originator_to_beneficiary_information_line4 in production. You can simulate any value here.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ account_number_id: 'account_number_v18nkfqm6afpsrvy82b2', amount: 1000 }] })

export type SimulateAWireTransferToYourAccountParameters = z.infer<
  typeof SimulateAWireTransferToYourAccountParametersSchema
>

export const SimulateAnAccountStatementBeingCreatedParametersSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier of the Account the statement is for.' }),
  })
  .meta({ examples: [{ account_id: 'account_in71c4amph0vgo2qllky' }] })

export type SimulateAnAccountStatementBeingCreatedParameters = z.infer<
  typeof SimulateAnAccountStatementBeingCreatedParametersSchema
>

export const SimulateAnAchTransferToYourAccountParametersSchema = z
  .object({
    account_number_id: z
      .string()
      .meta({
        description: 'The identifier of the Account Number the inbound ACH Transfer is for.',
      }),
    amount: z
      .int()
      .meta({
        description:
          'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
      }),
    company_descriptive_date: z
      .string()
      .min(1)
      .max(6)
      .meta({ description: 'The description of the date of the transfer.' })
      .exactOptional(),
    company_discretionary_data: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'Data associated with the transfer set by the sender.' })
      .exactOptional(),
    company_entry_description: z
      .string()
      .min(1)
      .max(10)
      .meta({ description: 'The description of the transfer set by the sender.' })
      .exactOptional(),
    company_id: z
      .string()
      .min(1)
      .max(15)
      .meta({ description: "The sender's company id." })
      .exactOptional(),
    company_name: z
      .string()
      .min(1)
      .max(16)
      .meta({ description: 'The name of the sender.' })
      .exactOptional(),
  })
  .meta({ examples: [{ account_number_id: 'account_number_v18nkfqm6afpsrvy82b2', amount: 1000 }] })

export type SimulateAnAchTransferToYourAccountParameters = z.infer<
  typeof SimulateAnAchTransferToYourAccountParametersSchema
>

export const SimulateAnAuthorizationOnACardParametersSchema = z
  .object({
    amount: z
      .int()
      .min(1)
      .max(1000000000)
      .meta({ description: 'The authorization amount in cents.' }),
    card_id: z
      .string()
      .meta({ description: 'The identifier of the Card to be authorized.' })
      .exactOptional(),
    digital_wallet_token_id: z
      .string()
      .meta({ description: 'The identifier of the Digital Wallet Token to be authorized.' })
      .exactOptional(),
  })
  .meta({ examples: [{ amount: 1000, card_id: 'card_oubs0hwk5rn6knuecxg2' }] })

export type SimulateAnAuthorizationOnACardParameters = z.infer<
  typeof SimulateAnAuthorizationOnACardParametersSchema
>

export const SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema = z
  .object({
    amount: z.int().min(0).meta({ description: 'The amount being requested in cents.' }),
    beneficiary_account_number: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The drawdown request's beneficiary's account number." }),
    beneficiary_address_line1: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "Line 1 of the drawdown request's beneficiary's address." })
      .exactOptional(),
    beneficiary_address_line2: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "Line 2 of the drawdown request's beneficiary's address." })
      .exactOptional(),
    beneficiary_address_line3: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "Line 3 of the drawdown request's beneficiary's address." })
      .exactOptional(),
    beneficiary_name: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "The drawdown request's beneficiary's name." })
      .exactOptional(),
    beneficiary_routing_number: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The drawdown request's beneficiary's routing number." }),
    currency: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
      }),
    message_to_recipient: z
      .string()
      .min(1)
      .max(140)
      .meta({ description: "A message from the drawdown request's originator." }),
    originator_account_number: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The drawdown request's originator's account number." }),
    originator_address_line1: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "Line 1 of the drawdown request's originator's address." })
      .exactOptional(),
    originator_address_line2: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "Line 2 of the drawdown request's originator's address." })
      .exactOptional(),
    originator_address_line3: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "Line 3 of the drawdown request's originator's address." })
      .exactOptional(),
    originator_name: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: "The drawdown request's originator's name." })
      .exactOptional(),
    originator_routing_number: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: "The drawdown request's originator's routing number." }),
    originator_to_beneficiary_information_line1: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
      })
      .exactOptional(),
    originator_to_beneficiary_information_line2: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
      })
      .exactOptional(),
    originator_to_beneficiary_information_line3: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
      })
      .exactOptional(),
    originator_to_beneficiary_information_line4: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
      })
      .exactOptional(),
    recipient_account_number_id: z
      .string()
      .meta({
        description:
          'The Account Number to which the recipient of this request is being requested to send funds from.',
      }),
  })
  .meta({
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
  })

export type SimulateAnInboundWireDrawdownRequestBeingCreatedParameters = z.infer<
  typeof SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema
>

export const SimulateDigitalWalletProvisioningForACardParametersSchema = z
  .object({
    card_id: z.string().meta({ description: 'The identifier of the Card to be authorized.' }),
  })
  .meta({ examples: [{ card_id: 'card_oubs0hwk5rn6knuecxg2' }] })

export type SimulateDigitalWalletProvisioningForACardParameters = z.infer<
  typeof SimulateDigitalWalletProvisioningForACardParametersSchema
>

export const SimulateSettlingACardAuthorizationParametersSchema = z
  .object({
    amount: z
      .int()
      .min(1)
      .meta({
        description:
          'The amount to be settled. This defaults to the amount of the Pending Transaction being settled.',
      })
      .exactOptional(),
    card_id: z
      .string()
      .meta({ description: 'The identifier of the Card to create a settlement on.' }),
    pending_transaction_id: z
      .string()
      .meta({
        description:
          'The identifier of the Pending Transaction for the Card Authorization you wish to settle.',
      }),
  })
  .meta({
    examples: [
      {
        card_id: 'card_oubs0hwk5rn6knuecxg2',
        pending_transaction_id: 'pending_transaction_k1sfetcau2qbvjbzgju4',
      },
    ],
  })

export type SimulateSettlingACardAuthorizationParameters = z.infer<
  typeof SimulateSettlingACardAuthorizationParametersSchema
>

export const SimulatesAdvancingTheStateOfACardDisputeParametersSchema = z
  .object({
    explanation: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'Why the dispute was rejected. Not required for accepting disputes.' })
      .exactOptional(),
    status: z
      .enum(['accepted', 'rejected'])
      .meta({ description: 'The status to move the dispute to.' }),
  })
  .meta({
    examples: [{ explanation: 'This was a valid recurring transaction', status: 'rejected' }],
  })

export type SimulatesAdvancingTheStateOfACardDisputeParameters = z.infer<
  typeof SimulatesAdvancingTheStateOfACardDisputeParametersSchema
>

export const TransactionSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: 'The identifier for the Account the Transaction belongs to.' }),
    amount: z
      .int()
      .meta({
        description:
          'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      }),
    currency: z
      .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
      .meta({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
      }),
    description: z
      .string()
      .meta({
        description:
          'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
      }),
    id: z.string().meta({ description: 'The Transaction identifier.' }),
    route_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
      }),
    route_type: z
      .string()
      .nullable()
      .meta({ description: 'The type of the route this Transaction came through.' }),
    source: z
      .object({
        account_transfer_intention: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
              }),
            description: z
              .string()
              .meta({ description: 'The description you chose to give the transfer.' }),
            destination_account_id: z
              .string()
              .meta({
                description:
                  'The identifier of the Account to where the Account Transfer was sent.',
              }),
            source_account_id: z
              .string()
              .meta({
                description:
                  'The identifier of the Account from where the Account Transfer was sent.',
              }),
            transfer_id: z
              .string()
              .meta({
                description:
                  'The identifier of the Account Transfer that led to this Pending Transaction.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        ach_check_conversion: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            file_id: z
              .string()
              .meta({
                description:
                  'The identifier of the File containing an image of the returned check.',
              }),
          })
          .nullable()
          .meta({
            description:
              'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
            examples: [{ amount: 100, file_id: 'file_makxrc67oh9l6sg7w9yc' }],
          }),
        ach_check_conversion_return: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            return_reason_code: z.string().meta({ description: 'Why the transfer was returned.' }),
          })
          .nullable()
          .meta({
            description:
              'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
            examples: [{ amount: 100, return_reason_code: '' }],
          }),
        ach_transfer_intention: z
          .object({
            account_number: z.string().meta({ description: '' }),
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            routing_number: z.string().meta({ description: '' }),
            statement_descriptor: z.string().meta({ description: '' }),
            transfer_id: z
              .string()
              .meta({
                description: 'The identifier of the ACH Transfer that led to this Transaction.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        ach_transfer_rejection: z
          .object({
            transfer_id: z
              .string()
              .meta({
                description: 'The identifier of the ACH Transfer that led to this Transaction.',
              }),
          })
          .nullable()
          .meta({
            description:
              'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
            examples: [{ transfer_id: 'account_transfer_7k9qe1ysdgqztnt63l7n' }],
          }),
        ach_transfer_return: z
          .object({
            created_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
              }),
            return_reason_code: z
              .enum([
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
              ])
              .meta({ description: 'Why the ACH Transfer was returned.' }),
            transaction_id: z
              .string()
              .meta({
                description: 'The identifier of the Tranasaction associated with this return.',
              }),
            transfer_id: z
              .string()
              .meta({
                description: 'The identifier of the ACH Transfer associated with this return.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        card_dispute_acceptance: z
          .object({
            accepted_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
              }),
            card_dispute_id: z
              .string()
              .meta({ description: 'The identifier of the Card Dispute that was accepted.' }),
            transaction_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The identifier of the Transaction that was created to return the disputed funds to your account.',
              }),
          })
          .nullable()
          .meta({
            description:
              'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
            examples: [
              {
                accepted_at: '2020-01-31T23:59:59Z',
                card_dispute_id: 'card_dispute_h9sc95nbl1cgltpp7men',
                transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              },
            ],
          }),
        card_refund: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            card_settlement_transaction_id: z
              .string()
              .nullable()
              .meta({ description: 'The identifier for the Transaction this refunds, if any.' }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
              }),
            type: z
              .literal('card_refund')
              .meta({
                description:
                  "A constant representing the object's type. For this resource it will always be `card_refund`.",
              }),
          })
          .nullable()
          .meta({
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
          }),
        card_route_refund: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
              }),
            merchant_acceptor_id: z.string().meta({ description: '' }),
            merchant_category_code: z.string().nullable().meta({ description: '' }),
            merchant_city: z.string().nullable().meta({ description: '' }),
            merchant_country: z.string().meta({ description: '' }),
            merchant_descriptor: z.string().meta({ description: '' }),
            merchant_state: z.string().nullable().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        card_route_settlement: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
              }),
            merchant_acceptor_id: z.string().meta({ description: '' }),
            merchant_category_code: z.string().nullable().meta({ description: '' }),
            merchant_city: z.string().nullable().meta({ description: '' }),
            merchant_country: z.string().nullable().meta({ description: '' }),
            merchant_descriptor: z.string().meta({ description: '' }),
            merchant_state: z.string().nullable().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        card_settlement: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
              }),
            merchant_category_code: z.string().meta({ description: '' }),
            merchant_city: z.string().nullable().meta({ description: '' }),
            merchant_country: z.string().meta({ description: '' }),
            merchant_name: z.string().nullable().meta({ description: '' }),
            merchant_state: z.string().nullable().meta({ description: '' }),
            pending_transaction_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The identifier of the Pending Transaction associated with this Transaction.',
              }),
            presentment_amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's presentment currency.",
              }),
            presentment_currency: z
              .string()
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
              }),
            type: z
              .literal('card_settlement')
              .meta({
                description:
                  "A constant representing the object's type. For this resource it will always be `card_settlement`.",
              }),
          })
          .nullable()
          .meta({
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
          }),
        category: z
          .enum([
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
          ])
          .meta({
            description:
              'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          }),
        check_deposit_acceptance: z
          .object({
            account_number: z
              .string()
              .meta({ description: 'The account number printed on the check.' }),
            amount: z
              .int()
              .meta({
                description:
                  "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            auxiliary_on_us: z
              .string()
              .nullable()
              .meta({
                description:
                  'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
              }),
            check_deposit_id: z
              .string()
              .meta({ description: 'The ID of the Check Deposit that was accepted.' }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
              }),
            routing_number: z
              .string()
              .meta({ description: 'The routing number printed on the check.' }),
            serial_number: z
              .string()
              .nullable()
              .meta({
                description:
                  'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        check_deposit_return: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            check_deposit_id: z
              .string()
              .meta({ description: 'The identifier of the Check Deposit that was returned.' }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
              }),
            return_reason: z
              .enum([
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
              ])
              .meta({ description: '' }),
            returned_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
              }),
            transaction_id: z
              .string()
              .meta({
                description:
                  'The identifier of the transaction that reversed the original check deposit transaction.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        check_transfer_intention: z
          .object({
            address_city: z.string().meta({ description: "The city of the check's destination." }),
            address_line1: z
              .string()
              .meta({ description: "The street address of the check's destination." }),
            address_line2: z
              .string()
              .nullable()
              .meta({ description: "The second line of the address of the check's destination." }),
            address_state: z
              .string()
              .meta({ description: "The state of the check's destination." }),
            address_zip: z
              .string()
              .meta({ description: "The postal code of the check's destination." }),
            amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
              }),
            recipient_name: z
              .string()
              .meta({ description: 'The name that will be printed on the check.' }),
            transfer_id: z
              .string()
              .meta({
                description: 'The identifier of the Check Transfer with which this is associated.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        check_transfer_rejection: z
          .object({
            transfer_id: z
              .string()
              .meta({
                description: 'The identifier of the Check Transfer that led to this Transaction.',
              }),
          })
          .nullable()
          .meta({
            description:
              'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
            examples: [{ transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
          }),
        check_transfer_return: z
          .object({
            file_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'If available, a document with additional information about the return.',
              }),
            transfer_id: z
              .string()
              .meta({ description: 'The identifier of the returned Check Transfer.' }),
          })
          .nullable()
          .meta({
            description:
              'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
            examples: [{ file_id: null, transfer_id: 'check_transfer_30b43acfu9vw8fyc4f5' }],
          }),
        check_transfer_stop_payment_request: z
          .object({
            requested_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The time the stop-payment was requested.' }),
            transaction_id: z
              .string()
              .meta({ description: 'The transaction ID of the corresponding credit transaction.' }),
            transfer_id: z
              .string()
              .meta({ description: 'The ID of the check transfer that was stopped.' }),
            type: z
              .literal('check_transfer_stop_payment_request')
              .meta({
                description:
                  "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
              }),
          })
          .nullable()
          .meta({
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
          }),
        dispute_resolution: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
              }),
            disputed_transaction_id: z
              .string()
              .meta({ description: 'The identifier of the Transaction that was disputed.' }),
          })
          .nullable()
          .meta({
            description:
              'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
            examples: [
              {
                amount: 100,
                currency: 'USD',
                disputed_transaction_id: 'transaction_uyrp7fld2ium70oa7oi',
              },
            ],
          }),
        empyreal_cash_deposit: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            bag_id: z.string().meta({ description: '' }),
            deposit_date: z.iso.datetime({ offset: true }).meta({ description: '' }),
          })
          .nullable()
          .meta({
            description:
              'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
            examples: [{ amount: 100, bag_id: '12345', deposit_date: '2020-01-31T23:59:59Z' }],
          }),
        inbound_ach_transfer: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
            originator_company_descriptive_date: z.string().nullable().meta({ description: '' }),
            originator_company_discretionary_data: z.string().nullable().meta({ description: '' }),
            originator_company_entry_description: z.string().meta({ description: '' }),
            originator_company_id: z.string().meta({ description: '' }),
            originator_company_name: z.string().meta({ description: '' }),
            receiver_id_number: z.string().nullable().meta({ description: '' }),
            receiver_name: z.string().nullable().meta({ description: '' }),
            trace_number: z.string().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        inbound_check: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
            check_front_image_file_id: z.string().nullable().meta({ description: '' }),
            check_number: z.string().nullable().meta({ description: '' }),
            check_rear_image_file_id: z.string().nullable().meta({ description: '' }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
              }),
          })
          .nullable()
          .meta({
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
          }),
        inbound_international_ach_transfer: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
              }),
            destination_country_code: z.string().meta({ description: '' }),
            destination_currency_code: z.string().meta({ description: '' }),
            foreign_exchange_indicator: z.string().meta({ description: '' }),
            foreign_exchange_reference: z.string().nullable().meta({ description: '' }),
            foreign_exchange_reference_indicator: z.string().meta({ description: '' }),
            foreign_payment_amount: z.int().meta({ description: '' }),
            foreign_trace_number: z.string().nullable().meta({ description: '' }),
            international_transaction_type_code: z.string().meta({ description: '' }),
            originating_currency_code: z.string().meta({ description: '' }),
            originating_depository_financial_institution_branch_country: z
              .string()
              .meta({ description: '' }),
            originating_depository_financial_institution_id: z.string().meta({ description: '' }),
            originating_depository_financial_institution_id_qualifier: z
              .string()
              .meta({ description: '' }),
            originating_depository_financial_institution_name: z.string().meta({ description: '' }),
            originator_city: z.string().meta({ description: '' }),
            originator_company_entry_description: z.string().meta({ description: '' }),
            originator_country: z.string().meta({ description: '' }),
            originator_identification: z.string().meta({ description: '' }),
            originator_name: z.string().meta({ description: '' }),
            originator_postal_code: z.string().nullable().meta({ description: '' }),
            originator_state_or_province: z.string().nullable().meta({ description: '' }),
            originator_street_address: z.string().meta({ description: '' }),
            payment_related_information: z.string().nullable().meta({ description: '' }),
            payment_related_information2: z.string().nullable().meta({ description: '' }),
            receiver_city: z.string().meta({ description: '' }),
            receiver_country: z.string().meta({ description: '' }),
            receiver_identification_number: z.string().nullable().meta({ description: '' }),
            receiver_postal_code: z.string().nullable().meta({ description: '' }),
            receiver_state_or_province: z.string().nullable().meta({ description: '' }),
            receiver_street_address: z.string().meta({ description: '' }),
            receiving_company_or_individual_name: z.string().meta({ description: '' }),
            receiving_depository_financial_institution_country: z
              .string()
              .meta({ description: '' }),
            receiving_depository_financial_institution_id: z.string().meta({ description: '' }),
            receiving_depository_financial_institution_id_qualifier: z
              .string()
              .meta({ description: '' }),
            receiving_depository_financial_institution_name: z.string().meta({ description: '' }),
            trace_number: z.string().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        inbound_real_time_payments_transfer_confirmation: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
              }),
            creditor_name: z
              .string()
              .meta({
                description:
                  'The name the sender of the transfer specified as the recipient of the transfer.',
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
              }),
            debtor_account_number: z
              .string()
              .meta({ description: 'The account number of the account that sent the transfer.' }),
            debtor_name: z
              .string()
              .meta({ description: 'The name provided by the sender of the transfer.' }),
            debtor_routing_number: z
              .string()
              .meta({ description: 'The routing number of the account that sent the transfer.' }),
            remittance_information: z
              .string()
              .nullable()
              .meta({ description: 'Additional information included with the transfer.' }),
            transaction_identification: z
              .string()
              .meta({
                description: 'The Real Time Payments network identification of the transfer',
              }),
          })
          .nullable()
          .meta({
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
          }),
        inbound_wire_drawdown_payment: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            beneficiary_address_line1: z.string().nullable().meta({ description: '' }),
            beneficiary_address_line2: z.string().nullable().meta({ description: '' }),
            beneficiary_address_line3: z.string().nullable().meta({ description: '' }),
            beneficiary_name: z.string().nullable().meta({ description: '' }),
            beneficiary_reference: z.string().nullable().meta({ description: '' }),
            description: z.string().meta({ description: '' }),
            input_message_accountability_data: z.string().nullable().meta({ description: '' }),
            originator_address_line1: z.string().nullable().meta({ description: '' }),
            originator_address_line2: z.string().nullable().meta({ description: '' }),
            originator_address_line3: z.string().nullable().meta({ description: '' }),
            originator_name: z.string().nullable().meta({ description: '' }),
            originator_to_beneficiary_information: z.string().nullable().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        inbound_wire_drawdown_payment_reversal: z
          .object({
            amount: z.int().meta({ description: 'The amount that was reversed.' }),
            description: z
              .string()
              .meta({ description: 'The description on the reversal message from Fedwire.' }),
            input_cycle_date: z.iso
              .date()
              .meta({ description: 'The Fedwire cycle date for the wire reversal.' }),
            input_message_accountability_data: z
              .string()
              .meta({ description: 'The Fedwire transaction identifier.' }),
            input_sequence_number: z.string().meta({ description: 'The Fedwire sequence number.' }),
            input_source: z.string().meta({ description: 'The Fedwire input source identifier.' }),
            previous_message_input_cycle_date: z.iso
              .date()
              .meta({
                description: 'The Fedwire cycle date for the wire transfer that was reversed.',
              }),
            previous_message_input_message_accountability_data: z
              .string()
              .meta({
                description:
                  'The Fedwire transaction identifier for the wire transfer that was reversed.',
              }),
            previous_message_input_sequence_number: z
              .string()
              .meta({
                description: 'The Fedwire sequence number for the wire transfer that was reversed.',
              }),
            previous_message_input_source: z
              .string()
              .meta({
                description:
                  'The Fedwire input source identifier for the wire transfer that was reversed.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        inbound_wire_reversal: z
          .object({
            amount: z.int().meta({ description: 'The amount that was reversed.' }),
            description: z
              .string()
              .meta({ description: 'The description on the reversal message from Fedwire.' }),
            financial_institution_to_financial_institution_information: z
              .string()
              .nullable()
              .meta({
                description:
                  'Additional financial institution information included in the wire reversal.',
              }),
            input_cycle_date: z.iso
              .date()
              .meta({ description: 'The Fedwire cycle date for the wire reversal.' }),
            input_message_accountability_data: z
              .string()
              .meta({ description: 'The Fedwire transaction identifier.' }),
            input_sequence_number: z.string().meta({ description: 'The Fedwire sequence number.' }),
            input_source: z.string().meta({ description: 'The Fedwire input source identifier.' }),
            previous_message_input_cycle_date: z.iso
              .date()
              .meta({
                description: 'The Fedwire cycle date for the wire transfer that was reversed.',
              }),
            previous_message_input_message_accountability_data: z
              .string()
              .meta({
                description:
                  'The Fedwire transaction identifier for the wire transfer that was reversed.',
              }),
            previous_message_input_sequence_number: z
              .string()
              .meta({
                description: 'The Fedwire sequence number for the wire transfer that was reversed.',
              }),
            previous_message_input_source: z
              .string()
              .meta({
                description:
                  'The Fedwire input source identifier for the wire transfer that was reversed.',
              }),
            receiver_financial_institution_information: z
              .string()
              .nullable()
              .meta({
                description:
                  'Information included in the wire reversal for the receiving financial institution.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        inbound_wire_transfer: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            beneficiary_address_line1: z.string().nullable().meta({ description: '' }),
            beneficiary_address_line2: z.string().nullable().meta({ description: '' }),
            beneficiary_address_line3: z.string().nullable().meta({ description: '' }),
            beneficiary_name: z.string().nullable().meta({ description: '' }),
            beneficiary_reference: z.string().nullable().meta({ description: '' }),
            description: z.string().meta({ description: '' }),
            input_message_accountability_data: z.string().nullable().meta({ description: '' }),
            originator_address_line1: z.string().nullable().meta({ description: '' }),
            originator_address_line2: z.string().nullable().meta({ description: '' }),
            originator_address_line3: z.string().nullable().meta({ description: '' }),
            originator_name: z.string().nullable().meta({ description: '' }),
            originator_to_beneficiary_information: z.string().nullable().meta({ description: '' }),
            originator_to_beneficiary_information_line1: z
              .string()
              .nullable()
              .meta({ description: '' }),
            originator_to_beneficiary_information_line2: z
              .string()
              .nullable()
              .meta({ description: '' }),
            originator_to_beneficiary_information_line3: z
              .string()
              .nullable()
              .meta({ description: '' }),
            originator_to_beneficiary_information_line4: z
              .string()
              .nullable()
              .meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        interest_payment: z
          .object({
            accrued_on_account_id: z
              .string()
              .nullable()
              .meta({ description: 'The account on which the interest was accrued.' }),
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
              }),
            period_end: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The end of the period for which this transaction paid interest.',
              }),
            period_start: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The start of the period for which this transaction paid interest.',
              }),
          })
          .nullable()
          .meta({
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
          }),
        internal_source: z
          .object({
            amount: z
              .int()
              .meta({
                description:
                  "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
              }),
            currency: z
              .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
              .meta({
                description:
                  'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
              }),
            reason: z
              .enum([
                'bank_migration',
                'cashback',
                'empyreal_adjustment',
                'error',
                'error_correction',
                'fees',
                'interest',
                'sample_funds',
                'sample_funds_return',
              ])
              .meta({ description: '' }),
          })
          .nullable()
          .meta({
            description:
              'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
            examples: [{ amount: 100, currency: 'USD', reason: 'sample_funds' }],
          }),
        sample_funds: z
          .object({
            originator: z.string().meta({ description: 'Where the sample funds came from.' }),
          })
          .nullable()
          .meta({
            description:
              'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
            examples: [{ originator: 'dashboard' }],
          }),
        wire_drawdown_payment_intention: z
          .object({
            account_number: z.string().meta({ description: '' }),
            amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
            message_to_recipient: z.string().meta({ description: '' }),
            routing_number: z.string().meta({ description: '' }),
            transfer_id: z.string().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        wire_drawdown_payment_rejection: z
          .object({ transfer_id: z.string().meta({ description: '' }) })
          .nullable()
          .meta({
            description:
              'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
            examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
          }),
        wire_transfer_intention: z
          .object({
            account_number: z.string().meta({ description: 'The destination account number.' }),
            amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
            message_to_recipient: z
              .string()
              .meta({
                description: "The message that will show on the recipient's bank statement.",
              }),
            routing_number: z
              .string()
              .meta({
                description:
                  "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
              }),
            transfer_id: z.string().meta({ description: '' }),
          })
          .nullable()
          .meta({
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
          }),
        wire_transfer_rejection: z
          .object({ transfer_id: z.string().meta({ description: '' }) })
          .nullable()
          .meta({
            description:
              'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
            examples: [{ transfer_id: 'wire_transfer_5akynk7dqsq25qwk9q2u' }],
          }),
      })
      .meta({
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
      }),
    type: z
      .literal('transaction')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `transaction`.",
      }),
  })
  .meta({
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
  })

export type Transaction = z.infer<typeof TransactionSchema>

export const TransactionListSchema = z
  .object({
    data: z.array(TransactionSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type TransactionList = z.infer<typeof TransactionListSchema>

export const UpdateACardParametersSchema = z
  .object({
    billing_address: z
      .object({
        city: z.string().min(1).max(200).meta({ description: 'The city of the billing address.' }),
        line1: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The first line of the billing address.' }),
        line2: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The second line of the billing address.' })
          .exactOptional(),
        postal_code: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The postal code of the billing address.' }),
        state: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The US state of the billing address.' }),
      })
      .meta({ description: "The card's updated billing address." })
      .exactOptional(),
    description: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The description you choose to give the card.' })
      .exactOptional(),
    digital_wallet: z
      .object({
        card_profile_id: z
          .string()
          .meta({
            description:
              'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
          })
          .exactOptional(),
        email: z
          .string()
          .min(1)
          .max(200)
          .meta({
            description:
              'An email address that can be used to verify the cardholder via one-time passcode over email.',
          })
          .exactOptional(),
        phone: z
          .string()
          .min(1)
          .max(200)
          .meta({
            description:
              'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
      })
      .exactOptional(),
    status: z
      .enum(['active', 'disabled', 'canceled'])
      .meta({ description: 'The status to update the Card with.' })
      .exactOptional(),
  })
  .meta({ examples: [{ description: 'New description' }] })

export type UpdateACardParameters = z.infer<typeof UpdateACardParametersSchema>

export const UpdateALimitParametersSchema = z
  .object({
    status: z
      .enum(['inactive', 'active'])
      .meta({ description: 'The status to update the limit with.' }),
  })
  .meta({ examples: [{ status: 'inactive' }] })

export type UpdateALimitParameters = z.infer<typeof UpdateALimitParametersSchema>

export const UpdateAnAccountNumberParametersSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The name you choose for the Account Number.' })
      .exactOptional(),
    status: z
      .enum(['active', 'disabled', 'canceled'])
      .meta({ description: 'This indicates if transfers can be made to the Account Number.' })
      .exactOptional(),
  })
  .meta({ examples: [{ status: 'disabled' }] })

export type UpdateAnAccountNumberParameters = z.infer<typeof UpdateAnAccountNumberParametersSchema>

export const UpdateAnAccountParametersSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The new name of the Account.' })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'My renamed account' }] })

export type UpdateAnAccountParameters = z.infer<typeof UpdateAnAccountParametersSchema>

export const UpdateAnEventSubscriptionParametersSchema = z
  .object({
    status: z
      .enum(['active', 'disabled', 'deleted'])
      .meta({ description: 'The status to update the Event Subscription with.' })
      .exactOptional(),
  })
  .meta({ examples: [{}] })

export type UpdateAnEventSubscriptionParameters = z.infer<
  typeof UpdateAnEventSubscriptionParametersSchema
>

export const UpdateAnExternalAccountParametersSchema = z
  .object({
    description: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The description you choose to give the external account.' })
      .exactOptional(),
    status: z
      .enum(['active', 'archived'])
      .meta({ description: 'The status of the External Account.' })
      .exactOptional(),
  })
  .meta({ examples: [{ description: 'New description' }] })

export type UpdateAnExternalAccountParameters = z.infer<
  typeof UpdateAnExternalAccountParametersSchema
>

export const WireDrawdownRequestSchema = z
  .object({
    account_number_id: z
      .string()
      .meta({
        description:
          'The Account Number to which the recipient of this request is being requested to send funds.',
      }),
    amount: z.int().meta({ description: 'The amount being requested in cents.' }),
    currency: z
      .string()
      .meta({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
      }),
    fulfillment_transaction_id: z
      .string()
      .nullable()
      .meta({
        description:
          'If the recipient fulfills the drawdown request by sending funds, then this will be the identifier of the corresponding Transaction.',
      }),
    id: z.string().meta({ description: 'The Wire drawdown request identifier.' }),
    message_to_recipient: z
      .string()
      .meta({ description: 'The message the recipient will see as part of the drawdown request.' }),
    recipient_account_number: z
      .string()
      .meta({ description: "The drawdown request's recipient's account number." }),
    recipient_address_line1: z
      .string()
      .nullable()
      .meta({ description: "Line 1 of the drawdown request's recipient's address." }),
    recipient_address_line2: z
      .string()
      .nullable()
      .meta({ description: "Line 2 of the drawdown request's recipient's address." }),
    recipient_address_line3: z
      .string()
      .nullable()
      .meta({ description: "Line 3 of the drawdown request's recipient's address." }),
    recipient_name: z
      .string()
      .nullable()
      .meta({ description: "The drawdown request's recipient's name." }),
    recipient_routing_number: z
      .string()
      .meta({ description: "The drawdown request's recipient's routing number." }),
    status: z
      .enum(['pending_submission', 'pending_response', 'fulfilled', 'refused'])
      .meta({ description: 'The lifecycle status of the drawdown request.' }),
    submission: z
      .object({
        input_message_accountability_data: z
          .string()
          .meta({
            description:
              'The input message accountability data (IMAD) uniquely identifying the submission with Fedwire.',
          }),
      })
      .nullable()
      .meta({
        description:
          'After the drawdown request is submitted to Fedwire, this will contain supplemental details.',
        examples: [{ input_message_accountability_data: '20220118MMQFMP0P000003' }],
      }),
    type: z
      .literal('wire_drawdown_request')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `wire_drawdown_request`.",
      }),
  })
  .meta({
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
  })

export type WireDrawdownRequest = z.infer<typeof WireDrawdownRequestSchema>

export const WireDrawdownRequestListSchema = z
  .object({
    data: z.array(WireDrawdownRequestSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type WireDrawdownRequestList = z.infer<typeof WireDrawdownRequestListSchema>

export const WireTransferSchema = z
  .object({
    account_id: z.string().meta({ description: 'The Account to which the transfer belongs.' }),
    account_number: z.string().meta({ description: 'The destination account number.' }),
    amount: z.int().meta({ description: 'The transfer amount in USD cents.' }),
    approval: z
      .object({
        approved_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
          }),
      })
      .nullable()
      .meta({
        description:
          'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
        examples: [{ approved_at: '2020-01-31T23:59:59Z' }],
      }),
    beneficiary_address_line1: z
      .string()
      .nullable()
      .meta({ description: "The beneficiary's address line 1." }),
    beneficiary_address_line2: z
      .string()
      .nullable()
      .meta({ description: "The beneficiary's address line 2." }),
    beneficiary_address_line3: z
      .string()
      .nullable()
      .meta({ description: "The beneficiary's address line 3." }),
    beneficiary_name: z.string().nullable().meta({ description: "The beneficiary's name." }),
    cancellation: z
      .object({
        canceled_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
          }),
      })
      .nullable()
      .meta({
        description:
          'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
        examples: [{ canceled_at: '2020-01-31T23:59:59Z' }],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      }),
    currency: z
      .enum(['CAD', 'CHF', 'EUR', 'GBP', 'JPY', 'USD'])
      .meta({
        description:
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For wire transfers this is always equal to `usd`.",
      }),
    external_account_id: z
      .string()
      .nullable()
      .meta({
        description: 'The identifier of the External Account the transfer was made to, if any.',
      }),
    id: z.string().meta({ description: "The wire transfer's identifier." }),
    message_to_recipient: z
      .string()
      .nullable()
      .meta({ description: "The message that will show on the recipient's bank statement." }),
    network: z.literal('wire').meta({ description: "The transfer's network." }),
    reversal: z
      .object({
        amount: z.int().meta({ description: 'The amount that was reversed.' }),
        description: z
          .string()
          .meta({ description: 'The description on the reversal message from Fedwire.' }),
        financial_institution_to_financial_institution_information: z
          .string()
          .nullable()
          .meta({
            description:
              'Additional financial institution information included in the wire reversal.',
          }),
        input_cycle_date: z.iso
          .date()
          .meta({ description: 'The Fedwire cycle date for the wire reversal.' }),
        input_message_accountability_data: z
          .string()
          .meta({ description: 'The Fedwire transaction identifier.' }),
        input_sequence_number: z.string().meta({ description: 'The Fedwire sequence number.' }),
        input_source: z.string().meta({ description: 'The Fedwire input source identifier.' }),
        previous_message_input_cycle_date: z.iso
          .date()
          .meta({ description: 'The Fedwire cycle date for the wire transfer that was reversed.' }),
        previous_message_input_message_accountability_data: z
          .string()
          .meta({
            description:
              'The Fedwire transaction identifier for the wire transfer that was reversed.',
          }),
        previous_message_input_sequence_number: z
          .string()
          .meta({
            description: 'The Fedwire sequence number for the wire transfer that was reversed.',
          }),
        previous_message_input_source: z
          .string()
          .meta({
            description:
              'The Fedwire input source identifier for the wire transfer that was reversed.',
          }),
        receiver_financial_institution_information: z
          .string()
          .nullable()
          .meta({
            description:
              'Information included in the wire reversal for the receiving financial institution.',
          }),
      })
      .nullable()
      .meta({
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
      }),
    routing_number: z
      .string()
      .meta({
        description: "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
      }),
    status: z
      .enum([
        'canceled',
        'requires_attention',
        'pending_approval',
        'rejected',
        'reversed',
        'complete',
        'pending_creating',
      ])
      .meta({ description: 'The lifecycle status of the transfer.' }),
    submission: z
      .object({
        input_message_accountability_data: z
          .string()
          .meta({ description: 'The accountability data for the submission.' }),
        submitted_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When this wire transfer was submitted to Fedwire.' }),
      })
      .nullable()
      .meta({
        description:
          'After the transfer is submitted to Fedwire, this will contain supplemental details.',
        examples: [
          {
            input_message_accountability_data: '20220118MMQFMP0P000002',
            submitted_at: '2020-01-31T23:59:59Z',
          },
        ],
      }),
    template_id: z
      .string()
      .nullable()
      .meta({
        description: "If the transfer was created from a template, this will be the template's ID.",
      }),
    transaction_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID for the transaction funding the transfer.' }),
    type: z
      .literal('wire_transfer')
      .meta({
        description:
          "A constant representing the object's type. For this resource it will always be `wire_transfer`.",
      }),
  })
  .meta({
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
  })

export type WireTransfer = z.infer<typeof WireTransferSchema>

export const WireTransferListSchema = z
  .object({
    data: z.array(WireTransferSchema).meta({ description: 'The contents of the list.' }),
    next_cursor: z.string().nullable().meta({ description: 'A pointer to a place in the list.' }),
  })
  .meta({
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
  })

export type WireTransferList = z.infer<typeof WireTransferListSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountNumbersHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    status: z
      .enum(['active', 'disabled', 'canceled'])
      .meta({ description: 'The status to retrieve Account Numbers for.' })
      .exactOptional(),
    account_id: z
      .string()
      .meta({ description: 'Filter Account Numbers to those belonging to the specified Account.' })
      .exactOptional(),
  }),
  response: AccountNumberListSchema,
})

export const postAccountNumbersHandler = defineHandler({
  json: CreateAnAccountNumberParametersSchema,
  response: AccountNumberSchema,
})

export const getAccountNumbersAccountNumberIdHandler = defineHandler({
  param: z.object({
    account_number_id: z
      .string()
      .meta({ description: 'The identifier of the Account Number to retrieve.' }),
  }),
  response: AccountNumberSchema,
})

export const patchAccountNumbersAccountNumberIdHandler = defineHandler({
  param: z.object({
    account_number_id: z.string().meta({ description: 'The identifier of the Account Number.' }),
  }),
  json: UpdateAnAccountNumberParametersSchema,
  response: AccountNumberSchema,
})

export const getAccountStatementsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    account_id: z
      .string()
      .meta({
        description: 'Filter Account Statements to those belonging to the specified Account.',
      })
      .exactOptional(),
    'statement_period_start.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'statement_period_start.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'statement_period_start.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'statement_period_start.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
  }),
  response: AccountStatementListSchema,
})

export const getAccountStatementsAccountStatementIdHandler = defineHandler({
  param: z.object({
    account_statement_id: z
      .string()
      .meta({ description: 'The identifier of the Account Statement to retrieve.' }),
  }),
  response: AccountStatementSchema,
})

export const getAccountTransfersHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    account_id: z
      .string()
      .meta({
        description:
          'Filter Account Transfers to those that originated from the specified Account.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
  }),
  response: AccountTransferListSchema,
})

export const postAccountTransfersHandler = defineHandler({
  json: CreateAnAccountTransferParametersSchema,
  response: AccountTransferSchema,
})

export const getAccountTransfersAccountTransferIdHandler = defineHandler({
  param: z.object({
    account_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the Account Transfer.' }),
  }),
  response: AccountTransferSchema,
})

export const postAccountTransfersAccountTransferIdApproveHandler = defineHandler({
  param: z.object({
    account_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the Account Transfer to approve.' }),
  }),
  response: AccountTransferSchema,
})

export const postAccountTransfersAccountTransferIdCancelHandler = defineHandler({
  param: z.object({
    account_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the pending Account Transfer to cancel.' }),
  }),
  response: AccountTransferSchema,
})

export const getAccountsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    entity_id: z
      .string()
      .meta({ description: 'Filter Accounts for those belonging to the specified Entity.' })
      .exactOptional(),
    status: z
      .enum(['open', 'closed'])
      .meta({ description: 'Filter Accounts for those with the specified status.' })
      .exactOptional(),
  }),
  response: AccountListSchema,
})

export const postAccountsHandler = defineHandler({
  json: CreateAnAccountParametersSchema,
  response: AccountSchema,
})

export const getAccountsAccountIdHandler = defineHandler({
  param: z.object({
    account_id: z.string().meta({ description: 'The identifier of the Account to retrieve.' }),
  }),
  response: AccountSchema,
})

export const patchAccountsAccountIdHandler = defineHandler({
  param: z.object({
    account_id: z.string().meta({ description: 'The identifier of the Account to update.' }),
  }),
  json: UpdateAnAccountParametersSchema,
  response: AccountSchema,
})

export const postAccountsAccountIdCloseHandler = defineHandler({
  param: z.object({
    account_id: z.string().meta({ description: 'The identifier of the Account to close.' }),
  }),
  response: AccountSchema,
})

export const getAchPrenotificationsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
  }),
  response: AchPrenotificationListSchema,
})

export const postAchPrenotificationsHandler = defineHandler({
  json: CreateAnAchPrenotificationParametersSchema,
  response: AchPrenotificationSchema,
})

export const getAchPrenotificationsAchPrenotificationIdHandler = defineHandler({
  param: z.object({
    ach_prenotification_id: z
      .string()
      .meta({ description: 'The identifier of the ACH Prenotification to retrieve.' }),
  }),
  response: AchPrenotificationSchema,
})

export const getAchTransfersHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    account_id: z
      .string()
      .meta({
        description: 'Filter ACH Transfers to those that originated from the specified Account.',
      })
      .exactOptional(),
    external_account_id: z
      .string()
      .meta({
        description: 'Filter ACH Transfers to those made to the specified External Account.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
  }),
  response: AchTransferListSchema,
})

export const postAchTransfersHandler = defineHandler({
  json: CreateAnAchTransferParametersSchema,
  response: AchTransferSchema,
})

export const getAchTransfersAchTransferIdHandler = defineHandler({
  param: z.object({
    ach_transfer_id: z.string().meta({ description: 'The identifier of the ACH Transfer.' }),
  }),
  response: AchTransferSchema,
})

export const postAchTransfersAchTransferIdApproveHandler = defineHandler({
  param: z.object({
    ach_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the ACH Transfer to approve.' }),
  }),
  response: AchTransferSchema,
})

export const postAchTransfersAchTransferIdCancelHandler = defineHandler({
  param: z.object({
    ach_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the pending ACH Transfer to cancel.' }),
  }),
  response: AchTransferSchema,
})

export const getCardDisputesHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'status.in': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['pending_reviewing', 'accepted', 'rejected'])),
      )
      .meta({
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      })
      .exactOptional(),
  }),
  response: CardDisputeListSchema,
})

export const postCardDisputesHandler = defineHandler({
  json: CreateACardDisputeParametersSchema,
  response: CardDisputeSchema,
})

export const getCardDisputesCardDisputeIdHandler = defineHandler({
  param: z.object({
    card_dispute_id: z.string().meta({ description: 'The identifier of the Card Dispute.' }),
  }),
  response: CardDisputeSchema,
})

export const getCardProfilesHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    'status.in': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['pending', 'rejected', 'active', 'archived'])),
      )
      .meta({
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      })
      .exactOptional(),
  }),
  response: CardProfileListSchema,
})

export const postCardProfilesHandler = defineHandler({
  json: CreateACardProfileParametersSchema,
  response: CardProfileSchema,
})

export const getCardProfilesCardProfileIdHandler = defineHandler({
  param: z.object({
    card_profile_id: z.string().meta({ description: 'The identifier of the Card Profile.' }),
  }),
  response: CardProfileSchema,
})

export const getCardsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    account_id: z
      .string()
      .meta({ description: 'Filter Cards to ones belonging to the specified Account.' })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
  }),
  response: CardListSchema,
})

export const postCardsHandler = defineHandler({
  json: CreateACardParametersSchema,
  response: CardSchema,
})

export const getCardsCardIdHandler = defineHandler({
  param: z.object({ card_id: z.string().meta({ description: 'The identifier of the Card.' }) }),
  response: CardSchema,
})

export const patchCardsCardIdHandler = defineHandler({
  param: z.object({ card_id: z.string().meta({ description: 'The card identifier.' }) }),
  json: UpdateACardParametersSchema,
  response: CardSchema,
})

export const getCardsCardIdDetailsHandler = defineHandler({
  param: z.object({
    card_id: z
      .string()
      .meta({ description: 'The identifier of the Card to retrieve details for.' }),
  }),
  response: CardDetailsSchema,
})

export const getCheckDepositsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    account_id: z
      .string()
      .meta({ description: 'Filter Check Deposits to those belonging to the specified Account.' })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
  }),
  response: CheckDepositListSchema,
})

export const postCheckDepositsHandler = defineHandler({
  json: CreateACheckDepositParametersSchema,
  response: CheckDepositSchema,
})

export const getCheckDepositsCheckDepositIdHandler = defineHandler({
  param: z.object({
    check_deposit_id: z
      .string()
      .meta({ description: 'The identifier of the Check Deposit to retrieve.' }),
  }),
  response: CheckDepositSchema,
})

export const getCheckTransfersHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    account_id: z
      .string()
      .meta({
        description: 'Filter Check Transfers to those that originated from the specified Account.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
  }),
  response: CheckTransferListSchema,
})

export const postCheckTransfersHandler = defineHandler({
  json: CreateACheckTransferParametersSchema,
  response: CheckTransferSchema,
})

export const getCheckTransfersCheckTransferIdHandler = defineHandler({
  param: z.object({
    check_transfer_id: z.string().meta({ description: 'The identifier of the Check Transfer.' }),
  }),
  response: CheckTransferSchema,
})

export const postCheckTransfersCheckTransferIdApproveHandler = defineHandler({
  param: z.object({
    check_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the Check Transfer to approve.' }),
  }),
  response: CheckTransferSchema,
})

export const postCheckTransfersCheckTransferIdCancelHandler = defineHandler({
  param: z.object({
    check_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the pending Check Transfer to cancel.' }),
  }),
  response: CheckTransferSchema,
})

export const postCheckTransfersCheckTransferIdStopPaymentHandler = defineHandler({
  param: z.object({
    check_transfer_id: z.string().meta({ description: 'The identifier of the Check Transfer.' }),
  }),
  response: CheckTransferSchema,
})

export const getDeclinedTransactionsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    account_id: z
      .string()
      .meta({
        description: 'Filter Declined Transactions to ones belonging to the specified Account.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    route_id: z
      .string()
      .meta({
        description: 'Filter Declined Transactions to those belonging to the specified route.',
      })
      .exactOptional(),
  }),
  response: DeclinedTransactionListSchema,
})

export const getDeclinedTransactionsDeclinedTransactionIdHandler = defineHandler({
  param: z.object({
    declined_transaction_id: z
      .string()
      .meta({ description: 'The identifier of the Declined Transaction.' }),
  }),
  response: DeclinedTransactionSchema,
})

export const getDigitalWalletTokensHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    card_id: z
      .string()
      .meta({
        description: 'Filter Digital Wallet Tokens to ones belonging to the specified Card.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
  }),
  response: DigitalWalletTokenListSchema,
})

export const getDigitalWalletTokensDigitalWalletTokenIdHandler = defineHandler({
  param: z.object({
    digital_wallet_token_id: z
      .string()
      .meta({ description: 'The identifier of the Digital Wallet Token.' }),
  }),
  response: DigitalWalletTokenSchema,
})

export const getDocumentsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    entity_id: z
      .string()
      .meta({ description: 'Filter Documents to ones belonging to the specified Entity.' })
      .exactOptional(),
    'category.in': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('form_1099_int')),
      )
      .meta({
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
  }),
  response: DocumentListSchema,
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: z.object({
    document_id: z.string().meta({ description: 'The identifier of the Document to retrieve.' }),
  }),
  response: DocumentSchema,
})

export const getEntitiesHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
  }),
  response: EntityListSchema,
})

export const postEntitiesHandler = defineHandler({
  json: CreateAnEntityParametersSchema,
  response: EntitySchema,
})

export const getEntitiesEntityIdHandler = defineHandler({
  param: z.object({
    entity_id: z.string().meta({ description: 'The identifier of the Entity to retrieve.' }),
  }),
  response: EntitySchema,
})

export const postEntitiesEntityIdSupplementalDocumentsHandler = defineHandler({
  param: z.object({
    entity_id: z.string().meta({ description: 'The identifier of the Entity to retrieve.' }),
  }),
  json: CreateASupplementalDocumentForAnEntityParametersSchema,
  response: EntitySchema,
})

export const getEventSubscriptionsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
  }),
  response: EventSubscriptionListSchema,
})

export const postEventSubscriptionsHandler = defineHandler({
  json: CreateAnEventSubscriptionParametersSchema,
  response: EventSubscriptionSchema,
})

export const getEventSubscriptionsEventSubscriptionIdHandler = defineHandler({
  param: z.object({
    event_subscription_id: z
      .string()
      .meta({ description: 'The identifier of the Event Subscription.' }),
  }),
  response: EventSubscriptionSchema,
})

export const patchEventSubscriptionsEventSubscriptionIdHandler = defineHandler({
  param: z.object({
    event_subscription_id: z
      .string()
      .meta({ description: 'The identifier of the Event Subscription.' }),
  }),
  json: UpdateAnEventSubscriptionParametersSchema,
  response: EventSubscriptionSchema,
})

export const getEventsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'category.in': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .meta({
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      })
      .exactOptional(),
    associated_object_id: z
      .string()
      .meta({
        description: 'Filter Events to those belonging to the object with the provided identifier.',
      })
      .exactOptional(),
  }),
  response: EventListSchema,
})

export const getEventsEventIdHandler = defineHandler({
  param: z.object({ event_id: z.string().meta({ description: 'The identifier of the Event.' }) }),
  response: EventSchema,
})

export const getExternalAccountsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    'status.in': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['active', 'archived'])),
      )
      .meta({
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      })
      .exactOptional(),
  }),
  response: ExternalAccountListSchema,
})

export const postExternalAccountsHandler = defineHandler({
  json: CreateAnExternalAccountParametersSchema,
  response: ExternalAccountSchema,
})

export const getExternalAccountsExternalAccountIdHandler = defineHandler({
  param: z.object({
    external_account_id: z
      .string()
      .meta({ description: 'The identifier of the External Account.' }),
  }),
  response: ExternalAccountSchema,
})

export const patchExternalAccountsExternalAccountIdHandler = defineHandler({
  param: z.object({
    external_account_id: z.string().meta({ description: 'The external account identifier.' }),
  }),
  json: UpdateAnExternalAccountParametersSchema,
  response: ExternalAccountSchema,
})

export const getFilesHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'purpose.in': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .meta({
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      })
      .exactOptional(),
  }),
  response: FileListSchema,
})

export const postFilesHandler = defineHandler({
  form: CreateAFileParametersSchema,
  response: FileSchema,
})

export const getFilesFileIdHandler = defineHandler({
  param: z.object({ file_id: z.string().meta({ description: 'The identifier of the File.' }) }),
  response: FileSchema,
})

export const getGroupsCurrentHandler = defineHandler({ response: GroupSchema })

export const getInboundAchTransferReturnsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
  }),
  response: InboundAchTransferReturnListSchema,
})

export const postInboundAchTransferReturnsHandler = defineHandler({
  json: CreateAnAchReturnParametersSchema,
  response: InboundAchTransferReturnSchema,
})

export const getInboundAchTransferReturnsInboundAchTransferReturnIdHandler = defineHandler({
  param: z.object({
    inbound_ach_transfer_return_id: z
      .string()
      .meta({ description: 'The identifier of the Inbound ACH Transfer Return to retrieve.' }),
  }),
  response: InboundAchTransferReturnSchema,
})

export const getInboundWireDrawdownRequestsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
  }),
  response: InboundWireDrawdownRequestListSchema,
})

export const getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdHandler = defineHandler({
  param: z.object({
    inbound_wire_drawdown_request_id: z
      .string()
      .meta({ description: 'The identifier of the Inbound Wire Drawdown Request to retrieve.' }),
  }),
  response: InboundWireDrawdownRequestSchema,
})

export const getLimitsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    model_id: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The model to retrieve limits for.' })
      .exactOptional(),
    status: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The status to retrieve limits for.' })
      .exactOptional(),
  }),
  response: LimitListSchema,
})

export const postLimitsHandler = defineHandler({
  json: CreateALimitParametersSchema,
  response: LimitSchema,
})

export const getLimitsLimitIdHandler = defineHandler({
  param: z.object({
    limit_id: z.string().meta({ description: 'The identifier of the Limit to retrieve.' }),
  }),
  response: LimitSchema,
})

export const patchLimitsLimitIdHandler = defineHandler({
  param: z.object({ limit_id: z.string().meta({ description: 'The limit to update.' }) }),
  json: UpdateALimitParametersSchema,
  response: LimitSchema,
})

export const getOauthConnectionsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
  }),
  response: OauthConnectionListSchema,
})

export const getOauthConnectionsOauthConnectionIdHandler = defineHandler({
  param: z.object({
    oauth_connection_id: z
      .string()
      .meta({ description: 'The identifier of the OAuth Connection.' }),
  }),
  response: OauthConnectionSchema,
})

export const getPendingTransactionsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    account_id: z
      .string()
      .meta({
        description: 'Filter pending transactions to those belonging to the specified Account.',
      })
      .exactOptional(),
    route_id: z
      .string()
      .meta({
        description: 'Filter pending transactions to those belonging to the specified Route.',
      })
      .exactOptional(),
    source_id: z
      .string()
      .meta({ description: 'Filter pending transactions to those caused by the specified source.' })
      .exactOptional(),
    'status.in': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['pending', 'complete'])),
      )
      .meta({
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      })
      .exactOptional(),
  }),
  response: PendingTransactionListSchema,
})

export const getPendingTransactionsPendingTransactionIdHandler = defineHandler({
  param: z.object({
    pending_transaction_id: z
      .string()
      .meta({ description: 'The identifier of the Pending Transaction.' }),
  }),
  response: PendingTransactionSchema,
})

export const getRealTimeDecisionsRealTimeDecisionIdHandler = defineHandler({
  param: z.object({
    real_time_decision_id: z
      .string()
      .meta({ description: 'The identifier of the Real-Time Decision.' }),
  }),
  response: RealTimeDecisionSchema,
})

export const postRealTimeDecisionsRealTimeDecisionIdActionHandler = defineHandler({
  param: z.object({
    real_time_decision_id: z
      .string()
      .meta({ description: 'The identifier of the Real-Time Decision.' }),
  }),
  json: ActionARealTimeDecisionParametersSchema,
  response: RealTimeDecisionSchema,
})

export const getRoutingNumbersHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    routing_number: z
      .string()
      .length(9)
      .meta({ description: 'Filter financial institutions by routing number.' }),
  }),
  response: RoutingNumberListSchema,
})

export const postSimulationsAccountStatementsHandler = defineHandler({
  json: SimulateAnAccountStatementBeingCreatedParametersSchema,
  response: AccountStatementSchema,
})

export const postSimulationsAccountTransfersAccountTransferIdCompleteHandler = defineHandler({
  param: z.object({
    account_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the Account Transfer you wish to complete.' }),
  }),
  response: AccountTransferSchema,
})

export const postSimulationsAchTransfersAchTransferIdReturnHandler = defineHandler({
  param: z.object({
    ach_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the ACH Transfer you wish to return.' }),
  }),
  json: ReturnASandboxAchTransferParametersSchema,
  response: AchTransferSchema,
})

export const postSimulationsAchTransfersAchTransferIdSubmitHandler = defineHandler({
  param: z.object({
    ach_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the ACH Transfer you wish to submit.' }),
  }),
  response: AchTransferSchema,
})

export const postSimulationsCardAuthorizationsHandler = defineHandler({
  json: SimulateAnAuthorizationOnACardParametersSchema,
  response: InboundCardAuthorizationSimulationResultSchema,
})

export const postSimulationsCardDisputesCardDisputeIdActionHandler = defineHandler({
  param: z.object({
    card_dispute_id: z.string().meta({ description: 'The dispute you would like to action.' }),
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
  param: z.object({
    check_deposit_id: z
      .string()
      .meta({ description: 'The identifier of the Check Deposit you wish to reject.' }),
  }),
  response: CheckDepositSchema,
})

export const postSimulationsCheckDepositsCheckDepositIdReturnHandler = defineHandler({
  param: z.object({
    check_deposit_id: z
      .string()
      .meta({ description: 'The identifier of the Check Deposit you wish to return.' }),
  }),
  response: CheckDepositSchema,
})

export const postSimulationsCheckDepositsCheckDepositIdSubmitHandler = defineHandler({
  param: z.object({
    check_deposit_id: z
      .string()
      .meta({ description: 'The identifier of the Check Deposit you wish to submit.' }),
  }),
  response: CheckDepositSchema,
})

export const postSimulationsCheckTransfersCheckTransferIdDepositHandler = defineHandler({
  param: z.object({
    check_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the Check Transfer you wish to mark deposited.' }),
  }),
  response: CheckTransferSchema,
})

export const postSimulationsCheckTransfersCheckTransferIdMailHandler = defineHandler({
  param: z.object({
    check_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the Check Transfer you wish to mail.' }),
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
  param: z.object({
    wire_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the Wire Transfer you wish to reverse.' }),
  }),
  response: WireTransferSchema,
})

export const postSimulationsWireTransfersWireTransferIdSubmitHandler = defineHandler({
  param: z.object({
    wire_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the Wire Transfer you wish to submit.' }),
  }),
  response: WireTransferSchema,
})

export const getTransactionsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    account_id: z
      .string()
      .meta({ description: 'Filter Transactions for those belonging to the specified Account.' })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'category.in': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .meta({
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      })
      .exactOptional(),
    route_id: z
      .string()
      .meta({ description: 'Filter Transactions for those belonging to the specified route.' })
      .exactOptional(),
  }),
  response: TransactionListSchema,
})

export const getTransactionsTransactionIdHandler = defineHandler({
  param: z.object({
    transaction_id: z
      .string()
      .meta({ description: 'The identifier of the Transaction to retrieve.' }),
  }),
  response: TransactionSchema,
})

export const getWireDrawdownRequestsHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
  }),
  response: WireDrawdownRequestListSchema,
})

export const postWireDrawdownRequestsHandler = defineHandler({
  json: CreateAWireDrawdownRequestParametersSchema,
  response: WireDrawdownRequestSchema,
})

export const getWireDrawdownRequestsWireDrawdownRequestIdHandler = defineHandler({
  param: z.object({
    wire_drawdown_request_id: z
      .string()
      .meta({ description: 'The identifier of the Wire Drawdown Request to retrieve.' }),
  }),
  response: WireDrawdownRequestSchema,
})

export const getWireTransfersHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Return the page of entries after this one.' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      })
      .exactOptional(),
    account_id: z
      .string()
      .meta({ description: 'Filter Wire Transfers to those belonging to the specified Account.' })
      .exactOptional(),
    external_account_id: z
      .string()
      .meta({
        description: 'Filter Wire Transfers to those made to the specified External Account.',
      })
      .exactOptional(),
    'created_at.after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_after': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
    'created_at.on_or_before': z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      })
      .exactOptional(),
  }),
  response: WireTransferListSchema,
})

export const postWireTransfersHandler = defineHandler({
  json: CreateAWireTransferParametersSchema,
  response: WireTransferSchema,
})

export const getWireTransfersWireTransferIdHandler = defineHandler({
  param: z.object({
    wire_transfer_id: z.string().meta({ description: 'The identifier of the Wire Transfer.' }),
  }),
  response: WireTransferSchema,
})

export const postWireTransfersWireTransferIdApproveHandler = defineHandler({
  param: z.object({
    wire_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the Wire Transfer to approve.' }),
  }),
  response: WireTransferSchema,
})

export const postWireTransfersWireTransferIdCancelHandler = defineHandler({
  param: z.object({
    wire_transfer_id: z
      .string()
      .meta({ description: 'The identifier of the pending Wire Transfer to cancel.' }),
  }),
  response: WireTransferSchema,
})
