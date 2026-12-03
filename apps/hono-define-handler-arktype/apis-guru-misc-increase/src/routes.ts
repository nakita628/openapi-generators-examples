import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountSchema = type({
  balances: type({
    available_balance: type('number.integer').describe(
      "The Account's available balance, representing the current balance less any open Pending Transactions on the Account.",
    ),
    current_balance: type('number.integer').describe(
      "The Account's current balance, representing the sum of all posted Transactions on the Account.",
    ),
  }).describe(
    "The Account's balances in the minor unit of its currency. For dollars, for example, these values will represent cents.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account was created.',
  ),
  currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Account currency.',
  ),
  entity_id: type('string | null').describe(
    'The identifier for the Entity the Account belongs to.',
  ),
  id: type('string').describe('The Account identifier.'),
  informational_entity_id: type('string | null').describe(
    'The identifier of an Entity that, while not owning the Account, is associated with its activity.',
  ),
  interest_accrued: type('string').describe(
    'The interest accrued but not yet paid, expressed as a string containing a floating-point value.',
  ),
  interest_accrued_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The latest [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which interest was accrued.',
    ),
  name: type('string').describe('The name you choose for the Account.'),
  status: type("'open' | 'closed'").describe('The status of the Account.'),
  type: type("'account'").describe(
    "A constant representing the object's type. For this resource it will always be `account`.",
  ),
}).describe(
  'Accounts are your bank accounts with Increase. They store money, receive transfers, and send payments. They earn interest and have depository insurance.',
)

export type Account = typeof AccountSchema.infer

export const AccountListSchema = type({
  data: type(AccountSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Account objects')

export type AccountList = typeof AccountListSchema.infer

export const AccountNumberSchema = type({
  account_id: type('string').describe(
    'The identifier for the account this Account Number belongs to.',
  ),
  account_number: type('string').describe('The account number.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Number was created.',
  ),
  id: type('string').describe('The Account Number identifier.'),
  name: type('string').describe('The name you choose for the Account Number.'),
  routing_number: type('string').describe(
    "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
  ),
  status: type("'active' | 'disabled' | 'canceled'").describe(
    'This indicates if payments can be made to the Account Number.',
  ),
  type: type("'account_number'").describe(
    "A constant representing the object's type. For this resource it will always be `account_number`.",
  ),
}).describe(
  'Each account can have multiple account and routing numbers. We recommend that you use a set per vendor. This is similar to how you use different passwords for different websites. Account numbers can also be used to seamlessly reconcile inbound payments. Generating a unique account number per vendor ensures you always know the originator of an incoming payment.',
)

export type AccountNumber = typeof AccountNumberSchema.infer

export const AccountNumberListSchema = type({
  data: type(AccountNumberSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Account Number objects')

export type AccountNumberList = typeof AccountNumberListSchema.infer

export const AccountStatementSchema = type({
  account_id: type('string').describe(
    'The identifier for the Account this Account Statement belongs to.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Account Statement was created.',
  ),
  ending_balance: type('number.integer').describe(
    "The Account's balance at the start of its statement period.",
  ),
  file_id: type('string').describe('The identifier of the File containing a PDF of the statement.'),
  id: type('string').describe('The Account Statement identifier.'),
  starting_balance: type('number.integer').describe(
    "The Account's balance at the start of its statement period.",
  ),
  statement_period_end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the end of the period the Account Statement covers.',
  ),
  statement_period_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time representing the start of the period the Account Statement covers.',
  ),
  type: type("'account_statement'").describe(
    "A constant representing the object's type. For this resource it will always be `account_statement`.",
  ),
}).describe(
  "Account Statements are generated monthly for every active Account. You can access the statement's data via the API or retrieve a PDF with its details via its associated File.",
)

export type AccountStatement = typeof AccountStatementSchema.infer

export const AccountStatementListSchema = type({
  data: type(AccountStatementSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Account Statement objects')

export type AccountStatementList = typeof AccountStatementListSchema.infer

export const AccountTransferSchema = type({
  account_id: type('string').describe('The Account to which the transfer belongs.'),
  amount: type('number.integer').describe(
    'The transfer amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
  ),
  approval: type(
    type({
      approved_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
    ),
  cancellation: type(
    type({
      canceled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
  ),
  currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
  ),
  description: type('string').describe('The description that will show on the transactions.'),
  destination_account_id: type('string').describe("The destination account's identifier."),
  destination_transaction_id: type('string | null').describe(
    'The ID for the transaction receiving the transfer.',
  ),
  id: type('string').describe("The account transfer's identifier."),
  network: type("'account'").describe("The transfer's network."),
  status: type(
    "'pending_submission' | 'pending_approval' | 'canceled' | 'requires_attention' | 'flagged_by_operator' | 'complete'",
  ).describe('The lifecycle status of the transfer.'),
  template_id: type('string | null').describe(
    "If the transfer was created from a template, this will be the template's ID.",
  ),
  transaction_id: type('string | null').describe(
    'The ID for the transaction funding the transfer.',
  ),
  type: type("'account_transfer'").describe(
    "A constant representing the object's type. For this resource it will always be `account_transfer`.",
  ),
}).describe('Account transfers move funds between your own accounts at Increase.')

export type AccountTransfer = typeof AccountTransferSchema.infer

export const AccountTransferListSchema = type({
  data: type(AccountTransferSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Account Transfer objects')

export type AccountTransferList = typeof AccountTransferListSchema.infer

export const AchPrenotificationSchema = type({
  account_number: type('string').describe('The destination account number.'),
  addendum: type('string | null').describe('Additional information for the recipient.'),
  company_descriptive_date: type('string | null').describe(
    'The description of the date of the notification.',
  ),
  company_discretionary_data: type('string | null').describe(
    'Optional data associated with the notification.',
  ),
  company_entry_description: type('string | null').describe('The description of the notification.'),
  company_name: type('string | null').describe('The name by which you know the company.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the prenotification was created.',
  ),
  credit_debit_indicator: type("'credit' | 'debit' | null").describe(
    'If the notification is for a future credit or debit.',
  ),
  effective_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.'),
  id: type('string').describe("The ACH Prenotification's identifier."),
  prenotification_return: type(
    type({
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Prenotification was returned.',
      ),
      return_reason_code: type('string').describe('Why the Prenotification was returned.'),
    }),
  )
    .or('null')
    .describe('If your prenotification is returned, this will contain details of the return.'),
  routing_number: type('string').describe(
    "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
  ),
  status: type("'pending_submitting' | 'requires_attention' | 'returned' | 'submitted'").describe(
    'The lifecycle status of the ACH Prenotification.',
  ),
  type: type("'ach_prenotification'").describe(
    "A constant representing the object's type. For this resource it will always be `ach_prenotification`.",
  ),
}).describe(
  'ACH Prenotifications are one way you can verify account and routing numbers by Automated Clearing House (ACH).',
)

export type AchPrenotification = typeof AchPrenotificationSchema.infer

export const AchPrenotificationListSchema = type({
  data: type(AchPrenotificationSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of ACH Prenotification objects')

export type AchPrenotificationList = typeof AchPrenotificationListSchema.infer

export const AchTransferSchema = type({
  account_id: type('string').describe('The Account to which the transfer belongs.'),
  account_number: type('string').describe('The destination account number.'),
  addendum: type('string | null').describe(
    'Additional information that will be sent to the recipient.',
  ),
  amount: type('number.integer').describe(
    'The transfer amount in USD cents. A positive amount indicates a credit transfer pushing funds to the receiving account. A negative amount indicates a debit transfer pulling funds from the receiving account.',
  ),
  approval: type(
    type({
      approved_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
    ),
  cancellation: type(
    type({
      canceled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
    ),
  company_descriptive_date: type('string | null').describe(
    'The description of the date of the transfer.',
  ),
  company_discretionary_data: type('string | null').describe(
    'The data you chose to associate with the transfer.',
  ),
  company_entry_description: type('string | null').describe(
    'The description of the transfer you set to be shown to the recipient.',
  ),
  company_name: type('string | null').describe('The name by which the recipient knows you.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
  ),
  currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For ACH transfers this is always equal to `usd`.",
  ),
  external_account_id: type('string | null').describe(
    'The identifier of the External Account the transfer was made to, if any.',
  ),
  funding: type("'checking' | 'savings'").describe(
    'The type of the account to which the transfer will be sent.',
  ),
  id: type('string').describe("The ACH transfer's identifier."),
  individual_id: type('string | null').describe('Your identifer for the transfer recipient.'),
  individual_name: type('string | null').describe(
    "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
  ),
  network: type("'ach'").describe("The transfer's network."),
  notification_of_change: type(
    type({
      change_code: type('string').describe('The type of change that occurred.'),
      corrected_data: type('string').describe('The corrected data.'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the notification occurred.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If the receiving bank accepts the transfer but notifies that future transfers should use different details, this will contain those details.',
    ),
  return: type(
    type({
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
      ),
      return_reason_code: type
        .enumerated(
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
        )
        .describe('Why the ACH Transfer was returned.'),
      transaction_id: type('string').describe(
        'The identifier of the Tranasaction associated with this return.',
      ),
      transfer_id: type('string').describe(
        'The identifier of the ACH Transfer associated with this return.',
      ),
    }),
  )
    .or('null')
    .describe('If your transfer is returned, this will contain details of the return.'),
  routing_number: type('string').describe(
    "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
  ),
  standard_entry_class_code: type(
    "'corporate_credit_or_debit' | 'prearranged_payments_and_deposit' | 'internet_initiated'",
  ).describe('The Standard Entry Class (SEC) code to use for the transfer.'),
  statement_descriptor: type('string').describe(
    "The descriptor that will show on the recipient's bank statement.",
  ),
  status: type(
    "'pending_approval' | 'canceled' | 'pending_submission' | 'submitted' | 'returned' | 'requires_attention' | 'rejected'",
  ).describe('The lifecycle status of the transfer.'),
  submission: type(
    type({
      submitted_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the ACH transfer was sent to FedACH.'),
      trace_number: type('string').describe('The trace number for the submission.'),
    }),
  )
    .or('null')
    .describe('After the transfer is submitted to FedACH, this will contain supplemental details.'),
  template_id: type('string | null').describe(
    "If the transfer was created from a template, this will be the template's ID.",
  ),
  transaction_id: type('string | null').describe(
    'The ID for the transaction funding the transfer.',
  ),
  type: type("'ach_transfer'").describe(
    "A constant representing the object's type. For this resource it will always be `ach_transfer`.",
  ),
}).describe(
  'ACH transfers move funds between your Increase account and any other account accessible by the Automated Clearing House (ACH).',
)

export type AchTransfer = typeof AchTransferSchema.infer

export const AchTransferListSchema = type({
  data: type(AchTransferSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of ACH Transfer objects')

export type AchTransferList = typeof AchTransferListSchema.infer

export const ActionARealTimeDecisionParametersSchema = type({
  'card_authorization?': type({
    decision: type("'approve' | 'decline'").describe(
      'Whether the card authorization should be approved or declined.',
    ),
  }).describe(
    'If the Real-Time Decision relates to a card authorization attempt, this object contains your response to the authorization.',
  ),
  'digital_wallet_authentication?': type({
    result: type("'success' | 'failure'").describe(
      'Whether your application was able to deliver the one-time passcode.',
    ),
  }).describe(
    'If the Real-Time Decision relates to a digital wallet authentication attempt, this object contains your response to the authentication.',
  ),
  'digital_wallet_token?': type({
    'approval?': type({
      card_profile_id: type('string').describe(
        'The identifier of the Card Profile to assign to the Digital Wallet token.',
      ),
      'email?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'An email address that can be used to verify the cardholder via one-time passcode.',
        ),
      'phone?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
        ),
    }).describe(
      'If your application approves the provisioning attempt, this contains metadata about the digital wallet token that will be generated.',
    ),
    'decline?': type({
      'reason?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'Why the tokenization attempt was declined. This is for logging purposes only and is not displayed to the end-user.',
        ),
    }).describe(
      'If your application declines the provisioning attempt, this contains details about the decline.',
    ),
  }).describe(
    'If the Real-Time Decision relates to a digital wallet token provisioning attempt, this object contains your response to the attempt.',
  ),
})

export type ActionARealTimeDecisionParameters = typeof ActionARealTimeDecisionParametersSchema.infer

export const CardSchema = type({
  account_id: type('string').describe('The identifier for the account this card belongs to.'),
  billing_address: type({
    city: type('string | null').describe('The city of the billing address.'),
    line1: type('string | null').describe('The first line of the billing address.'),
    line2: type('string | null').describe('The second line of the billing address.'),
    postal_code: type('string | null').describe('The postal code of the billing address.'),
    state: type('string | null').describe('The US state of the billing address.'),
  }).describe("The Card's billing address."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
  ),
  description: type('string | null').describe("The card's description for display purposes."),
  digital_wallet: type(
    type({
      card_profile_id: type('string | null').describe(
        'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
      ),
      email: type('string | null').describe(
        'An email address that can be used to verify the cardholder via one-time passcode over email.',
      ),
      phone: type('string | null').describe(
        'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
      ),
    }),
  )
    .or('null')
    .describe(
      'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
    ),
  expiration_month: type('number.integer').describe(
    'The month the card expires in M format (e.g., August is 8).',
  ),
  expiration_year: type('number.integer').describe(
    'The year the card expires in YYYY format (e.g., 2025).',
  ),
  id: type('string').describe('The card identifier.'),
  last4: type('string').describe("The last 4 digits of the Card's Primary Account Number."),
  status: type("'active' | 'disabled' | 'canceled'").describe(
    'This indicates if payments can be made with the card.',
  ),
  type: type("'card'").describe(
    "A constant representing the object's type. For this resource it will always be `card`.",
  ),
}).describe(
  "Cards are commercial credit cards. They'll immediately work for online purchases after you create them. All cards maintain a credit limit of 100% of the Account’s available balance at the time of transaction. Funds are deducted from the Account upon transaction settlement.",
)

export type Card = typeof CardSchema.infer

export const CardDetailsSchema = type({
  card_id: type('string').describe(
    'The identifier for the Card for which sensitive details have been returned.',
  ),
  expiration_month: type('number.integer').describe(
    'The month the card expires in M format (e.g., August is 8).',
  ),
  expiration_year: type('number.integer').describe(
    'The year the card expires in YYYY format (e.g., 2025).',
  ),
  primary_account_number: type('string').describe('The card number.'),
  type: type("'card_details'").describe(
    "A constant representing the object's type. For this resource it will always be `card_details`.",
  ),
  verification_code: type('string').describe(
    "The three-digit verification code for the card. It's also known as the Card Verification Code (CVC), the Card Verification Value (CVV), or the Card Identification (CID).",
  ),
}).describe('An object containing the sensitive details (card number, cvc, etc) for a Card.')

export type CardDetails = typeof CardDetailsSchema.infer

export const CardDisputeSchema = type({
  acceptance: type(
    type({
      accepted_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
      ),
      card_dispute_id: type('string').describe(
        'The identifier of the Card Dispute that was accepted.',
      ),
      transaction_id: type('string | null').describe(
        'The identifier of the Transaction that was created to return the disputed funds to your account.',
      ),
    }),
  )
    .or('null')
    .describe(
      "If the Card Dispute's status is `accepted`, this will contain details of the successful dispute.",
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
  ),
  disputed_transaction_id: type('string').describe(
    'The identifier of the Transaction that was disputed.',
  ),
  explanation: type('string').describe('Why you disputed the Transaction in question.'),
  id: type('string').describe('The Card Dispute identifier.'),
  rejection: type(
    type({
      card_dispute_id: type('string').describe(
        'The identifier of the Card Dispute that was rejected.',
      ),
      explanation: type('string').describe('Why the Card Dispute was rejected.'),
      rejected_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was rejected.',
      ),
    }),
  )
    .or('null')
    .describe(
      "If the Card Dispute's status is `rejected`, this will contain details of the unsuccessful dispute.",
    ),
  status: type("'pending_reviewing' | 'accepted' | 'rejected'").describe(
    'The results of the Dispute investigation.',
  ),
  type: type("'card_dispute'").describe(
    "A constant representing the object's type. For this resource it will always be `card_dispute`.",
  ),
}).describe(
  "If unauthorized activity occurs on a card, you can create a Card Dispute and we'll return the funds if appropriate.",
)

export type CardDispute = typeof CardDisputeSchema.infer

export const CardDisputeListSchema = type({
  data: type(CardDisputeSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Card Dispute objects')

export type CardDisputeList = typeof CardDisputeListSchema.infer

export const CardListSchema = type({
  data: type(CardSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Card objects')

export type CardList = typeof CardListSchema.infer

export const CardProfileSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was created.',
  ),
  description: type('string').describe('A description you can use to identify the Card Profile.'),
  digital_wallets: type({
    app_icon_file_id: type('string').describe(
      "The identifier of the File containing the card's icon image.",
    ),
    background_image_file_id: type('string').describe(
      "The identifier of the File containing the card's front image.",
    ),
    card_description: type('string').describe('A user-facing description for the card itself.'),
    contact_email: type('string | null').describe(
      'An email address the user can contact to receive support for their card.',
    ),
    contact_phone: type('string | null').describe(
      'A phone number the user can contact to receive support for their card.',
    ),
    contact_website: type('string | null').describe(
      'A website the user can visit to view and receive support for their card.',
    ),
    issuer_name: type('string').describe(
      'A user-facing description for whoever is issuing the card.',
    ),
    text_color: type({
      blue: type('number.integer').describe('The value of the blue channel in the RGB color.'),
      green: type('number.integer').describe('The value of the green channel in the RGB color.'),
      red: type('number.integer').describe('The value of the red channel in the RGB color.'),
    }).describe("The Card's text color, specified as an RGB triple."),
  }).describe(
    'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
  ),
  id: type('string').describe('The Card Profile identifier.'),
  status: type("'pending' | 'rejected' | 'active' | 'archived'").describe(
    'The status of the Card Profile.',
  ),
  type: type("'card_profile'").describe(
    "A constant representing the object's type. For this resource it will always be `card_profile`.",
  ),
}).describe(
  "This contains artwork and metadata relating to a Card's appearance in digital wallet apps like Apple Pay and Google Pay. For more information, see our guide on [digital card artwork](https://increase.com/documentation/card-art)",
)

export type CardProfile = typeof CardProfileSchema.infer

export const CardProfileListSchema = type({
  data: type(CardProfileSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Card Profile objects')

export type CardProfileList = typeof CardProfileListSchema.infer

export const CheckDepositSchema = type({
  account_id: type('string').describe('The Account the check was deposited into.'),
  amount: type('number.integer').describe(
    'The deposited amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
  ),
  back_image_file_id: type('string | null').describe(
    'The ID for the File containing the image of the back of the check.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
  ),
  currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the deposit.',
  ),
  deposit_acceptance: type(
    type({
      account_number: type('string').describe('The account number printed on the check.'),
      amount: type('number.integer').describe(
        "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
      ),
      auxiliary_on_us: type('string | null').describe(
        'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
      ),
      check_deposit_id: type('string').describe('The ID of the Check Deposit that was accepted.'),
      currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
      ),
      routing_number: type('string').describe('The routing number printed on the check.'),
      serial_number: type('string | null').describe(
        'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If your deposit is successfully parsed and accepted by Increase, this will contain details of the parsed check.',
    ),
  deposit_rejection: type(
    type({
      amount: type('number.integer').describe(
        "The rejected amount in the minor unit of check's currency. For dollars, for example, this is cents.",
      ),
      currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
      ),
      reason: type(
        "'incomplete_image' | 'duplicate' | 'poor_image_quality' | 'incorrect_amount' | 'incorrect_recipient' | 'not_eligible_for_mobile_deposit' | 'unknown'",
      ).describe('Why the check deposit was rejected.'),
      rejected_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was rejected.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If your deposit is rejected by Increase, this will contain details as to why it was rejected.',
    ),
  deposit_return: type(
    type({
      amount: type('number.integer').describe(
        "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
      ),
      check_deposit_id: type('string').describe(
        'The identifier of the Check Deposit that was returned.',
      ),
      currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
      ),
      return_reason: type(
        "'ach_conversion_not_supported' | 'closed_account' | 'duplicate_submission' | 'insufficient_funds' | 'no_account' | 'not_authorized' | 'stale_dated' | 'stop_payment' | 'unknown_reason' | 'unmatched_details' | 'unreadable_image'",
      ).describe(''),
      returned_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
      ),
      transaction_id: type('string').describe(
        'The identifier of the transaction that reversed the original check deposit transaction.',
      ),
    }),
  )
    .or('null')
    .describe('If your deposit is returned, this will contain details as to why it was returned.'),
  front_image_file_id: type('string').describe(
    'The ID for the File containing the image of the front of the check.',
  ),
  id: type('string').describe("The deposit's identifier."),
  status: type("'pending' | 'submitted' | 'rejected' | 'returned'").describe(
    'The status of the Check Deposit.',
  ),
  transaction_id: type('string | null').describe(
    'The ID for the Transaction created by the deposit.',
  ),
  type: type("'check_deposit'").describe(
    "A constant representing the object's type. For this resource it will always be `check_deposit`.",
  ),
}).describe('Check Deposits allow you to deposit images of paper checks into your account.')

export type CheckDeposit = typeof CheckDepositSchema.infer

export const CheckDepositListSchema = type({
  data: type(CheckDepositSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Check Deposit objects')

export type CheckDepositList = typeof CheckDepositListSchema.infer

export const CheckTransferSchema = type({
  account_id: type('string').describe(
    'The identifier of the Account from which funds will be transferred.',
  ),
  address_city: type('string').describe("The city of the check's destination."),
  address_line1: type('string').describe("The street address of the check's destination."),
  address_line2: type('string | null').describe(
    "The second line of the address of the check's destination.",
  ),
  address_state: type('string').describe("The state of the check's destination."),
  address_zip: type('string').describe("The postal code of the check's destination."),
  amount: type('number.integer').describe('The transfer amount in USD cents.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
  ),
  currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
  ),
  deposit: type(
    type({
      back_image_file_id: type('string | null').describe(
        'The ID for the File containing the image of the rear of the check.',
      ),
      front_image_file_id: type('string | null').describe(
        'The ID for the File containing the image of the front of the check.',
      ),
      type: type("'check_transfer_deposit'").describe(
        "A constant representing the object's type. For this resource it will always be `check_transfer_deposit`.",
      ),
    }),
  )
    .or('null')
    .describe('After a check transfer is deposited, this will contain supplemental details.'),
  id: type('string').describe("The Check transfer's identifier."),
  mailed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was mailed.',
    ),
  message: type('string').describe(
    'The descriptor that will be printed on the memo field on the check.',
  ),
  note: type('string | null').describe(
    'The descriptor that will be printed on the letter included with the check.',
  ),
  recipient_name: type('string').describe('The name that will be printed on the check.'),
  return_address: type(
    type({
      city: type('string | null').describe('The city of the address.'),
      line1: type('string | null').describe('The first line of the address.'),
      line2: type('string | null').describe('The second line of the address.'),
      name: type('string | null').describe('The name of the address.'),
      state: type('string | null').describe('The US state of the address.'),
      zip: type('string | null').describe('The postal code of the address.'),
    }),
  )
    .or('null')
    .describe('The return address to be printed on the check.'),
  status: type(
    "'pending_approval' | 'pending_submission' | 'submitting' | 'submitted' | 'pending_mailing' | 'mailed' | 'canceled' | 'deposited' | 'stopped' | 'returned' | 'rejected' | 'requires_attention'",
  ).describe('The lifecycle status of the transfer.'),
  stop_payment_request: type(
    type({
      requested_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the stop-payment was requested.'),
      transaction_id: type('string').describe(
        'The transaction ID of the corresponding credit transaction.',
      ),
      transfer_id: type('string').describe('The ID of the check transfer that was stopped.'),
      type: type("'check_transfer_stop_payment_request'").describe(
        "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
      ),
    }),
  )
    .or('null')
    .describe(
      'After a stop-payment is requested on the check, this will contain supplemental details.',
    ),
  submission: type(
    type({ check_number: type('string').describe('The identitying number of the check.') }),
  )
    .or('null')
    .describe('After the transfer is submitted, this will contain supplemental details.'),
  submitted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check was submitted.',
    ),
  template_id: type('string | null').describe(
    "If the transfer was created from a template, this will be the template's ID.",
  ),
  transaction_id: type('string | null').describe(
    'The ID for the transaction caused by the transfer.',
  ),
  type: type("'check_transfer'").describe(
    "A constant representing the object's type. For this resource it will always be `check_transfer`.",
  ),
}).describe('Check Transfers move funds from your Increase account by mailing a physical check.')

export type CheckTransfer = typeof CheckTransferSchema.infer

export const CheckTransferListSchema = type({
  data: type(CheckTransferSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Check Transfer objects')

export type CheckTransferList = typeof CheckTransferListSchema.infer

export const CreateACardDisputeParametersSchema = type({
  disputed_transaction_id: type('string').describe(
    'The Transaction you wish to dispute. This Transaction must have a `source_type` of `card_settlement`.',
  ),
  explanation: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Why you are disputing this Transaction.'),
})

export type CreateACardDisputeParameters = typeof CreateACardDisputeParametersSchema.infer

export const CreateACardParametersSchema = type({
  account_id: type('string').describe('The Account the card should belong to.'),
  'billing_address?': type({
    city: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The city of the billing address.'),
    line1: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The first line of the billing address.'),
    'line2?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The second line of the billing address.'),
    postal_code: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The postal code of the billing address.'),
    state: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The US state of the billing address.'),
  }).describe("The card's billing address."),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The description you choose to give the card.'),
  'digital_wallet?': type({
    'card_profile_id?': type('string').describe(
      'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
    ),
    'email?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe(
        'An email address that can be used to verify the cardholder via one-time passcode over email.',
      ),
    'phone?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe(
        'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
      ),
  }).describe(
    'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
  ),
})

export type CreateACardParameters = typeof CreateACardParametersSchema.infer

export const CreateACardProfileParametersSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('A description you can use to identify the Card Profile.'),
  digital_wallets: type({
    app_icon_file_id: type('string').describe(
      "The identifier of the File containing the card's icon image.",
    ),
    background_image_file_id: type('string').describe(
      "The identifier of the File containing the card's front image.",
    ),
    card_description: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
      .describe('A user-facing description for the card itself.'),
    'contact_email?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
      .describe('An email address the user can contact to receive support for their card.'),
    'contact_phone?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
      .describe('A phone number the user can contact to receive support for their card.'),
    'contact_website?': type('string').describe(
      'A website the user can visit to view and receive support for their card.',
    ),
    issuer_name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
      .describe('A user-facing description for whoever is issuing the card.'),
    'text_color?': type({
      blue: type('number.integer >= 0 & number.integer <= 255').describe(
        'The value of the blue channel in the RGB color.',
      ),
      green: type('number.integer >= 0 & number.integer <= 255').describe(
        'The value of the green channel in the RGB color.',
      ),
      red: type('number.integer >= 0 & number.integer <= 255').describe(
        'The value of the red channel in the RGB color.',
      ),
    }).describe("The Card's text color, specified as an RGB triple. The default is white."),
  }).describe(
    'How Cards should appear in digital wallets such as Apple Pay. Different wallets will use these values to render card artwork appropriately for their app.',
  ),
})

export type CreateACardProfileParameters = typeof CreateACardProfileParametersSchema.infer

export const CreateACheckDepositParametersSchema = type({
  account_id: type('string').describe('The identifier for the Account to deposit the check in.'),
  amount: type('number.integer >= 0').describe(
    'The deposit amount in the minor unit of the account currency. For dollars, for example, this is cents.',
  ),
  back_image_file_id: type('string').describe("The File containing the check's back image."),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The currency to use for the deposit.'),
  front_image_file_id: type('string').describe("The File containing the check's front image."),
})

export type CreateACheckDepositParameters = typeof CreateACheckDepositParametersSchema.infer

export const CreateACheckTransferParametersSchema = type({
  account_id: type('string').describe(
    'The identifier for the account that will send the transfer.',
  ),
  address_city: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe("The city of the check's destination."),
  address_line1: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe("The street address of the check's destination."),
  'address_line2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe("The second line of the address of the check's destination."),
  address_state: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The state of the check's destination."),
  address_zip: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe("The postal code of the check's destination."),
  amount: type('number.integer >= 1').describe('The transfer amount in cents.'),
  message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 73 || ctx.mustBe('at most 73 characters'))
    .describe('The descriptor that will be printed on the memo field on the check.'),
  'note?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The descriptor that will be printed on the letter included with the check.'),
  recipient_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The name that will be printed on the check.'),
  'require_approval?': type('boolean').describe(
    'Whether the transfer requires explicit approval via the dashboard or API.',
  ),
  'return_address?': type({
    city: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The city of the return address.'),
    line1: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The first line of the return address.'),
    'line2?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The second line of the return address.'),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The name of the return address.'),
    state: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The US state of the return address.'),
    zip: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The postal code of the return address.'),
  }).describe(
    'The return address to be printed on the check. If omitted this will default to the address of the Entity of the Account used to make the Check Transfer.',
  ),
})

export type CreateACheckTransferParameters = typeof CreateACheckTransferParametersSchema.infer

export const CreateAFileParametersSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The description you choose to give the File.'),
  file: type('File').describe(
    'The file contents. This should follow the specifications of [RFC 7578](https://datatracker.ietf.org/doc/html/rfc7578) which defines file transfers for the multipart/form-data protocol.',
  ),
  purpose: type(
    "'check_image_front' | 'check_image_back' | 'form_ss_4' | 'identity_document' | 'other' | 'trust_formation_document' | 'digital_wallet_artwork' | 'digital_wallet_app_icon' | 'entity_supplemental_document'",
  ).describe("What the File will be used for in Increase's systems."),
})

export type CreateAFileParameters = typeof CreateAFileParametersSchema.infer

export const CreateALimitParametersSchema = type({
  'interval?': type("'transaction' | 'day' | 'week' | 'month' | 'year' | 'all_time'").describe(
    'The interval for the metric. Required if `metric` is `count` or `volume`.',
  ),
  metric: type("'count' | 'volume'").describe('The metric for the limit.'),
  model_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The identifier of the Account or Account Number you wish to associate the limit with.',
    ),
  value: type('number.integer >= 0').describe('The value to test the limit against.'),
})

export type CreateALimitParameters = typeof CreateALimitParametersSchema.infer

export const CreateASupplementalDocumentForAnEntityParametersSchema = type({
  file_id: type('string').describe('The identifier of the File containing the document.'),
})

export type CreateASupplementalDocumentForAnEntityParameters =
  typeof CreateASupplementalDocumentForAnEntityParametersSchema.infer

export const CreateAWireDrawdownRequestParametersSchema = type({
  account_number_id: type('string').describe(
    'The Account Number to which the recipient should send funds.',
  ),
  amount: type('number.integer >= 1').describe(
    'The amount requested from the recipient, in cents.',
  ),
  message_to_recipient: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('A message the recipient will see as part of the request.'),
  recipient_account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The drawdown request's recipient's account number."),
  'recipient_address_line1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("Line 1 of the drawdown request's recipient's address."),
  'recipient_address_line2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("Line 2 of the drawdown request's recipient's address."),
  'recipient_address_line3?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("Line 3 of the drawdown request's recipient's address."),
  recipient_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("The drawdown request's recipient's name."),
  recipient_routing_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The drawdown request's recipient's routing number."),
})

export type CreateAWireDrawdownRequestParameters =
  typeof CreateAWireDrawdownRequestParametersSchema.infer

export const CreateAWireTransferParametersSchema = type({
  account_id: type('string').describe(
    'The identifier for the account that will send the transfer.',
  ),
  'account_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The account number for the destination account.'),
  amount: type('number.integer >= 1').describe('The transfer amount in cents.'),
  'beneficiary_address_line1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The beneficiary's address line 1."),
  'beneficiary_address_line2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The beneficiary's address line 2."),
  'beneficiary_address_line3?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The beneficiary's address line 3."),
  beneficiary_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The beneficiary's name."),
  'external_account_id?': type('string').describe(
    'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number` and `routing_number` must be absent.',
  ),
  message_to_recipient: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The message that will show on the recipient's bank statement."),
  'require_approval?': type('boolean').describe(
    'Whether the transfer requires explicit approval via the dashboard or API.',
  ),
  'routing_number?': type('string')
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe(
      "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
    ),
})

export type CreateAWireTransferParameters = typeof CreateAWireTransferParametersSchema.infer

export const CreateAnAccountNumberParametersSchema = type({
  account_id: type('string').describe('The Account the Account Number should belong to.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name you choose for the Account Number.'),
})

export type CreateAnAccountNumberParameters = typeof CreateAnAccountNumberParametersSchema.infer

export const CreateAnAccountParametersSchema = type({
  'entity_id?': type('string').describe('The identifier for the Entity that will own the Account.'),
  'informational_entity_id?': type('string').describe(
    'The identifier of an Entity that, while not owning the Account, is associated with its activity. Its relationship to your group must be `informational`.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name you choose for the Account.'),
})

export type CreateAnAccountParameters = typeof CreateAnAccountParametersSchema.infer

export const CreateAnAccountTransferParametersSchema = type({
  account_id: type('string').describe(
    'The identifier for the account that will send the transfer.',
  ),
  amount: type('number.integer >= 1').describe(
    'The transfer amount in the minor unit of the account currency. For dollars, for example, this is cents.',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The description you choose to give the transfer.'),
  destination_account_id: type('string').describe(
    'The identifier for the account that will receive the transfer.',
  ),
  'require_approval?': type('boolean').describe(
    'Whether the transfer requires explicit approval via the dashboard or API.',
  ),
})

export type CreateAnAccountTransferParameters = typeof CreateAnAccountTransferParametersSchema.infer

export const CreateAnAchPrenotificationParametersSchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The account number for the destination account.'),
  'addendum?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Additional information that will be sent to the recipient.'),
  'company_descriptive_date?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The description of the date of the transfer.'),
  'company_discretionary_data?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The data you choose to associate with the transfer.'),
  'company_entry_description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The description of the transfer you wish to be shown to the recipient.'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('The name by which the recipient knows you.'),
  'credit_debit_indicator?': type("'credit' | 'debit'").describe(
    'Whether the Prenotification is for a future debit or credit.',
  ),
  'effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'individual_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe('Your identifer for the transfer recipient.'),
  'individual_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe(
      "The name of the transfer recipient. This value is information and not verified by the recipient's bank.",
    ),
  routing_number: type('string')
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe(
      "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
    ),
  'standard_entry_class_code?': type(
    "'corporate_credit_or_debit' | 'prearranged_payments_and_deposit' | 'internet_initiated'",
  ).describe('The Standard Entry Class (SEC) code to use for the ACH Prenotification.'),
})

export type CreateAnAchPrenotificationParameters =
  typeof CreateAnAchPrenotificationParametersSchema.infer

export const CreateAnAchReturnParametersSchema = type({
  reason: type(
    "'authorization_revoked_by_customer' | 'payment_stopped' | 'customer_advised_unauthorized_improper_ineligible_or_incomplete' | 'representative_payee_deceased_or_unable_to_continue_in_that_capacity' | 'beneficiary_or_account_holder_deceased' | 'credit_entry_refused_by_receiver' | 'duplicate_entry' | 'corporate_customer_advised_not_authorized'",
  ).describe(
    'The reason why this transfer will be returned. The most usual return codes are `payment_stopped` for debits and `credit_entry_refused_by_receiver` for credits.',
  ),
  transaction_id: type('string').describe(
    'The transaction identifier of the Inbound ACH Transfer to return to the originating financial institution.',
  ),
})

export type CreateAnAchReturnParameters = typeof CreateAnAchReturnParametersSchema.infer

export const CreateAnAchTransferParametersSchema = type({
  account_id: type('string').describe(
    'The Increase identifier for the account that will send the transfer.',
  ),
  'account_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
    .describe('The account number for the destination account.'),
  'addendum?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      'Additional information that will be sent to the recipient. This is included in the transfer data sent to the receiving bank.',
    ),
  amount: type('number.integer').describe(
    'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
  ),
  'company_descriptive_date?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe(
      'The description of the date of the transfer, usually in the format `YYYYMMDD`. This is included in the transfer data sent to the receiving bank.',
    ),
  'company_discretionary_data?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'The data you choose to associate with the transfer. This is included in the transfer data sent to the receiving bank.',
    ),
  'company_entry_description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'A description of the transfer. This is included in the transfer data sent to the receiving bank.',
    ),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'The name by which the recipient knows you. This is included in the transfer data sent to the receiving bank.',
    ),
  'effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The transfer effective date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'external_account_id?': type('string').describe(
    'The ID of an External Account to initiate a transfer to. If this parameter is provided, `account_number`, `routing_number`, and `funding` must be absent.',
  ),
  'funding?': type("'checking' | 'savings'").describe(
    'The type of the account to which the transfer will be sent.',
  ),
  'individual_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('Your identifer for the transfer recipient.'),
  'individual_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe(
      "The name of the transfer recipient. This value is informational and not verified by the recipient's bank.",
    ),
  'require_approval?': type('boolean').describe(
    'Whether the transfer requires explicit approval via the dashboard or API.',
  ),
  'routing_number?': type('string')
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe(
      "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
    ),
  'standard_entry_class_code?': type(
    "'corporate_credit_or_debit' | 'prearranged_payments_and_deposit' | 'internet_initiated'",
  ).describe('The Standard Entry Class (SEC) code to use for the transfer.'),
  statement_descriptor: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'A description you choose to give the transfer. This will be saved with the transfer details, displayed in the dashboard, and returned by the API. If `individual_name` and `company_name` are not explicitly set by this API, the `statement_descriptor` will be sent in those fields to the receiving bank to help the customer recognize the transfer. You are highly encouraged to pass `individual_name` and `company_name` instead of relying on this fallback.',
    ),
})

export type CreateAnAchTransferParameters = typeof CreateAnAchTransferParametersSchema.infer

export const CreateAnEntityParametersSchema = type({
  'corporation?': type({
    address: type({
      city: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The city of the address.'),
      line1: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The first line of the address. This is usually the street number and street.'),
      'line2?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The second line of the address. This might be the floor or room number.'),
      state: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        ),
      zip: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The ZIP code of the address.'),
    }).describe("The corporation's address."),
    beneficial_owners: type(
      type({
        'company_title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe("This person's role or title within the entity."),
        individual: type({
          address: type({
            city: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('The city of the address.'),
            line1: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe(
                'The first line of the address. This is usually the street number and street.',
              ),
            'line2?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('The second line of the address. This might be the floor or room number.'),
            state: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe(
                'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              ),
            zip: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('The ZIP code of the address.'),
          }).describe("The individual's address."),
          'confirmed_no_us_tax_id?': type('boolean').describe(
            "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
          ),
          date_of_birth: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The person's date of birth in YYYY-MM-DD format."),
          identification: type({
            'drivers_license?': type({
              expiration_date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The driver's license's expiration date in YYYY-MM-DD format."),
              file_id: type('string').describe(
                "The identifier of the File containing the driver's license.",
              ),
              state: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe("The state that issued the provided driver's license."),
            }).describe(
              "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
            ),
            method: type(
              "'social_security_number' | 'individual_taxpayer_identification_number' | 'passport' | 'drivers_license' | 'other'",
            ).describe("A method that can be used to verify the individual's identity."),
            number: type('string')
              .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe(
                "An identification number that can be used to verify the individual's identity, such as a social security number.",
              ),
            'other?': type({
              country: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe(
                  'The two-character ISO 3166-1 code representing the country that issued the document.',
                ),
              description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe('A description of the document submitted.'),
              'expiration_date?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The document's expiration date in YYYY-MM-DD format."),
              file_id: type('string').describe(
                'The identifier of the File containing the document.',
              ),
            }).describe(
              'Information about the identification document provided. Required if `method` is equal to `other`.',
            ),
            'passport?': type({
              country: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe('The country that issued the passport.'),
              expiration_date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The passport's expiration date in YYYY-MM-DD format."),
              file_id: type('string').describe(
                'The identifier of the File containing the passport.',
              ),
            }).describe(
              'Information about the passport used for identification. Required if `method` is equal to `passport`.',
            ),
          }).describe("A means of verifying the person's identity."),
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe("The person's legal name."),
        }).describe('Personal details for the beneficial owner.'),
        prong: type("'ownership' | 'control'").describe(
          'Why this person is considered a beneficial owner of the entity.',
        ),
      }),
    )
      .array()
      .describe(
        'The identifying details of anyone controlling or owning 25% or more of the corporation.',
      ),
    'incorporation_state?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe(
        "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
      ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The legal name of the corporation.'),
    tax_identifier: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The Employer Identification Number (EIN) for the corporation.'),
    'website?': type('string').describe('The website of the corporation.'),
  }).describe(
    'Details of the corporation entity to create. Required if `structure` is equal to `corporation`.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The description you choose to give the entity.'),
  'joint?': type({
    individuals: type(
      type({
        address: type({
          city: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe('The city of the address.'),
          line1: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe(
              'The first line of the address. This is usually the street number and street.',
            ),
          'line2?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe('The second line of the address. This might be the floor or room number.'),
          state: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe(
              'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
            ),
          zip: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe('The ZIP code of the address.'),
        }).describe("The individual's address."),
        'confirmed_no_us_tax_id?': type('boolean').describe(
          "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
        ),
        date_of_birth: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe("The person's date of birth in YYYY-MM-DD format."),
        identification: type({
          'drivers_license?': type({
            expiration_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The driver's license's expiration date in YYYY-MM-DD format."),
            file_id: type('string').describe(
              "The identifier of the File containing the driver's license.",
            ),
            state: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe("The state that issued the provided driver's license."),
          }).describe(
            "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
          ),
          method: type(
            "'social_security_number' | 'individual_taxpayer_identification_number' | 'passport' | 'drivers_license' | 'other'",
          ).describe("A method that can be used to verify the individual's identity."),
          number: type('string')
            .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe(
              "An identification number that can be used to verify the individual's identity, such as a social security number.",
            ),
          'other?': type({
            country: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe(
                'The two-character ISO 3166-1 code representing the country that issued the document.',
              ),
            description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('A description of the document submitted.'),
            'expiration_date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The document's expiration date in YYYY-MM-DD format."),
            file_id: type('string').describe('The identifier of the File containing the document.'),
          }).describe(
            'Information about the identification document provided. Required if `method` is equal to `other`.',
          ),
          'passport?': type({
            country: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('The country that issued the passport.'),
            expiration_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The passport's expiration date in YYYY-MM-DD format."),
            file_id: type('string').describe('The identifier of the File containing the passport.'),
          }).describe(
            'Information about the passport used for identification. Required if `method` is equal to `passport`.',
          ),
        }).describe("A means of verifying the person's identity."),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe("The person's legal name."),
      }),
    )
      .array()
      .describe('The two individuals that share control of the entity.'),
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The name of the joint entity.'),
  }).describe(
    'Details of the joint entity to create. Required if `structure` is equal to `joint`.',
  ),
  'natural_person?': type({
    address: type({
      city: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The city of the address.'),
      line1: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The first line of the address. This is usually the street number and street.'),
      'line2?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The second line of the address. This might be the floor or room number.'),
      state: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        ),
      zip: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The ZIP code of the address.'),
    }).describe("The individual's address."),
    'confirmed_no_us_tax_id?': type('boolean').describe(
      "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
    ),
    date_of_birth: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe("The person's date of birth in YYYY-MM-DD format."),
    identification: type({
      'drivers_license?': type({
        expiration_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe("The driver's license's expiration date in YYYY-MM-DD format."),
        file_id: type('string').describe(
          "The identifier of the File containing the driver's license.",
        ),
        state: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe("The state that issued the provided driver's license."),
      }).describe(
        "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
      ),
      method: type(
        "'social_security_number' | 'individual_taxpayer_identification_number' | 'passport' | 'drivers_license' | 'other'",
      ).describe("A method that can be used to verify the individual's identity."),
      number: type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          "An identification number that can be used to verify the individual's identity, such as a social security number.",
        ),
      'other?': type({
        country: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'The two-character ISO 3166-1 code representing the country that issued the document.',
          ),
        description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('A description of the document submitted.'),
        'expiration_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe("The document's expiration date in YYYY-MM-DD format."),
        file_id: type('string').describe('The identifier of the File containing the document.'),
      }).describe(
        'Information about the identification document provided. Required if `method` is equal to `other`.',
      ),
      'passport?': type({
        country: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The country that issued the passport.'),
        expiration_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe("The passport's expiration date in YYYY-MM-DD format."),
        file_id: type('string').describe('The identifier of the File containing the passport.'),
      }).describe(
        'Information about the passport used for identification. Required if `method` is equal to `passport`.',
      ),
    }).describe("A means of verifying the person's identity."),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe("The person's legal name."),
  }).describe(
    'Details of the natural person entity to create. Required if `structure` is equal to `natural_person`. Natural people entities should be submitted with `social_security_number` or `individual_taxpayer_identification_number` identification methods.',
  ),
  relationship: type("'affiliated' | 'informational' | 'unaffiliated'").describe(
    'The relationship between your group and the entity.',
  ),
  structure: type("'corporation' | 'natural_person' | 'joint' | 'trust'").describe(
    'The type of Entity to create.',
  ),
  'supplemental_documents?': type(
    type({
      file_id: type('string').describe('The identifier of the File containing the document.'),
    }),
  )
    .array()
    .describe('Additional documentation associated with the entity.'),
  'trust?': type({
    address: type({
      city: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The city of the address.'),
      line1: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The first line of the address. This is usually the street number and street.'),
      'line2?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The second line of the address. This might be the floor or room number.'),
      state: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        ),
      zip: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The ZIP code of the address.'),
    }).describe("The trust's address."),
    category: type("'revocable' | 'irrevocable'").describe(
      'Whether the trust is `revocable` or `irrevocable`. Irrevocable trusts require their own Employer Identification Number. Revocable trusts require information about the individual `grantor` who created the trust.',
    ),
    'formation_document_file_id?': type('string').describe(
      'The identifier of the File containing the formation document of the trust.',
    ),
    'formation_state?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe(
        'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
      ),
    'grantor?': type({
      address: type({
        city: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The city of the address.'),
        line1: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The first line of the address. This is usually the street number and street.'),
        'line2?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The second line of the address. This might be the floor or room number.'),
        state: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
          ),
        zip: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The ZIP code of the address.'),
      }).describe("The individual's address."),
      'confirmed_no_us_tax_id?': type('boolean').describe(
        "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
      ),
      date_of_birth: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe("The person's date of birth in YYYY-MM-DD format."),
      identification: type({
        'drivers_license?': type({
          expiration_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The driver's license's expiration date in YYYY-MM-DD format."),
          file_id: type('string').describe(
            "The identifier of the File containing the driver's license.",
          ),
          state: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe("The state that issued the provided driver's license."),
        }).describe(
          "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
        ),
        method: type(
          "'social_security_number' | 'individual_taxpayer_identification_number' | 'passport' | 'drivers_license' | 'other'",
        ).describe("A method that can be used to verify the individual's identity."),
        number: type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            "An identification number that can be used to verify the individual's identity, such as a social security number.",
          ),
        'other?': type({
          country: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe(
              'The two-character ISO 3166-1 code representing the country that issued the document.',
            ),
          description: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe('A description of the document submitted.'),
          'expiration_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The document's expiration date in YYYY-MM-DD format."),
          file_id: type('string').describe('The identifier of the File containing the document.'),
        }).describe(
          'Information about the identification document provided. Required if `method` is equal to `other`.',
        ),
        'passport?': type({
          country: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe('The country that issued the passport.'),
          expiration_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The passport's expiration date in YYYY-MM-DD format."),
          file_id: type('string').describe('The identifier of the File containing the passport.'),
        }).describe(
          'Information about the passport used for identification. Required if `method` is equal to `passport`.',
        ),
      }).describe("A means of verifying the person's identity."),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe("The person's legal name."),
    }).describe('The grantor of the trust. Required if `category` is equal to `revocable`.'),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The legal name of the trust.'),
    'tax_identifier?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe(
        'The Employer Identification Number (EIN) for the trust. Required if `category` is equal to `irrevocable`.',
      ),
    trustees: type(
      type({
        'individual?': type({
          address: type({
            city: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('The city of the address.'),
            line1: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe(
                'The first line of the address. This is usually the street number and street.',
              ),
            'line2?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('The second line of the address. This might be the floor or room number.'),
            state: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe(
                'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              ),
            zip: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('The ZIP code of the address.'),
          }).describe("The individual's address."),
          'confirmed_no_us_tax_id?': type('boolean').describe(
            "The identification method for an individual can only be a passport, driver's license, or other document if you've confirmed the individual does not have a US tax id (either a Social Security Number or Individual Taxpayer Identification Number).",
          ),
          date_of_birth: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The person's date of birth in YYYY-MM-DD format."),
          identification: type({
            'drivers_license?': type({
              expiration_date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The driver's license's expiration date in YYYY-MM-DD format."),
              file_id: type('string').describe(
                "The identifier of the File containing the driver's license.",
              ),
              state: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe("The state that issued the provided driver's license."),
            }).describe(
              "Information about the United States driver's license used for identification. Required if `method` is equal to `drivers_license`.",
            ),
            method: type(
              "'social_security_number' | 'individual_taxpayer_identification_number' | 'passport' | 'drivers_license' | 'other'",
            ).describe("A method that can be used to verify the individual's identity."),
            number: type('string')
              .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe(
                "An identification number that can be used to verify the individual's identity, such as a social security number.",
              ),
            'other?': type({
              country: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe(
                  'The two-character ISO 3166-1 code representing the country that issued the document.',
                ),
              description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe('A description of the document submitted.'),
              'expiration_date?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The document's expiration date in YYYY-MM-DD format."),
              file_id: type('string').describe(
                'The identifier of the File containing the document.',
              ),
            }).describe(
              'Information about the identification document provided. Required if `method` is equal to `other`.',
            ),
            'passport?': type({
              country: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe('The country that issued the passport.'),
              expiration_date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The passport's expiration date in YYYY-MM-DD format."),
              file_id: type('string').describe(
                'The identifier of the File containing the passport.',
              ),
            }).describe(
              'Information about the passport used for identification. Required if `method` is equal to `passport`.',
            ),
          }).describe("A means of verifying the person's identity."),
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe("The person's legal name."),
        }).describe(
          'Details of the individual trustee. Required when the trustee `structure` is equal to `individual`.',
        ),
        structure: type("'individual'").describe('The structure of the trustee.'),
      }),
    )
      .array()
      .describe('The trustees of the trust.'),
  }).describe(
    'Details of the trust entity to create. Required if `structure` is equal to `trust`.',
  ),
})

export type CreateAnEntityParameters = typeof CreateAnEntityParametersSchema.infer

export const CreateAnEventSubscriptionParametersSchema = type({
  'selected_event_category?': type
    .enumerated(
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
    )
    .describe(
      'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
    ),
  'shared_secret?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The key that will be used to sign webhooks. If no value is passed, a random string will be used as default.',
    ),
  url: type('string').describe("The URL you'd like us to send webhooks to."),
})

export type CreateAnEventSubscriptionParameters =
  typeof CreateAnEventSubscriptionParametersSchema.infer

export const CreateAnExternalAccountParametersSchema = type({
  account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
    .describe('The account number for the destination account.'),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name you choose for the Account.'),
  'funding?': type("'checking' | 'savings' | 'other'").describe(
    'The type of the destination account. Defaults to `checking`.',
  ),
  routing_number: type('string')
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe(
      "The American Bankers' Association (ABA) Routing Transit Number (RTN) for the destination account.",
    ),
})

export type CreateAnExternalAccountParameters = typeof CreateAnExternalAccountParametersSchema.infer

export const DeclinedTransactionSchema = type({
  account_id: type('string').describe(
    'The identifier for the Account the Declined Transaction belongs to.',
  ),
  amount: type('number.integer').describe(
    'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
  ),
  currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
  ),
  description: type('string').describe('This is the description the vendor provides.'),
  id: type('string').describe('The Declined Transaction identifier.'),
  route_id: type('string | null').describe(
    'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
  ),
  route_type: type('string | null').describe(
    'The type of the route this Declined Transaction came through.',
  ),
  source: type({
    ach_decline: type(
      type({
        amount: type('number.integer').describe(
          'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        ),
        originator_company_descriptive_date: type('string | null').describe(''),
        originator_company_discretionary_data: type('string | null').describe(''),
        originator_company_id: type('string').describe(''),
        originator_company_name: type('string').describe(''),
        reason: type(
          "'ach_route_canceled' | 'ach_route_disabled' | 'breaches_limit' | 'credit_entry_refused_by_receiver' | 'duplicate_return' | 'entity_not_active' | 'transaction_not_allowed' | 'group_locked' | 'insufficient_funds' | 'no_ach_route' | 'originator_request'",
        ).describe('Why the ACH transfer was declined.'),
        receiver_id_number: type('string | null').describe(''),
        receiver_name: type('string | null').describe(''),
        trace_number: type('string').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
      ),
    card_decline: type(
      type({
        amount: type('number.integer').describe(
          'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
        ),
        digital_wallet_token_id: type('string | null').describe(
          'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
        ),
        merchant_acceptor_id: type('string').describe(
          'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
        ),
        merchant_category_code: type('string | null').describe(
          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
        ),
        merchant_city: type('string | null').describe('The city the merchant resides in.'),
        merchant_country: type('string | null').describe('The country the merchant resides in.'),
        merchant_descriptor: type('string').describe(
          'The merchant descriptor of the merchant the card is transacting with.',
        ),
        merchant_state: type('string | null').describe('The state the merchant resides in.'),
        network: type("'visa'").describe(
          'The payment network used to process this card authorization',
        ),
        network_details: type({
          visa: type({
            electronic_commerce_indicator: type(
              "'mail_phone_order' | 'recurring' | 'installment' | 'unknown_mail_phone_order' | 'secure_electronic_commerce' | 'non_authenticated_security_transaction_at_3ds_capable_merchant' | 'non_authenticated_security_transaction' | 'non_secure_transaction' | null",
            ).describe(
              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
            ),
            point_of_service_entry_mode: type(
              "'manual' | 'magnetic_stripe_no_cvv' | 'optical_code' | 'integrated_circuit_card' | 'contactless' | 'credential_on_file' | 'magnetic_stripe' | 'contactless_magnetic_stripe' | 'integrated_circuit_card_no_cvv' | null",
            ).describe(
              "The method used to enter the cardholder's primary account number and card expiration date",
            ),
          }).describe('Fields specific to the `visa` network'),
        }).describe('Fields specific to the `network`'),
        real_time_decision_id: type('string | null').describe(
          'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
        ),
        reason: type(
          "'card_not_active' | 'entity_not_active' | 'group_locked' | 'insufficient_funds' | 'cvv2_mismatch' | 'transaction_not_allowed' | 'breaches_limit' | 'webhook_declined' | 'webhook_timed_out' | 'declined_by_stand_in_processing'",
        ).describe('Why the transaction was declined.'),
      }),
    )
      .or('null')
      .describe(
        'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
      ),
    card_route_decline: type(
      type({
        amount: type('number.integer').describe(
          'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
        ),
        merchant_acceptor_id: type('string').describe(''),
        merchant_category_code: type('string | null').describe(''),
        merchant_city: type('string | null').describe(''),
        merchant_country: type('string').describe(''),
        merchant_descriptor: type('string').describe(''),
        merchant_state: type('string | null').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
      ),
    category: type(
      "'ach_decline' | 'card_decline' | 'check_decline' | 'inbound_real_time_payments_transfer_decline' | 'international_ach_decline' | 'card_route_decline' | 'other'",
    ).describe(
      'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
    ),
    check_decline: type(
      type({
        amount: type('number.integer').describe(
          'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        ),
        auxiliary_on_us: type('string | null').describe(''),
        reason: type(
          "'ach_route_canceled' | 'ach_route_disabled' | 'breaches_limit' | 'entity_not_active' | 'group_locked' | 'insufficient_funds' | 'unable_to_locate_account' | 'unable_to_process' | 'refer_to_image' | 'stop_payment_requested' | 'returned'",
        ).describe('Why the check was declined.'),
      }),
    )
      .or('null')
      .describe(
        'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
      ),
    inbound_real_time_payments_transfer_decline: type(
      type({
        amount: type('number.integer').describe(
          'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        ),
        creditor_name: type('string').describe(
          'The name the sender of the transfer specified as the recipient of the transfer.',
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
        ),
        debtor_account_number: type('string').describe(
          'The account number of the account that sent the transfer.',
        ),
        debtor_name: type('string').describe('The name provided by the sender of the transfer.'),
        debtor_routing_number: type('string').describe(
          'The routing number of the account that sent the transfer.',
        ),
        reason: type(
          "'account_number_canceled' | 'account_number_disabled' | 'group_locked' | 'entity_not_active' | 'real_time_payments_not_enabled'",
        ).describe('Why the transfer was declined.'),
        remittance_information: type('string | null').describe(
          'Additional information included with the transfer.',
        ),
        transaction_identification: type('string').describe(
          'The Real Time Payments network identification of the declined transfer.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
      ),
    international_ach_decline: type(
      type({
        amount: type('number.integer').describe(
          'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        ),
        destination_country_code: type('string').describe(''),
        destination_currency_code: type('string').describe(''),
        foreign_exchange_indicator: type('string').describe(''),
        foreign_exchange_reference: type('string | null').describe(''),
        foreign_exchange_reference_indicator: type('string').describe(''),
        foreign_payment_amount: type('number.integer').describe(''),
        foreign_trace_number: type('string | null').describe(''),
        international_transaction_type_code: type('string').describe(''),
        originating_currency_code: type('string').describe(''),
        originating_depository_financial_institution_branch_country: type('string').describe(''),
        originating_depository_financial_institution_id: type('string').describe(''),
        originating_depository_financial_institution_id_qualifier: type('string').describe(''),
        originating_depository_financial_institution_name: type('string').describe(''),
        originator_city: type('string').describe(''),
        originator_company_entry_description: type('string').describe(''),
        originator_country: type('string').describe(''),
        originator_identification: type('string').describe(''),
        originator_name: type('string').describe(''),
        originator_postal_code: type('string | null').describe(''),
        originator_state_or_province: type('string | null').describe(''),
        originator_street_address: type('string').describe(''),
        payment_related_information: type('string | null').describe(''),
        payment_related_information2: type('string | null').describe(''),
        receiver_city: type('string').describe(''),
        receiver_country: type('string').describe(''),
        receiver_identification_number: type('string | null').describe(''),
        receiver_postal_code: type('string | null').describe(''),
        receiver_state_or_province: type('string | null').describe(''),
        receiver_street_address: type('string').describe(''),
        receiving_company_or_individual_name: type('string').describe(''),
        receiving_depository_financial_institution_country: type('string').describe(''),
        receiving_depository_financial_institution_id: type('string').describe(''),
        receiving_depository_financial_institution_id_qualifier: type('string').describe(''),
        receiving_depository_financial_institution_name: type('string').describe(''),
        trace_number: type('string').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
      ),
  }).describe(
    "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
  ),
  type: type("'declined_transaction'").describe(
    "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
  ),
}).describe(
  'Declined Transactions are refused additions and removals of money from your bank account. For example, Declined Transactions are caused when your Account has an insufficient balance or your Limits are triggered.',
)

export type DeclinedTransaction = typeof DeclinedTransactionSchema.infer

export const DeclinedTransactionListSchema = type({
  data: type(DeclinedTransactionSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Declined Transaction objects')

export type DeclinedTransactionList = typeof DeclinedTransactionListSchema.infer

export const DigitalWalletTokenSchema = type({
  card_id: type('string').describe(
    'The identifier for the Card this Digital Wallet Token belongs to.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card was created.',
  ),
  id: type('string').describe('The Digital Wallet Token identifier.'),
  status: type("'active' | 'inactive' | 'suspended' | 'deactivated'").describe(
    'This indicates if payments can be made with the Digital Wallet Token.',
  ),
  token_requestor: type("'apple_pay' | 'google_pay'").describe(
    'The digital wallet app being used.',
  ),
  type: type("'digital_wallet_token'").describe(
    "A constant representing the object's type. For this resource it will always be `digital_wallet_token`.",
  ),
}).describe(
  'A Digital Wallet Token is created when a user adds a Card to their Apple Pay or Google Pay app. The Digital Wallet Token can be used for purchases just like a Card.',
)

export type DigitalWalletToken = typeof DigitalWalletTokenSchema.infer

export const DigitalWalletTokenListSchema = type({
  data: type(DigitalWalletTokenSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Digital Wallet Token objects')

export type DigitalWalletTokenList = typeof DigitalWalletTokenListSchema.infer

export const DocumentSchema = type({
  category: type("'form_1099_int'").describe('The type of document.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Document was created.',
  ),
  entity_id: type('string | null').describe(
    'The identifier of the Entity the document was generated for.',
  ),
  file_id: type('string').describe(
    "The identifier of the File containing the Document's contents.",
  ),
  id: type('string').describe('The Document identifier.'),
  type: type("'document'").describe(
    "A constant representing the object's type. For this resource it will always be `document`.",
  ),
}).describe(
  'Increase generates certain documents / forms automatically for your application; they can be listed here. Currently the only supported document type is IRS Form 1099-INT.',
)

export type Document = typeof DocumentSchema.infer

export const DocumentListSchema = type({
  data: type(DocumentSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Document objects')

export type DocumentList = typeof DocumentListSchema.infer

export const EntitySchema = type({
  corporation: type(
    type({
      address: type({
        city: type('string').describe('The city of the address.'),
        line1: type('string').describe('The first line of the address.'),
        line2: type('string | null').describe('The second line of the address.'),
        state: type('string').describe(
          'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        ),
        zip: type('string').describe('The ZIP code of the address.'),
      }).describe("The corporation's address."),
      beneficial_owners: type(
        type({
          company_title: type('string | null').describe(
            "This person's role or title within the entity.",
          ),
          individual: type({
            address: type({
              city: type('string').describe('The city of the address.'),
              line1: type('string').describe('The first line of the address.'),
              line2: type('string | null').describe('The second line of the address.'),
              state: type('string').describe(
                'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
              ),
              zip: type('string').describe('The ZIP code of the address.'),
            }).describe("The person's address."),
            date_of_birth: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The person's date of birth in YYYY-MM-DD format."),
            identification: type({
              method: type(
                "'social_security_number' | 'individual_taxpayer_identification_number' | 'passport' | 'drivers_license' | 'other'",
              ).describe("A method that can be used to verify the individual's identity."),
              number_last4: type('string').describe(
                "The last 4 digits of the identification number that can be used to verify the individual's identity.",
              ),
            }).describe("A means of verifying the person's identity."),
            name: type('string').describe("The person's legal name."),
          }).describe('Personal details for the beneficial owner.'),
          prong: type("'ownership' | 'control'").describe(
            'Why this person is considered a beneficial owner of the entity.',
          ),
        }),
      )
        .array()
        .describe(
          'The identifying details of anyone controlling or owning 25% or more of the corporation.',
        ),
      incorporation_state: type('string | null').describe(
        "The two-letter United States Postal Service (USPS) abbreviation for the corporation's state of incorporation.",
      ),
      name: type('string').describe('The legal name of the corporation.'),
      tax_identifier: type('string | null').describe(
        'The Employer Identification Number (EIN) for the corporation.',
      ),
      website: type('string | null').describe('The website of the corporation.'),
    }),
  )
    .or('null')
    .describe(
      'Details of the corporation entity. Will be present if `structure` is equal to `corporation`.',
    ),
  description: type('string | null').describe("The entity's description for display purposes."),
  id: type('string').describe("The entity's identifier."),
  joint: type(
    type({
      individuals: type(
        type({
          address: type({
            city: type('string').describe('The city of the address.'),
            line1: type('string').describe('The first line of the address.'),
            line2: type('string | null').describe('The second line of the address.'),
            state: type('string').describe(
              'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
            ),
            zip: type('string').describe('The ZIP code of the address.'),
          }).describe("The person's address."),
          date_of_birth: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The person's date of birth in YYYY-MM-DD format."),
          identification: type({
            method: type(
              "'social_security_number' | 'individual_taxpayer_identification_number' | 'passport' | 'drivers_license' | 'other'",
            ).describe("A method that can be used to verify the individual's identity."),
            number_last4: type('string').describe(
              "The last 4 digits of the identification number that can be used to verify the individual's identity.",
            ),
          }).describe("A means of verifying the person's identity."),
          name: type('string').describe("The person's legal name."),
        }),
      )
        .array()
        .describe('The two individuals that share control of the entity.'),
      name: type('string').describe("The entity's name."),
    }),
  )
    .or('null')
    .describe('Details of the joint entity. Will be present if `structure` is equal to `joint`.'),
  natural_person: type(
    type({
      address: type({
        city: type('string').describe('The city of the address.'),
        line1: type('string').describe('The first line of the address.'),
        line2: type('string | null').describe('The second line of the address.'),
        state: type('string').describe(
          'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        ),
        zip: type('string').describe('The ZIP code of the address.'),
      }).describe("The person's address."),
      date_of_birth: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe("The person's date of birth in YYYY-MM-DD format."),
      identification: type({
        method: type(
          "'social_security_number' | 'individual_taxpayer_identification_number' | 'passport' | 'drivers_license' | 'other'",
        ).describe("A method that can be used to verify the individual's identity."),
        number_last4: type('string').describe(
          "The last 4 digits of the identification number that can be used to verify the individual's identity.",
        ),
      }).describe("A means of verifying the person's identity."),
      name: type('string').describe("The person's legal name."),
    }),
  )
    .or('null')
    .describe(
      'Details of the natural person entity. Will be present if `structure` is equal to `natural_person`.',
    ),
  relationship: type("'affiliated' | 'informational' | 'unaffiliated'").describe(
    'The relationship between your group and the entity.',
  ),
  structure: type("'corporation' | 'natural_person' | 'joint' | 'trust'").describe(
    "The entity's legal structure.",
  ),
  supplemental_documents: type(
    type({ file_id: type('string').describe('The File containing the document.') }),
  )
    .array()
    .describe('Additional documentation associated with the entity.'),
  trust: type(
    type({
      address: type({
        city: type('string').describe('The city of the address.'),
        line1: type('string').describe('The first line of the address.'),
        line2: type('string | null').describe('The second line of the address.'),
        state: type('string').describe(
          'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
        ),
        zip: type('string').describe('The ZIP code of the address.'),
      }).describe("The trust's address."),
      category: type("'revocable' | 'irrevocable'").describe(
        'Whether the trust is `revocable` or `irrevocable`.',
      ),
      formation_document_file_id: type('string | null').describe(
        'The ID for the File containing the formation document of the trust.',
      ),
      formation_state: type('string | null').describe(
        'The two-letter United States Postal Service (USPS) abbreviation for the state in which the trust was formed.',
      ),
      grantor: type(
        type({
          address: type({
            city: type('string').describe('The city of the address.'),
            line1: type('string').describe('The first line of the address.'),
            line2: type('string | null').describe('The second line of the address.'),
            state: type('string').describe(
              'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
            ),
            zip: type('string').describe('The ZIP code of the address.'),
          }).describe("The person's address."),
          date_of_birth: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The person's date of birth in YYYY-MM-DD format."),
          identification: type({
            method: type(
              "'social_security_number' | 'individual_taxpayer_identification_number' | 'passport' | 'drivers_license' | 'other'",
            ).describe("A method that can be used to verify the individual's identity."),
            number_last4: type('string').describe(
              "The last 4 digits of the identification number that can be used to verify the individual's identity.",
            ),
          }).describe("A means of verifying the person's identity."),
          name: type('string').describe("The person's legal name."),
        }),
      )
        .or('null')
        .describe('The grantor of the trust. Will be present if the `category` is `revocable`.'),
      name: type('string').describe("The trust's name"),
      tax_identifier: type('string | null').describe(
        'The Employer Identification Number (EIN) of the trust itself.',
      ),
      trustees: type(
        type({
          individual: type(
            type({
              address: type({
                city: type('string').describe('The city of the address.'),
                line1: type('string').describe('The first line of the address.'),
                line2: type('string | null').describe('The second line of the address.'),
                state: type('string').describe(
                  'The two-letter United States Postal Service (USPS) abbreviation for the state of the address.',
                ),
                zip: type('string').describe('The ZIP code of the address.'),
              }).describe("The person's address."),
              date_of_birth: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("The person's date of birth in YYYY-MM-DD format."),
              identification: type({
                method: type(
                  "'social_security_number' | 'individual_taxpayer_identification_number' | 'passport' | 'drivers_license' | 'other'",
                ).describe("A method that can be used to verify the individual's identity."),
                number_last4: type('string').describe(
                  "The last 4 digits of the identification number that can be used to verify the individual's identity.",
                ),
              }).describe("A means of verifying the person's identity."),
              name: type('string').describe("The person's legal name."),
            }),
          )
            .or('null')
            .describe(
              "The individual trustee of the trust. Will be present if the trustee's `structure` is equal to `individual`.",
            ),
          structure: type("'individual'").describe(
            'The structure of the trustee. Will always be equal to `individual`.',
          ),
        }),
      )
        .array()
        .describe('The trustees of the trust.'),
    }),
  )
    .or('null')
    .describe('Details of the trust entity. Will be present if `structure` is equal to `trust`.'),
  type: type("'entity'").describe(
    "A constant representing the object's type. For this resource it will always be `entity`.",
  ),
}).describe(
  'Entities are the legal entities that own accounts. They can be people, corporations, partnerships, or trusts.',
)

export type Entity = typeof EntitySchema.infer

export const EntityListSchema = type({
  data: type(EntitySchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Entity objects')

export type EntityList = typeof EntityListSchema.infer

export const ErrorSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          detail: 'string | null',
                          status: '404',
                          title: 'string',
                          type: "'api_method_not_found_error'",
                        }),
                      ).or(
                        type({
                          detail: 'string | null',
                          status: '403',
                          title: 'string',
                          type: "'environment_mismatch_error'",
                        }),
                      ),
                    ).or(
                      type({
                        detail: 'string | null',
                        status: '409',
                        title: 'string',
                        type: "'idempotency_conflict_error'",
                      }),
                    ),
                  ).or(
                    type({
                      detail: 'string | null',
                      status: '422',
                      title: 'string',
                      type: "'idempotency_unprocessable_error'",
                    }),
                  ),
                ).or(
                  type({
                    detail: 'string | null',
                    status: '403',
                    title: 'string',
                    type: "'insufficient_permissions_error'",
                  }),
                ),
              ).or(
                type({
                  detail: 'string | null',
                  status: '500',
                  title: 'string',
                  type: "'internal_server_error'",
                }),
              ),
            ).or(
              type({
                detail: 'string | null',
                status: '401',
                title: 'string',
                type: "'invalid_api_key_error'",
              }),
            ),
          ).or(
            type({
              detail: 'string | null',
              status: '409',
              title: 'string',
              type: "'invalid_operation_error'",
            }),
          ),
        ).or(
          type({
            detail: 'string | null',
            'errors?': type(type({}))
              .array()
              .describe('All errors related to parsing the request parameters.'),
            status: '400',
            title: 'string',
            type: "'invalid_parameters_error'",
          }),
        ),
      ).or(
        type({
          detail: 'string | null',
          status: '400',
          title: 'string',
          type: "'malformed_request_error'",
        }),
      ),
    ).or(
      type({
        detail: 'string | null',
        status: '404',
        title: 'string',
        type: "'object_not_found_error'",
      }),
    ),
  ).or(
    type({
      detail: 'string | null',
      status: '403',
      title: 'string',
      type: "'private_feature_error'",
    }),
  ),
).or(
  type({
    detail: 'string | null',
    'retry_after?': type('number.integer | null').describe(''),
    status: '429',
    title: 'string',
    type: "'rate_limited_error'",
  }),
)

export type Error = typeof ErrorSchema.infer

export const EventSchema = type({
  associated_object_id: type('string').describe(
    'The identifier of the object that generated this Event.',
  ),
  associated_object_type: type('string').describe(
    'The type of the object that generated this Event.',
  ),
  category: type
    .enumerated(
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
    )
    .describe(
      'The category of the Event. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the Event was created.'),
  id: type('string').describe('The Event identifier.'),
  type: type("'event'").describe(
    "A constant representing the object's type. For this resource it will always be `event`.",
  ),
}).describe(
  'Events are records of things that happened to objects in the API. They also result in webhooks being generated.',
)

export type Event = typeof EventSchema.infer

export const EventListSchema = type({
  data: type(EventSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Event objects')

export type EventList = typeof EventListSchema.infer

export const EventSubscriptionSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the event subscription was created.'),
  id: type('string').describe('The event subscription identifier.'),
  selected_event_category: type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      'If specified, this subscription will only receive webhooks for Events with the specified `category`.',
    ),
  shared_secret: type('string').describe('The key that will be used to sign webhooks.'),
  status: type("'active' | 'disabled' | 'deleted' | 'requires_attention'").describe(
    "This indicates if we'll send notifications to this subscription.",
  ),
  type: type("'event_subscription'").describe(
    "A constant representing the object's type. For this resource it will always be `event_subscription`.",
  ),
  url: type('string').describe("The webhook url where we'll send notifications."),
}).describe(
  'Webhooks are event notifications we send to you by HTTPS POST requests. Event Subscriptions are how you configure your application to listen for them. You can create an Event Subscription through your [developer dashboard](https://dashboard.increase.com/developers/webhooks) or the API. For more information, see our [webhooks guide](https://increase.com/documentation/webhooks).',
)

export type EventSubscription = typeof EventSubscriptionSchema.infer

export const EventSubscriptionListSchema = type({
  data: type(EventSubscriptionSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Event Subscription objects')

export type EventSubscriptionList = typeof EventSubscriptionListSchema.infer

export const ExternalAccountSchema = type({
  account_number: type('string').describe('The destination account number.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the External Account was created.',
  ),
  description: type('string').describe("The External Account's description for display purposes."),
  funding: type("'checking' | 'savings' | 'other'").describe(
    'The type of the account to which the transfer will be sent.',
  ),
  id: type('string').describe("The External Account's identifier."),
  routing_number: type('string').describe(
    "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
  ),
  status: type("'active' | 'archived'").describe("The External Account's status."),
  type: type("'external_account'").describe(
    "A constant representing the object's type. For this resource it will always be `external_account`.",
  ),
  verification_status: type("'unverified' | 'pending' | 'verified'").describe(
    'If you have verified ownership of the External Account.',
  ),
}).describe(
  'External Accounts represent accounts at financial institutions other than Increase. You can use this API to store their details for reuse.',
)

export type ExternalAccount = typeof ExternalAccountSchema.infer

export const ExternalAccountListSchema = type({
  data: type(ExternalAccountSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of External Account objects')

export type ExternalAccountList = typeof ExternalAccountListSchema.infer

export const FileSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the File was created.'),
  description: type('string | null').describe('A description of the File.'),
  direction: type("'to_increase' | 'from_increase'").describe(
    'Whether the File was generated by Increase or by you and sent to Increase.',
  ),
  download_url: type('string | null').describe(
    'A URL from where the File can be downloaded at this point in time. The location of this URL may change over time.',
  ),
  filename: type('string | null').describe(
    'The filename that was provided upon upload or generated by Increase.',
  ),
  id: type('string').describe("The File's identifier."),
  purpose: type(
    "'check_image_front' | 'check_image_back' | 'form_1099_int' | 'form_ss_4' | 'identity_document' | 'increase_statement' | 'other' | 'trust_formation_document' | 'digital_wallet_artwork' | 'digital_wallet_app_icon' | 'entity_supplemental_document'",
  ).describe(
    'What the File will be used for. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
  ),
  type: type("'file'").describe(
    "A constant representing the object's type. For this resource it will always be `file`.",
  ),
}).describe(
  "Files are objects that represent a file hosted on Increase's servers. The file may have been uploaded by you (for example, when uploading a check image) or it may have been created by Increase (for example, an autogenerated statement PDF).",
)

export type File = typeof FileSchema.infer

export const FileListSchema = type({
  data: type(FileSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of File objects')

export type FileList = typeof FileListSchema.infer

export const GroupSchema = type({
  ach_debit_status: type("'disabled' | 'enabled'").describe(
    'If the Group is allowed to create ACH debits.',
  ),
  activation_status: type("'unactivated' | 'activated'").describe(
    'If the Group is activated or not.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) time at which the Group was created.',
  ),
  id: type('string').describe('The Group identifier.'),
  type: type("'group'").describe(
    "A constant representing the object's type. For this resource it will always be `group`.",
  ),
}).describe(
  'Groups represent organizations using Increase. You can retrieve information about your own organization via the API, or (more commonly) OAuth platforms can retrieve information about the organizations that have granted them access.',
)

export type Group = typeof GroupSchema.infer

export const InboundAchTransferReturnSchema = type({
  id: type('string').describe('The ID of the Inbound ACH Transfer Return.'),
  inbound_ach_transfer_transaction_id: type('string').describe(
    'The ID for the Transaction that is being returned.',
  ),
  reason: type(
    "'authorization_revoked_by_customer' | 'payment_stopped' | 'customer_advised_unauthorized_improper_ineligible_or_incomplete' | 'representative_payee_deceased_or_unable_to_continue_in_that_capacity' | 'beneficiary_or_account_holder_deceased' | 'credit_entry_refused_by_receiver' | 'duplicate_entry' | 'corporate_customer_advised_not_authorized'",
  ).describe('The reason why this transfer will be returned. This is sent to the initiating bank.'),
  status: type("'pending_submitting' | 'submitted'").describe(
    'The lifecycle status of the transfer.',
  ),
  submission: type(
    type({
      submitted_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the ACH transfer return was sent to FedACH.'),
      trace_number: type('string').describe('The trace number for the submission.'),
    }),
  )
    .or('null')
    .describe('After the return is submitted to FedACH, this will contain supplemental details.'),
  transaction_id: type('string | null').describe(
    'The ID for the transaction refunding the transfer.',
  ),
  type: type("'inbound_ach_transfer_return'").describe(
    "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_return`.",
  ),
}).describe(
  "If unauthorized activity occurs via ACH, you can create an Inbound ACH Transfer Return and we'll reverse the transaction. You can create an Inbound ACH Transfer return the first two days after receiving an Inbound ACH Transfer.",
)

export type InboundAchTransferReturn = typeof InboundAchTransferReturnSchema.infer

export const InboundAchTransferReturnListSchema = type({
  data: type(InboundAchTransferReturnSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Inbound ACH Transfer Return objects')

export type InboundAchTransferReturnList = typeof InboundAchTransferReturnListSchema.infer

export const InboundAchTransferSimulationResultSchema = type({
  declined_transaction: type(
    type({
      account_id: type('string').describe(
        'The identifier for the Account the Declined Transaction belongs to.',
      ),
      amount: type('number.integer').describe(
        'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      ),
      currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
      ),
      description: type('string').describe('This is the description the vendor provides.'),
      id: type('string').describe('The Declined Transaction identifier.'),
      route_id: type('string | null').describe(
        'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
      ),
      route_type: type('string | null').describe(
        'The type of the route this Declined Transaction came through.',
      ),
      source: type({
        ach_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            originator_company_descriptive_date: type('string | null').describe(''),
            originator_company_discretionary_data: type('string | null').describe(''),
            originator_company_id: type('string').describe(''),
            originator_company_name: type('string').describe(''),
            reason: type(
              "'ach_route_canceled' | 'ach_route_disabled' | 'breaches_limit' | 'credit_entry_refused_by_receiver' | 'duplicate_return' | 'entity_not_active' | 'transaction_not_allowed' | 'group_locked' | 'insufficient_funds' | 'no_ach_route' | 'originator_request'",
            ).describe('Why the ACH transfer was declined.'),
            receiver_id_number: type('string | null').describe(''),
            receiver_name: type('string | null').describe(''),
            trace_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
          ),
        card_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            ),
            digital_wallet_token_id: type('string | null').describe(
              'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
            ),
            merchant_acceptor_id: type('string').describe(
              'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
            ),
            merchant_category_code: type('string | null').describe(
              'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            ),
            merchant_city: type('string | null').describe('The city the merchant resides in.'),
            merchant_country: type('string | null').describe(
              'The country the merchant resides in.',
            ),
            merchant_descriptor: type('string').describe(
              'The merchant descriptor of the merchant the card is transacting with.',
            ),
            merchant_state: type('string | null').describe('The state the merchant resides in.'),
            network: type("'visa'").describe(
              'The payment network used to process this card authorization',
            ),
            network_details: type({
              visa: type({
                electronic_commerce_indicator: type(
                  "'mail_phone_order' | 'recurring' | 'installment' | 'unknown_mail_phone_order' | 'secure_electronic_commerce' | 'non_authenticated_security_transaction_at_3ds_capable_merchant' | 'non_authenticated_security_transaction' | 'non_secure_transaction' | null",
                ).describe(
                  "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                ),
                point_of_service_entry_mode: type(
                  "'manual' | 'magnetic_stripe_no_cvv' | 'optical_code' | 'integrated_circuit_card' | 'contactless' | 'credential_on_file' | 'magnetic_stripe' | 'contactless_magnetic_stripe' | 'integrated_circuit_card_no_cvv' | null",
                ).describe(
                  "The method used to enter the cardholder's primary account number and card expiration date",
                ),
              }).describe('Fields specific to the `visa` network'),
            }).describe('Fields specific to the `network`'),
            real_time_decision_id: type('string | null').describe(
              'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
            ),
            reason: type(
              "'card_not_active' | 'entity_not_active' | 'group_locked' | 'insufficient_funds' | 'cvv2_mismatch' | 'transaction_not_allowed' | 'breaches_limit' | 'webhook_declined' | 'webhook_timed_out' | 'declined_by_stand_in_processing'",
            ).describe('Why the transaction was declined.'),
          }),
        )
          .or('null')
          .describe(
            'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
          ),
        card_route_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            ),
            merchant_acceptor_id: type('string').describe(''),
            merchant_category_code: type('string | null').describe(''),
            merchant_city: type('string | null').describe(''),
            merchant_country: type('string').describe(''),
            merchant_descriptor: type('string').describe(''),
            merchant_state: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
          ),
        category: type(
          "'ach_decline' | 'card_decline' | 'check_decline' | 'inbound_real_time_payments_transfer_decline' | 'international_ach_decline' | 'card_route_decline' | 'other'",
        ).describe(
          'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        ),
        check_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            auxiliary_on_us: type('string | null').describe(''),
            reason: type(
              "'ach_route_canceled' | 'ach_route_disabled' | 'breaches_limit' | 'entity_not_active' | 'group_locked' | 'insufficient_funds' | 'unable_to_locate_account' | 'unable_to_process' | 'refer_to_image' | 'stop_payment_requested' | 'returned'",
            ).describe('Why the check was declined.'),
          }),
        )
          .or('null')
          .describe(
            'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
          ),
        inbound_real_time_payments_transfer_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            creditor_name: type('string').describe(
              'The name the sender of the transfer specified as the recipient of the transfer.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
            ),
            debtor_account_number: type('string').describe(
              'The account number of the account that sent the transfer.',
            ),
            debtor_name: type('string').describe(
              'The name provided by the sender of the transfer.',
            ),
            debtor_routing_number: type('string').describe(
              'The routing number of the account that sent the transfer.',
            ),
            reason: type(
              "'account_number_canceled' | 'account_number_disabled' | 'group_locked' | 'entity_not_active' | 'real_time_payments_not_enabled'",
            ).describe('Why the transfer was declined.'),
            remittance_information: type('string | null').describe(
              'Additional information included with the transfer.',
            ),
            transaction_identification: type('string').describe(
              'The Real Time Payments network identification of the declined transfer.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
          ),
        international_ach_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            destination_country_code: type('string').describe(''),
            destination_currency_code: type('string').describe(''),
            foreign_exchange_indicator: type('string').describe(''),
            foreign_exchange_reference: type('string | null').describe(''),
            foreign_exchange_reference_indicator: type('string').describe(''),
            foreign_payment_amount: type('number.integer').describe(''),
            foreign_trace_number: type('string | null').describe(''),
            international_transaction_type_code: type('string').describe(''),
            originating_currency_code: type('string').describe(''),
            originating_depository_financial_institution_branch_country:
              type('string').describe(''),
            originating_depository_financial_institution_id: type('string').describe(''),
            originating_depository_financial_institution_id_qualifier: type('string').describe(''),
            originating_depository_financial_institution_name: type('string').describe(''),
            originator_city: type('string').describe(''),
            originator_company_entry_description: type('string').describe(''),
            originator_country: type('string').describe(''),
            originator_identification: type('string').describe(''),
            originator_name: type('string').describe(''),
            originator_postal_code: type('string | null').describe(''),
            originator_state_or_province: type('string | null').describe(''),
            originator_street_address: type('string').describe(''),
            payment_related_information: type('string | null').describe(''),
            payment_related_information2: type('string | null').describe(''),
            receiver_city: type('string').describe(''),
            receiver_country: type('string').describe(''),
            receiver_identification_number: type('string | null').describe(''),
            receiver_postal_code: type('string | null').describe(''),
            receiver_state_or_province: type('string | null').describe(''),
            receiver_street_address: type('string').describe(''),
            receiving_company_or_individual_name: type('string').describe(''),
            receiving_depository_financial_institution_country: type('string').describe(''),
            receiving_depository_financial_institution_id: type('string').describe(''),
            receiving_depository_financial_institution_id_qualifier: type('string').describe(''),
            receiving_depository_financial_institution_name: type('string').describe(''),
            trace_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
          ),
      }).describe(
        "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
      ),
      type: type("'declined_transaction'").describe(
        "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
      ),
    }),
  )
    .or('null')
    .describe(
      "If the ACH Transfer attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: inbound_ach_transfer`.",
    ),
  transaction: type(
    type({
      account_id: type('string').describe(
        'The identifier for the Account the Transaction belongs to.',
      ),
      amount: type('number.integer').describe(
        'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      ),
      currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
      ),
      description: type('string').describe(
        'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
      ),
      id: type('string').describe('The Transaction identifier.'),
      route_id: type('string | null').describe(
        'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
      ),
      route_type: type('string | null').describe(
        'The type of the route this Transaction came through.',
      ),
      source: type({
        account_transfer_intention: type(
          type({
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            ),
            description: type('string').describe('The description you chose to give the transfer.'),
            destination_account_id: type('string').describe(
              'The identifier of the Account to where the Account Transfer was sent.',
            ),
            source_account_id: type('string').describe(
              'The identifier of the Account from where the Account Transfer was sent.',
            ),
            transfer_id: type('string').describe(
              'The identifier of the Account Transfer that led to this Pending Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
          ),
        ach_check_conversion: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            file_id: type('string').describe(
              'The identifier of the File containing an image of the returned check.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
          ),
        ach_check_conversion_return: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            return_reason_code: type('string').describe('Why the transfer was returned.'),
          }),
        )
          .or('null')
          .describe(
            'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
          ),
        ach_transfer_intention: type(
          type({
            account_number: type('string').describe(''),
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            routing_number: type('string').describe(''),
            statement_descriptor: type('string').describe(''),
            transfer_id: type('string').describe(
              'The identifier of the ACH Transfer that led to this Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
          ),
        ach_transfer_rejection: type(
          type({
            transfer_id: type('string').describe(
              'The identifier of the ACH Transfer that led to this Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
          ),
        ach_transfer_return: type(
          type({
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
            ),
            return_reason_code: type
              .enumerated(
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
              )
              .describe('Why the ACH Transfer was returned.'),
            transaction_id: type('string').describe(
              'The identifier of the Tranasaction associated with this return.',
            ),
            transfer_id: type('string').describe(
              'The identifier of the ACH Transfer associated with this return.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
          ),
        card_dispute_acceptance: type(
          type({
            accepted_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
            ),
            card_dispute_id: type('string').describe(
              'The identifier of the Card Dispute that was accepted.',
            ),
            transaction_id: type('string | null').describe(
              'The identifier of the Transaction that was created to return the disputed funds to your account.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
          ),
        card_refund: type(
          type({
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            card_settlement_transaction_id: type('string | null').describe(
              'The identifier for the Transaction this refunds, if any.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            type: type("'card_refund'").describe(
              "A constant representing the object's type. For this resource it will always be `card_refund`.",
            ),
          }),
        )
          .or('null')
          .describe(
            'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
          ),
        card_route_refund: type(
          type({
            amount: type('number.integer').describe(
              'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
            ),
            merchant_acceptor_id: type('string').describe(''),
            merchant_category_code: type('string | null').describe(''),
            merchant_city: type('string | null').describe(''),
            merchant_country: type('string').describe(''),
            merchant_descriptor: type('string').describe(''),
            merchant_state: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
          ),
        card_route_settlement: type(
          type({
            amount: type('number.integer').describe(
              'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
            ),
            merchant_acceptor_id: type('string').describe(''),
            merchant_category_code: type('string | null').describe(''),
            merchant_city: type('string | null').describe(''),
            merchant_country: type('string | null').describe(''),
            merchant_descriptor: type('string').describe(''),
            merchant_state: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
          ),
        card_settlement: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
            ),
            merchant_category_code: type('string').describe(''),
            merchant_city: type('string | null').describe(''),
            merchant_country: type('string').describe(''),
            merchant_name: type('string | null').describe(''),
            merchant_state: type('string | null').describe(''),
            pending_transaction_id: type('string | null').describe(
              'The identifier of the Pending Transaction associated with this Transaction.',
            ),
            presentment_amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's presentment currency.",
            ),
            presentment_currency: type('string').describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
            ),
            type: type("'card_settlement'").describe(
              "A constant representing the object's type. For this resource it will always be `card_settlement`.",
            ),
          }),
        )
          .or('null')
          .describe(
            'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
          ),
        category: type
          .enumerated(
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
          )
          .describe(
            'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          ),
        check_deposit_acceptance: type(
          type({
            account_number: type('string').describe('The account number printed on the check.'),
            amount: type('number.integer').describe(
              "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            auxiliary_on_us: type('string | null').describe(
              'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
            ),
            check_deposit_id: type('string').describe(
              'The ID of the Check Deposit that was accepted.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            routing_number: type('string').describe('The routing number printed on the check.'),
            serial_number: type('string | null').describe(
              'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
          ),
        check_deposit_return: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            check_deposit_id: type('string').describe(
              'The identifier of the Check Deposit that was returned.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            return_reason: type(
              "'ach_conversion_not_supported' | 'closed_account' | 'duplicate_submission' | 'insufficient_funds' | 'no_account' | 'not_authorized' | 'stale_dated' | 'stop_payment' | 'unknown_reason' | 'unmatched_details' | 'unreadable_image'",
            ).describe(''),
            returned_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
            ),
            transaction_id: type('string').describe(
              'The identifier of the transaction that reversed the original check deposit transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
          ),
        check_transfer_intention: type(
          type({
            address_city: type('string').describe("The city of the check's destination."),
            address_line1: type('string').describe(
              "The street address of the check's destination.",
            ),
            address_line2: type('string | null').describe(
              "The second line of the address of the check's destination.",
            ),
            address_state: type('string').describe("The state of the check's destination."),
            address_zip: type('string').describe("The postal code of the check's destination."),
            amount: type('number.integer').describe('The transfer amount in USD cents.'),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
            ),
            recipient_name: type('string').describe('The name that will be printed on the check.'),
            transfer_id: type('string').describe(
              'The identifier of the Check Transfer with which this is associated.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
          ),
        check_transfer_rejection: type(
          type({
            transfer_id: type('string').describe(
              'The identifier of the Check Transfer that led to this Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
          ),
        check_transfer_return: type(
          type({
            file_id: type('string | null').describe(
              'If available, a document with additional information about the return.',
            ),
            transfer_id: type('string').describe('The identifier of the returned Check Transfer.'),
          }),
        )
          .or('null')
          .describe(
            'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
          ),
        check_transfer_stop_payment_request: type(
          type({
            requested_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time the stop-payment was requested.'),
            transaction_id: type('string').describe(
              'The transaction ID of the corresponding credit transaction.',
            ),
            transfer_id: type('string').describe('The ID of the check transfer that was stopped.'),
            type: type("'check_transfer_stop_payment_request'").describe(
              "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
          ),
        dispute_resolution: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            disputed_transaction_id: type('string').describe(
              'The identifier of the Transaction that was disputed.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
          ),
        empyreal_cash_deposit: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            bag_id: type('string').describe(''),
            deposit_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
          ),
        inbound_ach_transfer: type(
          type({
            amount: type('number.integer').describe(
              'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            originator_company_descriptive_date: type('string | null').describe(''),
            originator_company_discretionary_data: type('string | null').describe(''),
            originator_company_entry_description: type('string').describe(''),
            originator_company_id: type('string').describe(''),
            originator_company_name: type('string').describe(''),
            receiver_id_number: type('string | null').describe(''),
            receiver_name: type('string | null').describe(''),
            trace_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
          ),
        inbound_check: type(
          type({
            amount: type('number.integer').describe(
              'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            check_front_image_file_id: type('string | null').describe(''),
            check_number: type('string | null').describe(''),
            check_rear_image_file_id: type('string | null').describe(''),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
          ),
        inbound_international_ach_transfer: type(
          type({
            amount: type('number.integer').describe(
              'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            destination_country_code: type('string').describe(''),
            destination_currency_code: type('string').describe(''),
            foreign_exchange_indicator: type('string').describe(''),
            foreign_exchange_reference: type('string | null').describe(''),
            foreign_exchange_reference_indicator: type('string').describe(''),
            foreign_payment_amount: type('number.integer').describe(''),
            foreign_trace_number: type('string | null').describe(''),
            international_transaction_type_code: type('string').describe(''),
            originating_currency_code: type('string').describe(''),
            originating_depository_financial_institution_branch_country:
              type('string').describe(''),
            originating_depository_financial_institution_id: type('string').describe(''),
            originating_depository_financial_institution_id_qualifier: type('string').describe(''),
            originating_depository_financial_institution_name: type('string').describe(''),
            originator_city: type('string').describe(''),
            originator_company_entry_description: type('string').describe(''),
            originator_country: type('string').describe(''),
            originator_identification: type('string').describe(''),
            originator_name: type('string').describe(''),
            originator_postal_code: type('string | null').describe(''),
            originator_state_or_province: type('string | null').describe(''),
            originator_street_address: type('string').describe(''),
            payment_related_information: type('string | null').describe(''),
            payment_related_information2: type('string | null').describe(''),
            receiver_city: type('string').describe(''),
            receiver_country: type('string').describe(''),
            receiver_identification_number: type('string | null').describe(''),
            receiver_postal_code: type('string | null').describe(''),
            receiver_state_or_province: type('string | null').describe(''),
            receiver_street_address: type('string').describe(''),
            receiving_company_or_individual_name: type('string').describe(''),
            receiving_depository_financial_institution_country: type('string').describe(''),
            receiving_depository_financial_institution_id: type('string').describe(''),
            receiving_depository_financial_institution_id_qualifier: type('string').describe(''),
            receiving_depository_financial_institution_name: type('string').describe(''),
            trace_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
          ),
        inbound_real_time_payments_transfer_confirmation: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
            ),
            creditor_name: type('string').describe(
              'The name the sender of the transfer specified as the recipient of the transfer.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
            ),
            debtor_account_number: type('string').describe(
              'The account number of the account that sent the transfer.',
            ),
            debtor_name: type('string').describe(
              'The name provided by the sender of the transfer.',
            ),
            debtor_routing_number: type('string').describe(
              'The routing number of the account that sent the transfer.',
            ),
            remittance_information: type('string | null').describe(
              'Additional information included with the transfer.',
            ),
            transaction_identification: type('string').describe(
              'The Real Time Payments network identification of the transfer',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
          ),
        inbound_wire_drawdown_payment: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            beneficiary_address_line1: type('string | null').describe(''),
            beneficiary_address_line2: type('string | null').describe(''),
            beneficiary_address_line3: type('string | null').describe(''),
            beneficiary_name: type('string | null').describe(''),
            beneficiary_reference: type('string | null').describe(''),
            description: type('string').describe(''),
            input_message_accountability_data: type('string | null').describe(''),
            originator_address_line1: type('string | null').describe(''),
            originator_address_line2: type('string | null').describe(''),
            originator_address_line3: type('string | null').describe(''),
            originator_name: type('string | null').describe(''),
            originator_to_beneficiary_information: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
          ),
        inbound_wire_drawdown_payment_reversal: type(
          type({
            amount: type('number.integer').describe('The amount that was reversed.'),
            description: type('string').describe(
              'The description on the reversal message from Fedwire.',
            ),
            input_cycle_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The Fedwire cycle date for the wire reversal.'),
            input_message_accountability_data: type('string').describe(
              'The Fedwire transaction identifier.',
            ),
            input_sequence_number: type('string').describe('The Fedwire sequence number.'),
            input_source: type('string').describe('The Fedwire input source identifier.'),
            previous_message_input_cycle_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The Fedwire cycle date for the wire transfer that was reversed.'),
            previous_message_input_message_accountability_data: type('string').describe(
              'The Fedwire transaction identifier for the wire transfer that was reversed.',
            ),
            previous_message_input_sequence_number: type('string').describe(
              'The Fedwire sequence number for the wire transfer that was reversed.',
            ),
            previous_message_input_source: type('string').describe(
              'The Fedwire input source identifier for the wire transfer that was reversed.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
          ),
        inbound_wire_reversal: type(
          type({
            amount: type('number.integer').describe('The amount that was reversed.'),
            description: type('string').describe(
              'The description on the reversal message from Fedwire.',
            ),
            financial_institution_to_financial_institution_information: type(
              'string | null',
            ).describe(
              'Additional financial institution information included in the wire reversal.',
            ),
            input_cycle_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The Fedwire cycle date for the wire reversal.'),
            input_message_accountability_data: type('string').describe(
              'The Fedwire transaction identifier.',
            ),
            input_sequence_number: type('string').describe('The Fedwire sequence number.'),
            input_source: type('string').describe('The Fedwire input source identifier.'),
            previous_message_input_cycle_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The Fedwire cycle date for the wire transfer that was reversed.'),
            previous_message_input_message_accountability_data: type('string').describe(
              'The Fedwire transaction identifier for the wire transfer that was reversed.',
            ),
            previous_message_input_sequence_number: type('string').describe(
              'The Fedwire sequence number for the wire transfer that was reversed.',
            ),
            previous_message_input_source: type('string').describe(
              'The Fedwire input source identifier for the wire transfer that was reversed.',
            ),
            receiver_financial_institution_information: type('string | null').describe(
              'Information included in the wire reversal for the receiving financial institution.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
          ),
        inbound_wire_transfer: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            beneficiary_address_line1: type('string | null').describe(''),
            beneficiary_address_line2: type('string | null').describe(''),
            beneficiary_address_line3: type('string | null').describe(''),
            beneficiary_name: type('string | null').describe(''),
            beneficiary_reference: type('string | null').describe(''),
            description: type('string').describe(''),
            input_message_accountability_data: type('string | null').describe(''),
            originator_address_line1: type('string | null').describe(''),
            originator_address_line2: type('string | null').describe(''),
            originator_address_line3: type('string | null').describe(''),
            originator_name: type('string | null').describe(''),
            originator_to_beneficiary_information: type('string | null').describe(''),
            originator_to_beneficiary_information_line1: type('string | null').describe(''),
            originator_to_beneficiary_information_line2: type('string | null').describe(''),
            originator_to_beneficiary_information_line3: type('string | null').describe(''),
            originator_to_beneficiary_information_line4: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
          ),
        interest_payment: type(
          type({
            accrued_on_account_id: type('string | null').describe(
              'The account on which the interest was accrued.',
            ),
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
            ),
            period_end: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The end of the period for which this transaction paid interest.'),
            period_start: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The start of the period for which this transaction paid interest.'),
          }),
        )
          .or('null')
          .describe(
            'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
          ),
        internal_source: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
            ),
            reason: type(
              "'bank_migration' | 'cashback' | 'empyreal_adjustment' | 'error' | 'error_correction' | 'fees' | 'interest' | 'sample_funds' | 'sample_funds_return'",
            ).describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
          ),
        sample_funds: type(
          type({ originator: type('string').describe('Where the sample funds came from.') }),
        )
          .or('null')
          .describe(
            'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
          ),
        wire_drawdown_payment_intention: type(
          type({
            account_number: type('string').describe(''),
            amount: type('number.integer').describe('The transfer amount in USD cents.'),
            message_to_recipient: type('string').describe(''),
            routing_number: type('string').describe(''),
            transfer_id: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
          ),
        wire_drawdown_payment_rejection: type(type({ transfer_id: type('string').describe('') }))
          .or('null')
          .describe(
            'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
          ),
        wire_transfer_intention: type(
          type({
            account_number: type('string').describe('The destination account number.'),
            amount: type('number.integer').describe('The transfer amount in USD cents.'),
            message_to_recipient: type('string').describe(
              "The message that will show on the recipient's bank statement.",
            ),
            routing_number: type('string').describe(
              "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
            ),
            transfer_id: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
          ),
        wire_transfer_rejection: type(type({ transfer_id: type('string').describe('') }))
          .or('null')
          .describe(
            'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
          ),
      }).describe(
        'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
      ),
      type: type("'transaction'").describe(
        "A constant representing the object's type. For this resource it will always be `transaction`.",
      ),
    }),
  )
    .or('null')
    .describe(
      "If the ACH Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_ach_transfer`.",
    ),
  type: type("'inbound_ach_transfer_simulation_result'").describe(
    "A constant representing the object's type. For this resource it will always be `inbound_ach_transfer_simulation_result`.",
  ),
}).describe('The results of an inbound ACH Transfer simulation.')

export type InboundAchTransferSimulationResult =
  typeof InboundAchTransferSimulationResultSchema.infer

export const InboundCardAuthorizationSimulationResultSchema = type({
  declined_transaction: type(
    type({
      account_id: type('string').describe(
        'The identifier for the Account the Declined Transaction belongs to.',
      ),
      amount: type('number.integer').describe(
        'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      ),
      currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
      ),
      description: type('string').describe('This is the description the vendor provides.'),
      id: type('string').describe('The Declined Transaction identifier.'),
      route_id: type('string | null').describe(
        'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
      ),
      route_type: type('string | null').describe(
        'The type of the route this Declined Transaction came through.',
      ),
      source: type({
        ach_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            originator_company_descriptive_date: type('string | null').describe(''),
            originator_company_discretionary_data: type('string | null').describe(''),
            originator_company_id: type('string').describe(''),
            originator_company_name: type('string').describe(''),
            reason: type(
              "'ach_route_canceled' | 'ach_route_disabled' | 'breaches_limit' | 'credit_entry_refused_by_receiver' | 'duplicate_return' | 'entity_not_active' | 'transaction_not_allowed' | 'group_locked' | 'insufficient_funds' | 'no_ach_route' | 'originator_request'",
            ).describe('Why the ACH transfer was declined.'),
            receiver_id_number: type('string | null').describe(''),
            receiver_name: type('string | null').describe(''),
            trace_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
          ),
        card_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            ),
            digital_wallet_token_id: type('string | null').describe(
              'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
            ),
            merchant_acceptor_id: type('string').describe(
              'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
            ),
            merchant_category_code: type('string | null').describe(
              'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            ),
            merchant_city: type('string | null').describe('The city the merchant resides in.'),
            merchant_country: type('string | null').describe(
              'The country the merchant resides in.',
            ),
            merchant_descriptor: type('string').describe(
              'The merchant descriptor of the merchant the card is transacting with.',
            ),
            merchant_state: type('string | null').describe('The state the merchant resides in.'),
            network: type("'visa'").describe(
              'The payment network used to process this card authorization',
            ),
            network_details: type({
              visa: type({
                electronic_commerce_indicator: type(
                  "'mail_phone_order' | 'recurring' | 'installment' | 'unknown_mail_phone_order' | 'secure_electronic_commerce' | 'non_authenticated_security_transaction_at_3ds_capable_merchant' | 'non_authenticated_security_transaction' | 'non_secure_transaction' | null",
                ).describe(
                  "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                ),
                point_of_service_entry_mode: type(
                  "'manual' | 'magnetic_stripe_no_cvv' | 'optical_code' | 'integrated_circuit_card' | 'contactless' | 'credential_on_file' | 'magnetic_stripe' | 'contactless_magnetic_stripe' | 'integrated_circuit_card_no_cvv' | null",
                ).describe(
                  "The method used to enter the cardholder's primary account number and card expiration date",
                ),
              }).describe('Fields specific to the `visa` network'),
            }).describe('Fields specific to the `network`'),
            real_time_decision_id: type('string | null').describe(
              'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
            ),
            reason: type(
              "'card_not_active' | 'entity_not_active' | 'group_locked' | 'insufficient_funds' | 'cvv2_mismatch' | 'transaction_not_allowed' | 'breaches_limit' | 'webhook_declined' | 'webhook_timed_out' | 'declined_by_stand_in_processing'",
            ).describe('Why the transaction was declined.'),
          }),
        )
          .or('null')
          .describe(
            'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
          ),
        card_route_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            ),
            merchant_acceptor_id: type('string').describe(''),
            merchant_category_code: type('string | null').describe(''),
            merchant_city: type('string | null').describe(''),
            merchant_country: type('string').describe(''),
            merchant_descriptor: type('string').describe(''),
            merchant_state: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
          ),
        category: type(
          "'ach_decline' | 'card_decline' | 'check_decline' | 'inbound_real_time_payments_transfer_decline' | 'international_ach_decline' | 'card_route_decline' | 'other'",
        ).describe(
          'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        ),
        check_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            auxiliary_on_us: type('string | null').describe(''),
            reason: type(
              "'ach_route_canceled' | 'ach_route_disabled' | 'breaches_limit' | 'entity_not_active' | 'group_locked' | 'insufficient_funds' | 'unable_to_locate_account' | 'unable_to_process' | 'refer_to_image' | 'stop_payment_requested' | 'returned'",
            ).describe('Why the check was declined.'),
          }),
        )
          .or('null')
          .describe(
            'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
          ),
        inbound_real_time_payments_transfer_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            creditor_name: type('string').describe(
              'The name the sender of the transfer specified as the recipient of the transfer.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
            ),
            debtor_account_number: type('string').describe(
              'The account number of the account that sent the transfer.',
            ),
            debtor_name: type('string').describe(
              'The name provided by the sender of the transfer.',
            ),
            debtor_routing_number: type('string').describe(
              'The routing number of the account that sent the transfer.',
            ),
            reason: type(
              "'account_number_canceled' | 'account_number_disabled' | 'group_locked' | 'entity_not_active' | 'real_time_payments_not_enabled'",
            ).describe('Why the transfer was declined.'),
            remittance_information: type('string | null').describe(
              'Additional information included with the transfer.',
            ),
            transaction_identification: type('string').describe(
              'The Real Time Payments network identification of the declined transfer.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
          ),
        international_ach_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            destination_country_code: type('string').describe(''),
            destination_currency_code: type('string').describe(''),
            foreign_exchange_indicator: type('string').describe(''),
            foreign_exchange_reference: type('string | null').describe(''),
            foreign_exchange_reference_indicator: type('string').describe(''),
            foreign_payment_amount: type('number.integer').describe(''),
            foreign_trace_number: type('string | null').describe(''),
            international_transaction_type_code: type('string').describe(''),
            originating_currency_code: type('string').describe(''),
            originating_depository_financial_institution_branch_country:
              type('string').describe(''),
            originating_depository_financial_institution_id: type('string').describe(''),
            originating_depository_financial_institution_id_qualifier: type('string').describe(''),
            originating_depository_financial_institution_name: type('string').describe(''),
            originator_city: type('string').describe(''),
            originator_company_entry_description: type('string').describe(''),
            originator_country: type('string').describe(''),
            originator_identification: type('string').describe(''),
            originator_name: type('string').describe(''),
            originator_postal_code: type('string | null').describe(''),
            originator_state_or_province: type('string | null').describe(''),
            originator_street_address: type('string').describe(''),
            payment_related_information: type('string | null').describe(''),
            payment_related_information2: type('string | null').describe(''),
            receiver_city: type('string').describe(''),
            receiver_country: type('string').describe(''),
            receiver_identification_number: type('string | null').describe(''),
            receiver_postal_code: type('string | null').describe(''),
            receiver_state_or_province: type('string | null').describe(''),
            receiver_street_address: type('string').describe(''),
            receiving_company_or_individual_name: type('string').describe(''),
            receiving_depository_financial_institution_country: type('string').describe(''),
            receiving_depository_financial_institution_id: type('string').describe(''),
            receiving_depository_financial_institution_id_qualifier: type('string').describe(''),
            receiving_depository_financial_institution_name: type('string').describe(''),
            trace_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
          ),
      }).describe(
        "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
      ),
      type: type("'declined_transaction'").describe(
        "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
      ),
    }),
  )
    .or('null')
    .describe(
      "If the authorization attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: card_decline`.",
    ),
  pending_transaction: type(
    type({
      account_id: type('string').describe(
        'The identifier for the account this Pending Transaction belongs to.',
      ),
      amount: type('number.integer').describe(
        'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
      ),
      currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
      ),
      description: type('string').describe(
        'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
      ),
      id: type('string').describe('The Pending Transaction identifier.'),
      route_id: type('string | null').describe(
        'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
      ),
      route_type: type('string | null').describe(
        'The type of the route this Pending Transaction came through.',
      ),
      source: type({
        account_transfer_instruction: type(
          type({
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            ),
            transfer_id: type('string').describe(
              'The identifier of the Account Transfer that led to this Pending Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
          ),
        ach_transfer_instruction: type(
          type({
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            transfer_id: type('string').describe(
              'The identifier of the ACH Transfer that led to this Pending Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
          ),
        card_authorization: type(
          type({
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            digital_wallet_token_id: type('string | null').describe(
              'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
            ),
            merchant_acceptor_id: type('string').describe(
              'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
            ),
            merchant_category_code: type('string | null').describe(
              'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            ),
            merchant_city: type('string | null').describe('The city the merchant resides in.'),
            merchant_country: type('string | null').describe(
              'The country the merchant resides in.',
            ),
            merchant_descriptor: type('string').describe(
              'The merchant descriptor of the merchant the card is transacting with.',
            ),
            network: type("'visa'").describe(
              'The payment network used to process this card authorization',
            ),
            network_details: type({
              visa: type({
                electronic_commerce_indicator: type(
                  "'mail_phone_order' | 'recurring' | 'installment' | 'unknown_mail_phone_order' | 'secure_electronic_commerce' | 'non_authenticated_security_transaction_at_3ds_capable_merchant' | 'non_authenticated_security_transaction' | 'non_secure_transaction' | null",
                ).describe(
                  "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                ),
                point_of_service_entry_mode: type(
                  "'manual' | 'magnetic_stripe_no_cvv' | 'optical_code' | 'integrated_circuit_card' | 'contactless' | 'credential_on_file' | 'magnetic_stripe' | 'contactless_magnetic_stripe' | 'integrated_circuit_card_no_cvv' | null",
                ).describe(
                  "The method used to enter the cardholder's primary account number and card expiration date",
                ),
              }).describe('Fields specific to the `visa` network'),
            }).describe('Fields specific to the `network`'),
            real_time_decision_id: type('string | null').describe(
              'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_authorization`.',
          ),
        card_route_authorization: type(
          type({
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            merchant_acceptor_id: type('string').describe(''),
            merchant_category_code: type('string').describe(''),
            merchant_city: type('string | null').describe(''),
            merchant_country: type('string').describe(''),
            merchant_descriptor: type('string').describe(''),
            merchant_state: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Deprecated Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_route_authorization`.',
          ),
        category: type(
          "'account_transfer_instruction' | 'ach_transfer_instruction' | 'card_authorization' | 'check_deposit_instruction' | 'check_transfer_instruction' | 'inbound_funds_hold' | 'card_route_authorization' | 'real_time_payments_transfer_instruction' | 'wire_drawdown_payment_instruction' | 'wire_transfer_instruction' | 'other'",
        ).describe(
          'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        ),
        check_deposit_instruction: type(
          type({
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            back_image_file_id: type('string | null').describe(
              'The identifier of the File containing the image of the back of the check that was deposited.',
            ),
            check_deposit_id: type('string | null').describe(
              'The identifier of the Check Deposit.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            front_image_file_id: type('string').describe(
              'The identifier of the File containing the image of the front of the check that was deposited.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Deposit Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_instruction`.',
          ),
        check_transfer_instruction: type(
          type({
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
            ),
            transfer_id: type('string').describe(
              'The identifier of the Check Transfer that led to this Pending Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
          ),
        inbound_funds_hold: type(
          type({
            amount: type('number.integer').describe(
              "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
            ),
            automatically_releases_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
            ),
            held_transaction_id: type('string | null').describe(
              'The ID of the Transaction for which funds were held.',
            ),
            released_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the hold was released (if it has been released).'),
            status: type("'held' | 'complete'").describe('The status of the hold.'),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Funds Hold object. This field will be present in the JSON response if and only if `category` is equal to `inbound_funds_hold`.',
          ),
        wire_drawdown_payment_instruction: type(
          type({
            account_number: type('string').describe(''),
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            message_to_recipient: type('string').describe(''),
            routing_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Wire Drawdown Payment Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_instruction`.',
          ),
        wire_transfer_instruction: type(
          type({
            account_number: type('string').describe(''),
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            message_to_recipient: type('string').describe(''),
            routing_number: type('string').describe(''),
            transfer_id: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Wire Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_instruction`.',
          ),
      }).describe(
        "This is an object giving more details on the network-level event that caused the Pending Transaction. For example, for a card transaction this lists the merchant's industry and location.",
      ),
      status: type("'pending' | 'complete'").describe(
        'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
      ),
      type: type("'pending_transaction'").describe(
        "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
      ),
    }),
  )
    .or('null')
    .describe(
      "If the authorization attempt succeeds, this will contain the resulting Pending Transaction object. The Pending Transaction's `source` will be of `category: card_authorization`.",
    ),
  type: type("'inbound_card_authorization_simulation_result'").describe(
    "A constant representing the object's type. For this resource it will always be `inbound_card_authorization_simulation_result`.",
  ),
}).describe('The results of a Card Authorization simulation.')

export type InboundCardAuthorizationSimulationResult =
  typeof InboundCardAuthorizationSimulationResultSchema.infer

export const InboundDigitalWalletTokenRequestSimulationResultSchema = type({
  decline_reason: type(
    "'card_not_active' | 'no_verification_method' | 'webhook_timed_out' | 'webhook_declined' | null",
  ).describe(
    'If the simulated tokenization attempt was declined, this field contains details as to why.',
  ),
  digital_wallet_token_id: type('string | null').describe(
    'If the simulated tokenization attempt was accepted, this field contains the id of the Digital Wallet Token that was created.',
  ),
  type: type("'inbound_digital_wallet_token_request_simulation_result'").describe(
    "A constant representing the object's type. For this resource it will always be `inbound_digital_wallet_token_request_simulation_result`.",
  ),
}).describe('The results of a Digital Wallet Token simulation.')

export type InboundDigitalWalletTokenRequestSimulationResult =
  typeof InboundDigitalWalletTokenRequestSimulationResultSchema.infer

export const InboundRealTimePaymentsTransferSimulationResultSchema = type({
  declined_transaction: type(
    type({
      account_id: type('string').describe(
        'The identifier for the Account the Declined Transaction belongs to.',
      ),
      amount: type('number.integer').describe(
        'The Declined Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      ),
      currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Declined Transaction's currency. This will match the currency on the Declined Transcation's Account.",
      ),
      description: type('string').describe('This is the description the vendor provides.'),
      id: type('string').describe('The Declined Transaction identifier.'),
      route_id: type('string | null').describe(
        'The identifier for the route this Declined Transaction came through. Routes are things like cards and ACH details.',
      ),
      route_type: type('string | null').describe(
        'The type of the route this Declined Transaction came through.',
      ),
      source: type({
        ach_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            originator_company_descriptive_date: type('string | null').describe(''),
            originator_company_discretionary_data: type('string | null').describe(''),
            originator_company_id: type('string').describe(''),
            originator_company_name: type('string').describe(''),
            reason: type(
              "'ach_route_canceled' | 'ach_route_disabled' | 'breaches_limit' | 'credit_entry_refused_by_receiver' | 'duplicate_return' | 'entity_not_active' | 'transaction_not_allowed' | 'group_locked' | 'insufficient_funds' | 'no_ach_route' | 'originator_request'",
            ).describe('Why the ACH transfer was declined.'),
            receiver_id_number: type('string | null').describe(''),
            receiver_name: type('string | null').describe(''),
            trace_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `ach_decline`.',
          ),
        card_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            ),
            digital_wallet_token_id: type('string | null').describe(
              'If the authorization was attempted using a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
            ),
            merchant_acceptor_id: type('string').describe(
              'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
            ),
            merchant_category_code: type('string | null').describe(
              'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
            ),
            merchant_city: type('string | null').describe('The city the merchant resides in.'),
            merchant_country: type('string | null').describe(
              'The country the merchant resides in.',
            ),
            merchant_descriptor: type('string').describe(
              'The merchant descriptor of the merchant the card is transacting with.',
            ),
            merchant_state: type('string | null').describe('The state the merchant resides in.'),
            network: type("'visa'").describe(
              'The payment network used to process this card authorization',
            ),
            network_details: type({
              visa: type({
                electronic_commerce_indicator: type(
                  "'mail_phone_order' | 'recurring' | 'installment' | 'unknown_mail_phone_order' | 'secure_electronic_commerce' | 'non_authenticated_security_transaction_at_3ds_capable_merchant' | 'non_authenticated_security_transaction' | 'non_secure_transaction' | null",
                ).describe(
                  "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
                ),
                point_of_service_entry_mode: type(
                  "'manual' | 'magnetic_stripe_no_cvv' | 'optical_code' | 'integrated_circuit_card' | 'contactless' | 'credential_on_file' | 'magnetic_stripe' | 'contactless_magnetic_stripe' | 'integrated_circuit_card_no_cvv' | null",
                ).describe(
                  "The method used to enter the cardholder's primary account number and card expiration date",
                ),
              }).describe('Fields specific to the `visa` network'),
            }).describe('Fields specific to the `network`'),
            real_time_decision_id: type('string | null').describe(
              'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
            ),
            reason: type(
              "'card_not_active' | 'entity_not_active' | 'group_locked' | 'insufficient_funds' | 'cvv2_mismatch' | 'transaction_not_allowed' | 'breaches_limit' | 'webhook_declined' | 'webhook_timed_out' | 'declined_by_stand_in_processing'",
            ).describe('Why the transaction was declined.'),
          }),
        )
          .or('null')
          .describe(
            'A Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_decline`.',
          ),
        card_route_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            ),
            merchant_acceptor_id: type('string').describe(''),
            merchant_category_code: type('string | null').describe(''),
            merchant_city: type('string | null').describe(''),
            merchant_country: type('string').describe(''),
            merchant_descriptor: type('string').describe(''),
            merchant_state: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Deprecated Card Decline object. This field will be present in the JSON response if and only if `category` is equal to `card_route_decline`.',
          ),
        category: type(
          "'ach_decline' | 'card_decline' | 'check_decline' | 'inbound_real_time_payments_transfer_decline' | 'international_ach_decline' | 'card_route_decline' | 'other'",
        ).describe(
          'The type of decline that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        ),
        check_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            auxiliary_on_us: type('string | null').describe(''),
            reason: type(
              "'ach_route_canceled' | 'ach_route_disabled' | 'breaches_limit' | 'entity_not_active' | 'group_locked' | 'insufficient_funds' | 'unable_to_locate_account' | 'unable_to_process' | 'refer_to_image' | 'stop_payment_requested' | 'returned'",
            ).describe('Why the check was declined.'),
          }),
        )
          .or('null')
          .describe(
            'A Check Decline object. This field will be present in the JSON response if and only if `category` is equal to `check_decline`.',
          ),
        inbound_real_time_payments_transfer_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            creditor_name: type('string').describe(
              'The name the sender of the transfer specified as the recipient of the transfer.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the declined transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
            ),
            debtor_account_number: type('string').describe(
              'The account number of the account that sent the transfer.',
            ),
            debtor_name: type('string').describe(
              'The name provided by the sender of the transfer.',
            ),
            debtor_routing_number: type('string').describe(
              'The routing number of the account that sent the transfer.',
            ),
            reason: type(
              "'account_number_canceled' | 'account_number_disabled' | 'group_locked' | 'entity_not_active' | 'real_time_payments_not_enabled'",
            ).describe('Why the transfer was declined.'),
            remittance_information: type('string | null').describe(
              'Additional information included with the transfer.',
            ),
            transaction_identification: type('string').describe(
              'The Real Time Payments network identification of the declined transfer.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Real Time Payments Transfer Decline object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_decline`.',
          ),
        international_ach_decline: type(
          type({
            amount: type('number.integer').describe(
              'The declined amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            destination_country_code: type('string').describe(''),
            destination_currency_code: type('string').describe(''),
            foreign_exchange_indicator: type('string').describe(''),
            foreign_exchange_reference: type('string | null').describe(''),
            foreign_exchange_reference_indicator: type('string').describe(''),
            foreign_payment_amount: type('number.integer').describe(''),
            foreign_trace_number: type('string | null').describe(''),
            international_transaction_type_code: type('string').describe(''),
            originating_currency_code: type('string').describe(''),
            originating_depository_financial_institution_branch_country:
              type('string').describe(''),
            originating_depository_financial_institution_id: type('string').describe(''),
            originating_depository_financial_institution_id_qualifier: type('string').describe(''),
            originating_depository_financial_institution_name: type('string').describe(''),
            originator_city: type('string').describe(''),
            originator_company_entry_description: type('string').describe(''),
            originator_country: type('string').describe(''),
            originator_identification: type('string').describe(''),
            originator_name: type('string').describe(''),
            originator_postal_code: type('string | null').describe(''),
            originator_state_or_province: type('string | null').describe(''),
            originator_street_address: type('string').describe(''),
            payment_related_information: type('string | null').describe(''),
            payment_related_information2: type('string | null').describe(''),
            receiver_city: type('string').describe(''),
            receiver_country: type('string').describe(''),
            receiver_identification_number: type('string | null').describe(''),
            receiver_postal_code: type('string | null').describe(''),
            receiver_state_or_province: type('string | null').describe(''),
            receiver_street_address: type('string').describe(''),
            receiving_company_or_individual_name: type('string').describe(''),
            receiving_depository_financial_institution_country: type('string').describe(''),
            receiving_depository_financial_institution_id: type('string').describe(''),
            receiving_depository_financial_institution_id_qualifier: type('string').describe(''),
            receiving_depository_financial_institution_name: type('string').describe(''),
            trace_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A International ACH Decline object. This field will be present in the JSON response if and only if `category` is equal to `international_ach_decline`.',
          ),
      }).describe(
        "This is an object giving more details on the network-level event that caused the Declined Transaction. For example, for a card transaction this lists the merchant's industry and location. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.",
      ),
      type: type("'declined_transaction'").describe(
        "A constant representing the object's type. For this resource it will always be `declined_transaction`.",
      ),
    }),
  )
    .or('null')
    .describe(
      "If the Real Time Payments Transfer attempt fails, this will contain the resulting [Declined Transaction](#declined-transactions) object. The Declined Transaction's `source` will be of `category: inbound_real_time_payments_transfer_decline`.",
    ),
  transaction: type(
    type({
      account_id: type('string').describe(
        'The identifier for the Account the Transaction belongs to.',
      ),
      amount: type('number.integer').describe(
        'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
      ),
      currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
        "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
      ),
      description: type('string').describe(
        'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
      ),
      id: type('string').describe('The Transaction identifier.'),
      route_id: type('string | null').describe(
        'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
      ),
      route_type: type('string | null').describe(
        'The type of the route this Transaction came through.',
      ),
      source: type({
        account_transfer_intention: type(
          type({
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
            ),
            description: type('string').describe('The description you chose to give the transfer.'),
            destination_account_id: type('string').describe(
              'The identifier of the Account to where the Account Transfer was sent.',
            ),
            source_account_id: type('string').describe(
              'The identifier of the Account from where the Account Transfer was sent.',
            ),
            transfer_id: type('string').describe(
              'The identifier of the Account Transfer that led to this Pending Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
          ),
        ach_check_conversion: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            file_id: type('string').describe(
              'The identifier of the File containing an image of the returned check.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
          ),
        ach_check_conversion_return: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            return_reason_code: type('string').describe('Why the transfer was returned.'),
          }),
        )
          .or('null')
          .describe(
            'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
          ),
        ach_transfer_intention: type(
          type({
            account_number: type('string').describe(''),
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            routing_number: type('string').describe(''),
            statement_descriptor: type('string').describe(''),
            transfer_id: type('string').describe(
              'The identifier of the ACH Transfer that led to this Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
          ),
        ach_transfer_rejection: type(
          type({
            transfer_id: type('string').describe(
              'The identifier of the ACH Transfer that led to this Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
          ),
        ach_transfer_return: type(
          type({
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
            ),
            return_reason_code: type
              .enumerated(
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
              )
              .describe('Why the ACH Transfer was returned.'),
            transaction_id: type('string').describe(
              'The identifier of the Tranasaction associated with this return.',
            ),
            transfer_id: type('string').describe(
              'The identifier of the ACH Transfer associated with this return.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
          ),
        card_dispute_acceptance: type(
          type({
            accepted_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
            ),
            card_dispute_id: type('string').describe(
              'The identifier of the Card Dispute that was accepted.',
            ),
            transaction_id: type('string | null').describe(
              'The identifier of the Transaction that was created to return the disputed funds to your account.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
          ),
        card_refund: type(
          type({
            amount: type('number.integer').describe(
              "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            card_settlement_transaction_id: type('string | null').describe(
              'The identifier for the Transaction this refunds, if any.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            type: type("'card_refund'").describe(
              "A constant representing the object's type. For this resource it will always be `card_refund`.",
            ),
          }),
        )
          .or('null')
          .describe(
            'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
          ),
        card_route_refund: type(
          type({
            amount: type('number.integer').describe(
              'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
            ),
            merchant_acceptor_id: type('string').describe(''),
            merchant_category_code: type('string | null').describe(''),
            merchant_city: type('string | null').describe(''),
            merchant_country: type('string').describe(''),
            merchant_descriptor: type('string').describe(''),
            merchant_state: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
          ),
        card_route_settlement: type(
          type({
            amount: type('number.integer').describe(
              'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
            ),
            merchant_acceptor_id: type('string').describe(''),
            merchant_category_code: type('string | null').describe(''),
            merchant_city: type('string | null').describe(''),
            merchant_country: type('string | null').describe(''),
            merchant_descriptor: type('string').describe(''),
            merchant_state: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
          ),
        card_settlement: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
            ),
            merchant_category_code: type('string').describe(''),
            merchant_city: type('string | null').describe(''),
            merchant_country: type('string').describe(''),
            merchant_name: type('string | null').describe(''),
            merchant_state: type('string | null').describe(''),
            pending_transaction_id: type('string | null').describe(
              'The identifier of the Pending Transaction associated with this Transaction.',
            ),
            presentment_amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's presentment currency.",
            ),
            presentment_currency: type('string').describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
            ),
            type: type("'card_settlement'").describe(
              "A constant representing the object's type. For this resource it will always be `card_settlement`.",
            ),
          }),
        )
          .or('null')
          .describe(
            'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
          ),
        category: type
          .enumerated(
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
          )
          .describe(
            'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
          ),
        check_deposit_acceptance: type(
          type({
            account_number: type('string').describe('The account number printed on the check.'),
            amount: type('number.integer').describe(
              "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            auxiliary_on_us: type('string | null').describe(
              'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
            ),
            check_deposit_id: type('string').describe(
              'The ID of the Check Deposit that was accepted.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            routing_number: type('string').describe('The routing number printed on the check.'),
            serial_number: type('string | null').describe(
              'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
          ),
        check_deposit_return: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            check_deposit_id: type('string').describe(
              'The identifier of the Check Deposit that was returned.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            return_reason: type(
              "'ach_conversion_not_supported' | 'closed_account' | 'duplicate_submission' | 'insufficient_funds' | 'no_account' | 'not_authorized' | 'stale_dated' | 'stop_payment' | 'unknown_reason' | 'unmatched_details' | 'unreadable_image'",
            ).describe(''),
            returned_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
            ),
            transaction_id: type('string').describe(
              'The identifier of the transaction that reversed the original check deposit transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
          ),
        check_transfer_intention: type(
          type({
            address_city: type('string').describe("The city of the check's destination."),
            address_line1: type('string').describe(
              "The street address of the check's destination.",
            ),
            address_line2: type('string | null').describe(
              "The second line of the address of the check's destination.",
            ),
            address_state: type('string').describe("The state of the check's destination."),
            address_zip: type('string').describe("The postal code of the check's destination."),
            amount: type('number.integer').describe('The transfer amount in USD cents.'),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
            ),
            recipient_name: type('string').describe('The name that will be printed on the check.'),
            transfer_id: type('string').describe(
              'The identifier of the Check Transfer with which this is associated.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
          ),
        check_transfer_rejection: type(
          type({
            transfer_id: type('string').describe(
              'The identifier of the Check Transfer that led to this Transaction.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
          ),
        check_transfer_return: type(
          type({
            file_id: type('string | null').describe(
              'If available, a document with additional information about the return.',
            ),
            transfer_id: type('string').describe('The identifier of the returned Check Transfer.'),
          }),
        )
          .or('null')
          .describe(
            'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
          ),
        check_transfer_stop_payment_request: type(
          type({
            requested_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time the stop-payment was requested.'),
            transaction_id: type('string').describe(
              'The transaction ID of the corresponding credit transaction.',
            ),
            transfer_id: type('string').describe('The ID of the check transfer that was stopped.'),
            type: type("'check_transfer_stop_payment_request'").describe(
              "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
            ),
          }),
        )
          .or('null')
          .describe(
            'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
          ),
        dispute_resolution: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
            disputed_transaction_id: type('string').describe(
              'The identifier of the Transaction that was disputed.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
          ),
        empyreal_cash_deposit: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            bag_id: type('string').describe(''),
            deposit_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
          ),
        inbound_ach_transfer: type(
          type({
            amount: type('number.integer').describe(
              'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            originator_company_descriptive_date: type('string | null').describe(''),
            originator_company_discretionary_data: type('string | null').describe(''),
            originator_company_entry_description: type('string').describe(''),
            originator_company_id: type('string').describe(''),
            originator_company_name: type('string').describe(''),
            receiver_id_number: type('string | null').describe(''),
            receiver_name: type('string | null').describe(''),
            trace_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
          ),
        inbound_check: type(
          type({
            amount: type('number.integer').describe(
              'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            check_front_image_file_id: type('string | null').describe(''),
            check_number: type('string | null').describe(''),
            check_rear_image_file_id: type('string | null').describe(''),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
          ),
        inbound_international_ach_transfer: type(
          type({
            amount: type('number.integer').describe(
              'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
            ),
            destination_country_code: type('string').describe(''),
            destination_currency_code: type('string').describe(''),
            foreign_exchange_indicator: type('string').describe(''),
            foreign_exchange_reference: type('string | null').describe(''),
            foreign_exchange_reference_indicator: type('string').describe(''),
            foreign_payment_amount: type('number.integer').describe(''),
            foreign_trace_number: type('string | null').describe(''),
            international_transaction_type_code: type('string').describe(''),
            originating_currency_code: type('string').describe(''),
            originating_depository_financial_institution_branch_country:
              type('string').describe(''),
            originating_depository_financial_institution_id: type('string').describe(''),
            originating_depository_financial_institution_id_qualifier: type('string').describe(''),
            originating_depository_financial_institution_name: type('string').describe(''),
            originator_city: type('string').describe(''),
            originator_company_entry_description: type('string').describe(''),
            originator_country: type('string').describe(''),
            originator_identification: type('string').describe(''),
            originator_name: type('string').describe(''),
            originator_postal_code: type('string | null').describe(''),
            originator_state_or_province: type('string | null').describe(''),
            originator_street_address: type('string').describe(''),
            payment_related_information: type('string | null').describe(''),
            payment_related_information2: type('string | null').describe(''),
            receiver_city: type('string').describe(''),
            receiver_country: type('string').describe(''),
            receiver_identification_number: type('string | null').describe(''),
            receiver_postal_code: type('string | null').describe(''),
            receiver_state_or_province: type('string | null').describe(''),
            receiver_street_address: type('string').describe(''),
            receiving_company_or_individual_name: type('string').describe(''),
            receiving_depository_financial_institution_country: type('string').describe(''),
            receiving_depository_financial_institution_id: type('string').describe(''),
            receiving_depository_financial_institution_id_qualifier: type('string').describe(''),
            receiving_depository_financial_institution_name: type('string').describe(''),
            trace_number: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
          ),
        inbound_real_time_payments_transfer_confirmation: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
            ),
            creditor_name: type('string').describe(
              'The name the sender of the transfer specified as the recipient of the transfer.',
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
            ),
            debtor_account_number: type('string').describe(
              'The account number of the account that sent the transfer.',
            ),
            debtor_name: type('string').describe(
              'The name provided by the sender of the transfer.',
            ),
            debtor_routing_number: type('string').describe(
              'The routing number of the account that sent the transfer.',
            ),
            remittance_information: type('string | null').describe(
              'Additional information included with the transfer.',
            ),
            transaction_identification: type('string').describe(
              'The Real Time Payments network identification of the transfer',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
          ),
        inbound_wire_drawdown_payment: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            beneficiary_address_line1: type('string | null').describe(''),
            beneficiary_address_line2: type('string | null').describe(''),
            beneficiary_address_line3: type('string | null').describe(''),
            beneficiary_name: type('string | null').describe(''),
            beneficiary_reference: type('string | null').describe(''),
            description: type('string').describe(''),
            input_message_accountability_data: type('string | null').describe(''),
            originator_address_line1: type('string | null').describe(''),
            originator_address_line2: type('string | null').describe(''),
            originator_address_line3: type('string | null').describe(''),
            originator_name: type('string | null').describe(''),
            originator_to_beneficiary_information: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
          ),
        inbound_wire_drawdown_payment_reversal: type(
          type({
            amount: type('number.integer').describe('The amount that was reversed.'),
            description: type('string').describe(
              'The description on the reversal message from Fedwire.',
            ),
            input_cycle_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The Fedwire cycle date for the wire reversal.'),
            input_message_accountability_data: type('string').describe(
              'The Fedwire transaction identifier.',
            ),
            input_sequence_number: type('string').describe('The Fedwire sequence number.'),
            input_source: type('string').describe('The Fedwire input source identifier.'),
            previous_message_input_cycle_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The Fedwire cycle date for the wire transfer that was reversed.'),
            previous_message_input_message_accountability_data: type('string').describe(
              'The Fedwire transaction identifier for the wire transfer that was reversed.',
            ),
            previous_message_input_sequence_number: type('string').describe(
              'The Fedwire sequence number for the wire transfer that was reversed.',
            ),
            previous_message_input_source: type('string').describe(
              'The Fedwire input source identifier for the wire transfer that was reversed.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
          ),
        inbound_wire_reversal: type(
          type({
            amount: type('number.integer').describe('The amount that was reversed.'),
            description: type('string').describe(
              'The description on the reversal message from Fedwire.',
            ),
            financial_institution_to_financial_institution_information: type(
              'string | null',
            ).describe(
              'Additional financial institution information included in the wire reversal.',
            ),
            input_cycle_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The Fedwire cycle date for the wire reversal.'),
            input_message_accountability_data: type('string').describe(
              'The Fedwire transaction identifier.',
            ),
            input_sequence_number: type('string').describe('The Fedwire sequence number.'),
            input_source: type('string').describe('The Fedwire input source identifier.'),
            previous_message_input_cycle_date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The Fedwire cycle date for the wire transfer that was reversed.'),
            previous_message_input_message_accountability_data: type('string').describe(
              'The Fedwire transaction identifier for the wire transfer that was reversed.',
            ),
            previous_message_input_sequence_number: type('string').describe(
              'The Fedwire sequence number for the wire transfer that was reversed.',
            ),
            previous_message_input_source: type('string').describe(
              'The Fedwire input source identifier for the wire transfer that was reversed.',
            ),
            receiver_financial_institution_information: type('string | null').describe(
              'Information included in the wire reversal for the receiving financial institution.',
            ),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
          ),
        inbound_wire_transfer: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            beneficiary_address_line1: type('string | null').describe(''),
            beneficiary_address_line2: type('string | null').describe(''),
            beneficiary_address_line3: type('string | null').describe(''),
            beneficiary_name: type('string | null').describe(''),
            beneficiary_reference: type('string | null').describe(''),
            description: type('string').describe(''),
            input_message_accountability_data: type('string | null').describe(''),
            originator_address_line1: type('string | null').describe(''),
            originator_address_line2: type('string | null').describe(''),
            originator_address_line3: type('string | null').describe(''),
            originator_name: type('string | null').describe(''),
            originator_to_beneficiary_information: type('string | null').describe(''),
            originator_to_beneficiary_information_line1: type('string | null').describe(''),
            originator_to_beneficiary_information_line2: type('string | null').describe(''),
            originator_to_beneficiary_information_line3: type('string | null').describe(''),
            originator_to_beneficiary_information_line4: type('string | null').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
          ),
        interest_payment: type(
          type({
            accrued_on_account_id: type('string | null').describe(
              'The account on which the interest was accrued.',
            ),
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
            ),
            period_end: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The end of the period for which this transaction paid interest.'),
            period_start: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The start of the period for which this transaction paid interest.'),
          }),
        )
          .or('null')
          .describe(
            'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
          ),
        internal_source: type(
          type({
            amount: type('number.integer').describe(
              "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
            ),
            currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
              'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
            ),
            reason: type(
              "'bank_migration' | 'cashback' | 'empyreal_adjustment' | 'error' | 'error_correction' | 'fees' | 'interest' | 'sample_funds' | 'sample_funds_return'",
            ).describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
          ),
        sample_funds: type(
          type({ originator: type('string').describe('Where the sample funds came from.') }),
        )
          .or('null')
          .describe(
            'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
          ),
        wire_drawdown_payment_intention: type(
          type({
            account_number: type('string').describe(''),
            amount: type('number.integer').describe('The transfer amount in USD cents.'),
            message_to_recipient: type('string').describe(''),
            routing_number: type('string').describe(''),
            transfer_id: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
          ),
        wire_drawdown_payment_rejection: type(type({ transfer_id: type('string').describe('') }))
          .or('null')
          .describe(
            'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
          ),
        wire_transfer_intention: type(
          type({
            account_number: type('string').describe('The destination account number.'),
            amount: type('number.integer').describe('The transfer amount in USD cents.'),
            message_to_recipient: type('string').describe(
              "The message that will show on the recipient's bank statement.",
            ),
            routing_number: type('string').describe(
              "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
            ),
            transfer_id: type('string').describe(''),
          }),
        )
          .or('null')
          .describe(
            'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
          ),
        wire_transfer_rejection: type(type({ transfer_id: type('string').describe('') }))
          .or('null')
          .describe(
            'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
          ),
      }).describe(
        'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
      ),
      type: type("'transaction'").describe(
        "A constant representing the object's type. For this resource it will always be `transaction`.",
      ),
    }),
  )
    .or('null')
    .describe(
      "If the Real Time Payments Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_real_time_payments_transfer_confirmation`.",
    ),
  type: type("'inbound_real_time_payments_transfer_simulation_result'").describe(
    "A constant representing the object's type. For this resource it will always be `inbound_real_time_payments_transfer_simulation_result`.",
  ),
}).describe('The results of an inbound Real Time Payments Transfer simulation.')

export type InboundRealTimePaymentsTransferSimulationResult =
  typeof InboundRealTimePaymentsTransferSimulationResultSchema.infer

export const InboundWireDrawdownRequestSchema = type({
  amount: type('number.integer').describe('The amount being requested in cents.'),
  beneficiary_account_number: type('string').describe(
    "The drawdown request's beneficiary's account number.",
  ),
  beneficiary_address_line1: type('string | null').describe(
    "Line 1 of the drawdown request's beneficiary's address.",
  ),
  beneficiary_address_line2: type('string | null').describe(
    "Line 2 of the drawdown request's beneficiary's address.",
  ),
  beneficiary_address_line3: type('string | null').describe(
    "Line 3 of the drawdown request's beneficiary's address.",
  ),
  beneficiary_name: type('string | null').describe("The drawdown request's beneficiary's name."),
  beneficiary_routing_number: type('string').describe(
    "The drawdown request's beneficiary's routing number.",
  ),
  currency: type('string').describe(
    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
  ),
  id: type('string').describe('The Wire drawdown request identifier.'),
  message_to_recipient: type('string | null').describe(
    "A message from the drawdown request's originator.",
  ),
  originator_account_number: type('string').describe(
    "The drawdown request's originator's account number.",
  ),
  originator_address_line1: type('string | null').describe(
    "Line 1 of the drawdown request's originator's address.",
  ),
  originator_address_line2: type('string | null').describe(
    "Line 2 of the drawdown request's originator's address.",
  ),
  originator_address_line3: type('string | null').describe(
    "Line 3 of the drawdown request's originator's address.",
  ),
  originator_name: type('string | null').describe("The drawdown request's originator's name."),
  originator_routing_number: type('string').describe(
    "The drawdown request's originator's routing number.",
  ),
  originator_to_beneficiary_information_line1: type('string | null').describe(
    'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
  ),
  originator_to_beneficiary_information_line2: type('string | null').describe(
    'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
  ),
  originator_to_beneficiary_information_line3: type('string | null').describe(
    'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
  ),
  originator_to_beneficiary_information_line4: type('string | null').describe(
    'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
  ),
  recipient_account_number_id: type('string').describe(
    'The Account Number from which the recipient of this request is being requested to send funds.',
  ),
  type: type("'inbound_wire_drawdown_request'").describe(
    "A constant representing the object's type. For this resource it will always be `inbound_wire_drawdown_request`.",
  ),
}).describe(
  'Inbound wire drawdown requests are requests from someone else to send them a wire. This feature is in beta; reach out to [support@increase.com](mailto:support@increase.com) to learn more.',
)

export type InboundWireDrawdownRequest = typeof InboundWireDrawdownRequestSchema.infer

export const InboundWireDrawdownRequestListSchema = type({
  data: type(InboundWireDrawdownRequestSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Inbound Wire Drawdown Request objects')

export type InboundWireDrawdownRequestList = typeof InboundWireDrawdownRequestListSchema.infer

export const InboundWireTransferSimulationResultSchema = type({
  transaction: type({
    account_id: type('string').describe(
      'The identifier for the Account the Transaction belongs to.',
    ),
    amount: type('number.integer').describe(
      'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
    ),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
    ),
    currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
      "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
    ),
    description: type('string').describe(
      'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
    ),
    id: type('string').describe('The Transaction identifier.'),
    route_id: type('string | null').describe(
      'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
    ),
    route_type: type('string | null').describe(
      'The type of the route this Transaction came through.',
    ),
    source: type({
      account_transfer_intention: type(
        type({
          amount: type('number.integer').describe(
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
          ),
          description: type('string').describe('The description you chose to give the transfer.'),
          destination_account_id: type('string').describe(
            'The identifier of the Account to where the Account Transfer was sent.',
          ),
          source_account_id: type('string').describe(
            'The identifier of the Account from where the Account Transfer was sent.',
          ),
          transfer_id: type('string').describe(
            'The identifier of the Account Transfer that led to this Pending Transaction.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
        ),
      ach_check_conversion: type(
        type({
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          file_id: type('string').describe(
            'The identifier of the File containing an image of the returned check.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
        ),
      ach_check_conversion_return: type(
        type({
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          return_reason_code: type('string').describe('Why the transfer was returned.'),
        }),
      )
        .or('null')
        .describe(
          'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
        ),
      ach_transfer_intention: type(
        type({
          account_number: type('string').describe(''),
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          routing_number: type('string').describe(''),
          statement_descriptor: type('string').describe(''),
          transfer_id: type('string').describe(
            'The identifier of the ACH Transfer that led to this Transaction.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
        ),
      ach_transfer_rejection: type(
        type({
          transfer_id: type('string').describe(
            'The identifier of the ACH Transfer that led to this Transaction.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
        ),
      ach_transfer_return: type(
        type({
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
          ),
          return_reason_code: type
            .enumerated(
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
            )
            .describe('Why the ACH Transfer was returned.'),
          transaction_id: type('string').describe(
            'The identifier of the Tranasaction associated with this return.',
          ),
          transfer_id: type('string').describe(
            'The identifier of the ACH Transfer associated with this return.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
        ),
      card_dispute_acceptance: type(
        type({
          accepted_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
          ),
          card_dispute_id: type('string').describe(
            'The identifier of the Card Dispute that was accepted.',
          ),
          transaction_id: type('string | null').describe(
            'The identifier of the Transaction that was created to return the disputed funds to your account.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
        ),
      card_refund: type(
        type({
          amount: type('number.integer').describe(
            "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          card_settlement_transaction_id: type('string | null').describe(
            'The identifier for the Transaction this refunds, if any.',
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          ),
          type: type("'card_refund'").describe(
            "A constant representing the object's type. For this resource it will always be `card_refund`.",
          ),
        }),
      )
        .or('null')
        .describe(
          'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
        ),
      card_route_refund: type(
        type({
          amount: type('number.integer').describe(
            'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
          ),
          merchant_acceptor_id: type('string').describe(''),
          merchant_category_code: type('string | null').describe(''),
          merchant_city: type('string | null').describe(''),
          merchant_country: type('string').describe(''),
          merchant_descriptor: type('string').describe(''),
          merchant_state: type('string | null').describe(''),
        }),
      )
        .or('null')
        .describe(
          'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
        ),
      card_route_settlement: type(
        type({
          amount: type('number.integer').describe(
            'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
          ),
          merchant_acceptor_id: type('string').describe(''),
          merchant_category_code: type('string | null').describe(''),
          merchant_city: type('string | null').describe(''),
          merchant_country: type('string | null').describe(''),
          merchant_descriptor: type('string').describe(''),
          merchant_state: type('string | null').describe(''),
        }),
      )
        .or('null')
        .describe(
          'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
        ),
      card_settlement: type(
        type({
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
          ),
          merchant_category_code: type('string').describe(''),
          merchant_city: type('string | null').describe(''),
          merchant_country: type('string').describe(''),
          merchant_name: type('string | null').describe(''),
          merchant_state: type('string | null').describe(''),
          pending_transaction_id: type('string | null').describe(
            'The identifier of the Pending Transaction associated with this Transaction.',
          ),
          presentment_amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's presentment currency.",
          ),
          presentment_currency: type('string').describe(
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
          ),
          type: type("'card_settlement'").describe(
            "A constant representing the object's type. For this resource it will always be `card_settlement`.",
          ),
        }),
      )
        .or('null')
        .describe(
          'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
        ),
      category: type
        .enumerated(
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
        )
        .describe(
          'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
        ),
      check_deposit_acceptance: type(
        type({
          account_number: type('string').describe('The account number printed on the check.'),
          amount: type('number.integer').describe(
            "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          auxiliary_on_us: type('string | null').describe(
            'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
          ),
          check_deposit_id: type('string').describe(
            'The ID of the Check Deposit that was accepted.',
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          ),
          routing_number: type('string').describe('The routing number printed on the check.'),
          serial_number: type('string | null').describe(
            'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
        ),
      check_deposit_return: type(
        type({
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          check_deposit_id: type('string').describe(
            'The identifier of the Check Deposit that was returned.',
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          ),
          return_reason: type(
            "'ach_conversion_not_supported' | 'closed_account' | 'duplicate_submission' | 'insufficient_funds' | 'no_account' | 'not_authorized' | 'stale_dated' | 'stop_payment' | 'unknown_reason' | 'unmatched_details' | 'unreadable_image'",
          ).describe(''),
          returned_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
          ),
          transaction_id: type('string').describe(
            'The identifier of the transaction that reversed the original check deposit transaction.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
        ),
      check_transfer_intention: type(
        type({
          address_city: type('string').describe("The city of the check's destination."),
          address_line1: type('string').describe("The street address of the check's destination."),
          address_line2: type('string | null').describe(
            "The second line of the address of the check's destination.",
          ),
          address_state: type('string').describe("The state of the check's destination."),
          address_zip: type('string').describe("The postal code of the check's destination."),
          amount: type('number.integer').describe('The transfer amount in USD cents.'),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
          ),
          recipient_name: type('string').describe('The name that will be printed on the check.'),
          transfer_id: type('string').describe(
            'The identifier of the Check Transfer with which this is associated.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
        ),
      check_transfer_rejection: type(
        type({
          transfer_id: type('string').describe(
            'The identifier of the Check Transfer that led to this Transaction.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
        ),
      check_transfer_return: type(
        type({
          file_id: type('string | null').describe(
            'If available, a document with additional information about the return.',
          ),
          transfer_id: type('string').describe('The identifier of the returned Check Transfer.'),
        }),
      )
        .or('null')
        .describe(
          'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
        ),
      check_transfer_stop_payment_request: type(
        type({
          requested_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time the stop-payment was requested.'),
          transaction_id: type('string').describe(
            'The transaction ID of the corresponding credit transaction.',
          ),
          transfer_id: type('string').describe('The ID of the check transfer that was stopped.'),
          type: type("'check_transfer_stop_payment_request'").describe(
            "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
          ),
        }),
      )
        .or('null')
        .describe(
          'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
        ),
      dispute_resolution: type(
        type({
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          ),
          disputed_transaction_id: type('string').describe(
            'The identifier of the Transaction that was disputed.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
        ),
      empyreal_cash_deposit: type(
        type({
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          bag_id: type('string').describe(''),
          deposit_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(''),
        }),
      )
        .or('null')
        .describe(
          'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
        ),
      inbound_ach_transfer: type(
        type({
          amount: type('number.integer').describe(
            'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
          ),
          originator_company_descriptive_date: type('string | null').describe(''),
          originator_company_discretionary_data: type('string | null').describe(''),
          originator_company_entry_description: type('string').describe(''),
          originator_company_id: type('string').describe(''),
          originator_company_name: type('string').describe(''),
          receiver_id_number: type('string | null').describe(''),
          receiver_name: type('string | null').describe(''),
          trace_number: type('string').describe(''),
        }),
      )
        .or('null')
        .describe(
          'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
        ),
      inbound_check: type(
        type({
          amount: type('number.integer').describe(
            'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
          ),
          check_front_image_file_id: type('string | null').describe(''),
          check_number: type('string | null').describe(''),
          check_rear_image_file_id: type('string | null').describe(''),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
          ),
        }),
      )
        .or('null')
        .describe(
          'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
        ),
      inbound_international_ach_transfer: type(
        type({
          amount: type('number.integer').describe(
            'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
          ),
          destination_country_code: type('string').describe(''),
          destination_currency_code: type('string').describe(''),
          foreign_exchange_indicator: type('string').describe(''),
          foreign_exchange_reference: type('string | null').describe(''),
          foreign_exchange_reference_indicator: type('string').describe(''),
          foreign_payment_amount: type('number.integer').describe(''),
          foreign_trace_number: type('string | null').describe(''),
          international_transaction_type_code: type('string').describe(''),
          originating_currency_code: type('string').describe(''),
          originating_depository_financial_institution_branch_country: type('string').describe(''),
          originating_depository_financial_institution_id: type('string').describe(''),
          originating_depository_financial_institution_id_qualifier: type('string').describe(''),
          originating_depository_financial_institution_name: type('string').describe(''),
          originator_city: type('string').describe(''),
          originator_company_entry_description: type('string').describe(''),
          originator_country: type('string').describe(''),
          originator_identification: type('string').describe(''),
          originator_name: type('string').describe(''),
          originator_postal_code: type('string | null').describe(''),
          originator_state_or_province: type('string | null').describe(''),
          originator_street_address: type('string').describe(''),
          payment_related_information: type('string | null').describe(''),
          payment_related_information2: type('string | null').describe(''),
          receiver_city: type('string').describe(''),
          receiver_country: type('string').describe(''),
          receiver_identification_number: type('string | null').describe(''),
          receiver_postal_code: type('string | null').describe(''),
          receiver_state_or_province: type('string | null').describe(''),
          receiver_street_address: type('string').describe(''),
          receiving_company_or_individual_name: type('string').describe(''),
          receiving_depository_financial_institution_country: type('string').describe(''),
          receiving_depository_financial_institution_id: type('string').describe(''),
          receiving_depository_financial_institution_id_qualifier: type('string').describe(''),
          receiving_depository_financial_institution_name: type('string').describe(''),
          trace_number: type('string').describe(''),
        }),
      )
        .or('null')
        .describe(
          'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
        ),
      inbound_real_time_payments_transfer_confirmation: type(
        type({
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
          ),
          creditor_name: type('string').describe(
            'The name the sender of the transfer specified as the recipient of the transfer.',
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
          ),
          debtor_account_number: type('string').describe(
            'The account number of the account that sent the transfer.',
          ),
          debtor_name: type('string').describe('The name provided by the sender of the transfer.'),
          debtor_routing_number: type('string').describe(
            'The routing number of the account that sent the transfer.',
          ),
          remittance_information: type('string | null').describe(
            'Additional information included with the transfer.',
          ),
          transaction_identification: type('string').describe(
            'The Real Time Payments network identification of the transfer',
          ),
        }),
      )
        .or('null')
        .describe(
          'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
        ),
      inbound_wire_drawdown_payment: type(
        type({
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          beneficiary_address_line1: type('string | null').describe(''),
          beneficiary_address_line2: type('string | null').describe(''),
          beneficiary_address_line3: type('string | null').describe(''),
          beneficiary_name: type('string | null').describe(''),
          beneficiary_reference: type('string | null').describe(''),
          description: type('string').describe(''),
          input_message_accountability_data: type('string | null').describe(''),
          originator_address_line1: type('string | null').describe(''),
          originator_address_line2: type('string | null').describe(''),
          originator_address_line3: type('string | null').describe(''),
          originator_name: type('string | null').describe(''),
          originator_to_beneficiary_information: type('string | null').describe(''),
        }),
      )
        .or('null')
        .describe(
          'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
        ),
      inbound_wire_drawdown_payment_reversal: type(
        type({
          amount: type('number.integer').describe('The amount that was reversed.'),
          description: type('string').describe(
            'The description on the reversal message from Fedwire.',
          ),
          input_cycle_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The Fedwire cycle date for the wire reversal.'),
          input_message_accountability_data: type('string').describe(
            'The Fedwire transaction identifier.',
          ),
          input_sequence_number: type('string').describe('The Fedwire sequence number.'),
          input_source: type('string').describe('The Fedwire input source identifier.'),
          previous_message_input_cycle_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The Fedwire cycle date for the wire transfer that was reversed.'),
          previous_message_input_message_accountability_data: type('string').describe(
            'The Fedwire transaction identifier for the wire transfer that was reversed.',
          ),
          previous_message_input_sequence_number: type('string').describe(
            'The Fedwire sequence number for the wire transfer that was reversed.',
          ),
          previous_message_input_source: type('string').describe(
            'The Fedwire input source identifier for the wire transfer that was reversed.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
        ),
      inbound_wire_reversal: type(
        type({
          amount: type('number.integer').describe('The amount that was reversed.'),
          description: type('string').describe(
            'The description on the reversal message from Fedwire.',
          ),
          financial_institution_to_financial_institution_information: type(
            'string | null',
          ).describe('Additional financial institution information included in the wire reversal.'),
          input_cycle_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The Fedwire cycle date for the wire reversal.'),
          input_message_accountability_data: type('string').describe(
            'The Fedwire transaction identifier.',
          ),
          input_sequence_number: type('string').describe('The Fedwire sequence number.'),
          input_source: type('string').describe('The Fedwire input source identifier.'),
          previous_message_input_cycle_date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The Fedwire cycle date for the wire transfer that was reversed.'),
          previous_message_input_message_accountability_data: type('string').describe(
            'The Fedwire transaction identifier for the wire transfer that was reversed.',
          ),
          previous_message_input_sequence_number: type('string').describe(
            'The Fedwire sequence number for the wire transfer that was reversed.',
          ),
          previous_message_input_source: type('string').describe(
            'The Fedwire input source identifier for the wire transfer that was reversed.',
          ),
          receiver_financial_institution_information: type('string | null').describe(
            'Information included in the wire reversal for the receiving financial institution.',
          ),
        }),
      )
        .or('null')
        .describe(
          'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
        ),
      inbound_wire_transfer: type(
        type({
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          beneficiary_address_line1: type('string | null').describe(''),
          beneficiary_address_line2: type('string | null').describe(''),
          beneficiary_address_line3: type('string | null').describe(''),
          beneficiary_name: type('string | null').describe(''),
          beneficiary_reference: type('string | null').describe(''),
          description: type('string').describe(''),
          input_message_accountability_data: type('string | null').describe(''),
          originator_address_line1: type('string | null').describe(''),
          originator_address_line2: type('string | null').describe(''),
          originator_address_line3: type('string | null').describe(''),
          originator_name: type('string | null').describe(''),
          originator_to_beneficiary_information: type('string | null').describe(''),
          originator_to_beneficiary_information_line1: type('string | null').describe(''),
          originator_to_beneficiary_information_line2: type('string | null').describe(''),
          originator_to_beneficiary_information_line3: type('string | null').describe(''),
          originator_to_beneficiary_information_line4: type('string | null').describe(''),
        }),
      )
        .or('null')
        .describe(
          'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
        ),
      interest_payment: type(
        type({
          accrued_on_account_id: type('string | null').describe(
            'The account on which the interest was accrued.',
          ),
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
          ),
          period_end: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The end of the period for which this transaction paid interest.'),
          period_start: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The start of the period for which this transaction paid interest.'),
        }),
      )
        .or('null')
        .describe(
          'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
        ),
      internal_source: type(
        type({
          amount: type('number.integer').describe(
            "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
          ),
          currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
            'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
          ),
          reason: type(
            "'bank_migration' | 'cashback' | 'empyreal_adjustment' | 'error' | 'error_correction' | 'fees' | 'interest' | 'sample_funds' | 'sample_funds_return'",
          ).describe(''),
        }),
      )
        .or('null')
        .describe(
          'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
        ),
      sample_funds: type(
        type({ originator: type('string').describe('Where the sample funds came from.') }),
      )
        .or('null')
        .describe(
          'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
        ),
      wire_drawdown_payment_intention: type(
        type({
          account_number: type('string').describe(''),
          amount: type('number.integer').describe('The transfer amount in USD cents.'),
          message_to_recipient: type('string').describe(''),
          routing_number: type('string').describe(''),
          transfer_id: type('string').describe(''),
        }),
      )
        .or('null')
        .describe(
          'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
        ),
      wire_drawdown_payment_rejection: type(type({ transfer_id: type('string').describe('') }))
        .or('null')
        .describe(
          'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
        ),
      wire_transfer_intention: type(
        type({
          account_number: type('string').describe('The destination account number.'),
          amount: type('number.integer').describe('The transfer amount in USD cents.'),
          message_to_recipient: type('string').describe(
            "The message that will show on the recipient's bank statement.",
          ),
          routing_number: type('string').describe(
            "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
          ),
          transfer_id: type('string').describe(''),
        }),
      )
        .or('null')
        .describe(
          'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
        ),
      wire_transfer_rejection: type(type({ transfer_id: type('string').describe('') }))
        .or('null')
        .describe(
          'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
        ),
    }).describe(
      'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
    ),
    type: type("'transaction'").describe(
      "A constant representing the object's type. For this resource it will always be `transaction`.",
    ),
  }).describe(
    "If the Wire Transfer attempt succeeds, this will contain the resulting [Transaction](#transactions) object. The Transaction's `source` will be of `category: inbound_wire_transfer`.",
  ),
  type: type("'inbound_wire_transfer_simulation_result'").describe(
    "A constant representing the object's type. For this resource it will always be `inbound_wire_transfer_simulation_result`.",
  ),
}).describe('The results of an inbound Wire Transfer simulation.')

export type InboundWireTransferSimulationResult =
  typeof InboundWireTransferSimulationResultSchema.infer

export const LimitSchema = type({
  id: type('string').describe('The Limit identifier.'),
  interval: type("'transaction' | 'day' | 'week' | 'month' | 'year' | 'all_time' | null").describe(
    'The interval for the metric. This is required if `metric` is `count` or `volume`.',
  ),
  metric: type("'count' | 'volume'").describe('The metric for the Limit.'),
  model_id: type('string').describe(
    'The identifier of the Account Number, Account, or Card the Limit applies to.',
  ),
  model_type: type("'account' | 'account_number' | 'card'").describe(
    'The type of the model you wish to associate the Limit with.',
  ),
  status: type("'active' | 'inactive'").describe('The current status of the Limit.'),
  type: type("'limit'").describe(
    "A constant representing the object's type. For this resource it will always be `limit`.",
  ),
  value: type('number.integer').describe('The value to evaluate the Limit against.'),
}).describe(
  'You can set limits at the Account, Account Number, or Card level. Limits applied to Accounts will apply to all Account Numbers and Cards in the Account. You can specify any number of Limits and they will all be applied to inbound debits and card authorizations. Volume and count Limits are designed to prevent unauthorized debits.',
)

export type Limit = typeof LimitSchema.infer

export const LimitListSchema = type({
  data: type(LimitSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Limit objects')

export type LimitList = typeof LimitListSchema.infer

export const OauthConnectionSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the OAuth Connection was created.',
  ),
  group_id: type('string').describe(
    'The identifier of the Group that has authorized your OAuth application.',
  ),
  id: type('string').describe("The OAuth Connection's identifier."),
  status: type("'active' | 'inactive'").describe('Whether the connection is active.'),
  type: type("'oauth_connection'").describe(
    "A constant representing the object's type. For this resource it will always be `oauth_connection`.",
  ),
}).describe('When a user authorizes your OAuth application, an OAuth Connection object is created.')

export type OauthConnection = typeof OauthConnectionSchema.infer

export const OauthConnectionListSchema = type({
  data: type(OauthConnectionSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of OAuth Connection objects')

export type OauthConnectionList = typeof OauthConnectionListSchema.infer

export const PendingTransactionSchema = type({
  account_id: type('string').describe(
    'The identifier for the account this Pending Transaction belongs to.',
  ),
  amount: type('number.integer').describe(
    'The Pending Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Pending Transaction occured.',
  ),
  currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Pending Transaction's currency. This will match the currency on the Pending Transcation's Account.",
  ),
  description: type('string').describe(
    'For a Pending Transaction related to a transfer, this is the description you provide. For a Pending Transaction related to a payment, this is the description the vendor provides.',
  ),
  id: type('string').describe('The Pending Transaction identifier.'),
  route_id: type('string | null').describe(
    'The identifier for the route this Pending Transaction came through. Routes are things like cards and ACH details.',
  ),
  route_type: type('string | null').describe(
    'The type of the route this Pending Transaction came through.',
  ),
  source: type({
    account_transfer_instruction: type(
      type({
        amount: type('number.integer').describe(
          "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
        ),
        transfer_id: type('string').describe(
          'The identifier of the Account Transfer that led to this Pending Transaction.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Account Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_instruction`.',
      ),
    ach_transfer_instruction: type(
      type({
        amount: type('number.integer').describe(
          "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        transfer_id: type('string').describe(
          'The identifier of the ACH Transfer that led to this Pending Transaction.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A ACH Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_instruction`.',
      ),
    card_authorization: type(
      type({
        amount: type('number.integer').describe(
          "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        ),
        digital_wallet_token_id: type('string | null').describe(
          'If the authorization was made via a Digital Wallet Token (such as an Apple Pay purchase), the identifier of the token that was used.',
        ),
        merchant_acceptor_id: type('string').describe(
          'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
        ),
        merchant_category_code: type('string | null').describe(
          'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
        ),
        merchant_city: type('string | null').describe('The city the merchant resides in.'),
        merchant_country: type('string | null').describe('The country the merchant resides in.'),
        merchant_descriptor: type('string').describe(
          'The merchant descriptor of the merchant the card is transacting with.',
        ),
        network: type("'visa'").describe(
          'The payment network used to process this card authorization',
        ),
        network_details: type({
          visa: type({
            electronic_commerce_indicator: type(
              "'mail_phone_order' | 'recurring' | 'installment' | 'unknown_mail_phone_order' | 'secure_electronic_commerce' | 'non_authenticated_security_transaction_at_3ds_capable_merchant' | 'non_authenticated_security_transaction' | 'non_secure_transaction' | null",
            ).describe(
              "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
            ),
            point_of_service_entry_mode: type(
              "'manual' | 'magnetic_stripe_no_cvv' | 'optical_code' | 'integrated_circuit_card' | 'contactless' | 'credential_on_file' | 'magnetic_stripe' | 'contactless_magnetic_stripe' | 'integrated_circuit_card_no_cvv' | null",
            ).describe(
              "The method used to enter the cardholder's primary account number and card expiration date",
            ),
          }).describe('Fields specific to the `visa` network'),
        }).describe('Fields specific to the `network`'),
        real_time_decision_id: type('string | null').describe(
          'The identifier of the Real-Time Decision sent to approve or decline this transaction.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_authorization`.',
      ),
    card_route_authorization: type(
      type({
        amount: type('number.integer').describe(
          "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        ),
        merchant_acceptor_id: type('string').describe(''),
        merchant_category_code: type('string').describe(''),
        merchant_city: type('string | null').describe(''),
        merchant_country: type('string').describe(''),
        merchant_descriptor: type('string').describe(''),
        merchant_state: type('string | null').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Deprecated Card Authorization object. This field will be present in the JSON response if and only if `category` is equal to `card_route_authorization`.',
      ),
    category: type(
      "'account_transfer_instruction' | 'ach_transfer_instruction' | 'card_authorization' | 'check_deposit_instruction' | 'check_transfer_instruction' | 'inbound_funds_hold' | 'card_route_authorization' | 'real_time_payments_transfer_instruction' | 'wire_drawdown_payment_instruction' | 'wire_transfer_instruction' | 'other'",
    ).describe(
      'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
    ),
    check_deposit_instruction: type(
      type({
        amount: type('number.integer').describe(
          "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        back_image_file_id: type('string | null').describe(
          'The identifier of the File containing the image of the back of the check that was deposited.',
        ),
        check_deposit_id: type('string | null').describe('The identifier of the Check Deposit.'),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        ),
        front_image_file_id: type('string').describe(
          'The identifier of the File containing the image of the front of the check that was deposited.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Check Deposit Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_instruction`.',
      ),
    check_transfer_instruction: type(
      type({
        amount: type('number.integer').describe(
          "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
        ),
        transfer_id: type('string').describe(
          'The identifier of the Check Transfer that led to this Pending Transaction.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Check Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_instruction`.',
      ),
    inbound_funds_hold: type(
      type({
        amount: type('number.integer').describe(
          "The held amount in the minor unit of the account's currency. For dollars, for example, this is cents.",
        ),
        automatically_releases_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'When the hold will be released automatically. Certain conditions may cause it to be released before this time.',
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the hold's currency.",
        ),
        held_transaction_id: type('string | null').describe(
          'The ID of the Transaction for which funds were held.',
        ),
        released_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the hold was released (if it has been released).'),
        status: type("'held' | 'complete'").describe('The status of the hold.'),
      }),
    )
      .or('null')
      .describe(
        'A Inbound Funds Hold object. This field will be present in the JSON response if and only if `category` is equal to `inbound_funds_hold`.',
      ),
    wire_drawdown_payment_instruction: type(
      type({
        account_number: type('string').describe(''),
        amount: type('number.integer').describe(
          "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        message_to_recipient: type('string').describe(''),
        routing_number: type('string').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Wire Drawdown Payment Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_instruction`.',
      ),
    wire_transfer_instruction: type(
      type({
        account_number: type('string').describe(''),
        amount: type('number.integer').describe(
          "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        message_to_recipient: type('string').describe(''),
        routing_number: type('string').describe(''),
        transfer_id: type('string').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Wire Transfer Instruction object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_instruction`.',
      ),
  }).describe(
    "This is an object giving more details on the network-level event that caused the Pending Transaction. For example, for a card transaction this lists the merchant's industry and location.",
  ),
  status: type("'pending' | 'complete'").describe(
    'Whether the Pending Transaction has been confirmed and has an associated Transaction.',
  ),
  type: type("'pending_transaction'").describe(
    "A constant representing the object's type. For this resource it will always be `pending_transaction`.",
  ),
}).describe(
  'Pending Transactions are potential future additions and removals of money from your bank account.',
)

export type PendingTransaction = typeof PendingTransactionSchema.infer

export const PendingTransactionListSchema = type({
  data: type(PendingTransactionSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Pending Transaction objects')

export type PendingTransactionList = typeof PendingTransactionListSchema.infer

export const RealTimeDecisionSchema = type({
  card_authorization: type(
    type({
      account_id: type('string').describe(
        'The identifier of the Account the authorization will debit.',
      ),
      card_id: type('string').describe('The identifier of the Card that is being authorized.'),
      decision: type("'approve' | 'decline' | null").describe(
        'Whether or not the authorization was approved.',
      ),
      merchant_acceptor_id: type('string').describe(
        'The merchant identifier (commonly abbreviated as MID) of the merchant the card is transacting with.',
      ),
      merchant_category_code: type('string | null').describe(
        'The Merchant Category Code (commonly abbreviated as MCC) of the merchant the card is transacting with.',
      ),
      merchant_city: type('string | null').describe('The city the merchant resides in.'),
      merchant_country: type('string | null').describe('The country the merchant resides in.'),
      merchant_descriptor: type('string').describe(
        'The merchant descriptor of the merchant the card is transacting with.',
      ),
      network: type("'visa'").describe(
        'The payment network used to process this card authorization',
      ),
      network_details: type({
        visa: type({
          electronic_commerce_indicator: type(
            "'mail_phone_order' | 'recurring' | 'installment' | 'unknown_mail_phone_order' | 'secure_electronic_commerce' | 'non_authenticated_security_transaction_at_3ds_capable_merchant' | 'non_authenticated_security_transaction' | 'non_secure_transaction' | null",
          ).describe(
            "For electronic commerce transactions, this identifies the level of security used in obtaining the customer's payment credential. For mail or telephone order transactions, identifies the type of mail or telephone order.",
          ),
          point_of_service_entry_mode: type(
            "'manual' | 'magnetic_stripe_no_cvv' | 'optical_code' | 'integrated_circuit_card' | 'contactless' | 'credential_on_file' | 'magnetic_stripe' | 'contactless_magnetic_stripe' | 'integrated_circuit_card_no_cvv' | null",
          ).describe(
            "The method used to enter the cardholder's primary account number and card expiration date",
          ),
        }).describe('Fields specific to the `visa` network'),
      }).describe('Fields specific to the `network`'),
      presentment_amount: type('number.integer').describe(
        'The amount of the attempted authorization in the currency the card user sees at the time of purchase, in the minor unit of that currency. For dollars, for example, this is cents.',
      ),
      presentment_currency: type('string').describe(
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the user sees at the time of purchase.',
      ),
      settlement_amount: type('number.integer').describe(
        'The amount of the attempted authorization in the currency it will be settled in. This currency is the same as that of the Account the card belongs to.',
      ),
      settlement_currency: type('string').describe(
        'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the currency the transaction will be settled in.',
      ),
    }),
  )
    .or('null')
    .describe('Fields related to a card authorization.'),
  category: type(
    "'card_authorization_requested' | 'digital_wallet_token_requested' | 'digital_wallet_authentication_requested'",
  ).describe('The category of the Real-Time Decision.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Real-Time Decision was created.',
  ),
  digital_wallet_authentication: type(
    type({
      card_id: type('string').describe('The identifier of the Card that is being tokenized.'),
      channel: type("'sms' | 'email'").describe(
        'The channel to send the card user their one-time passcode.',
      ),
      digital_wallet: type("'apple_pay' | 'google_pay'").describe(
        'The digital wallet app being used.',
      ),
      email: type('string | null').describe(
        'The email to send the one-time passcode to if `channel` is equal to `email`.',
      ),
      one_time_passcode: type('string').describe('The one-time passcode to send the card user.'),
      phone: type('string | null').describe(
        'The phone number to send the one-time passcode to if `channel` is equal to `sms`.',
      ),
      result: type("'success' | 'failure' | null").describe(
        'Whether your application successfully delivered the one-time passcode.',
      ),
    }),
  )
    .or('null')
    .describe('Fields related to a digital wallet authentication attempt.'),
  digital_wallet_token: type(
    type({
      card_id: type('string').describe('The identifier of the Card that is being tokenized.'),
      card_profile_id: type('string | null').describe(
        'The identifier of the Card Profile that was set via the real time decision. This will be null until the real time decision is responded to or if the real time decision did not set a card profile.',
      ),
      decision: type("'approve' | 'decline' | null").describe(
        'Whether or not the provisioning request was approved. This will be null until the real time decision is responded to.',
      ),
      digital_wallet: type("'apple_pay' | 'google_pay'").describe(
        'The digital wallet app being used.',
      ),
    }),
  )
    .or('null')
    .describe('Fields related to a digital wallet token provisioning attempt.'),
  id: type('string').describe('The Real-Time Decision identifier.'),
  status: type("'pending' | 'responded' | 'timed_out'").describe(
    'The status of the Real-Time Decision.',
  ),
  timeout_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which your application can no longer respond to the Real-Time Decision.',
  ),
  type: type("'real_time_decision'").describe(
    "A constant representing the object's type. For this resource it will always be `real_time_decision`.",
  ),
}).describe(
  "Real Time Decisions are created when your application needs to take action in real-time to some event such as a card authorization. Real time decisions are currently in beta; please contact support@increase.com if you're interested in trying them out!",
)

export type RealTimeDecision = typeof RealTimeDecisionSchema.infer

export const ReturnASandboxAchTransferParametersSchema = type({
  'reason?': type
    .enumerated(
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
    )
    .describe(
      'The reason why the Federal Reserve or destination bank returned this transfer. Defaults to `no_account`.',
    ),
})

export type ReturnASandboxAchTransferParameters =
  typeof ReturnASandboxAchTransferParametersSchema.infer

export const RoutingNumberSchema = type({
  ach_transfers: type("'supported' | 'not_supported'").describe(
    "This routing number's support for ACH Transfers.",
  ),
  name: type('string').describe(
    'The name of the financial institution belonging to a routing number.',
  ),
  real_time_payments_transfers: type("'supported' | 'not_supported'").describe(
    "This routing number's support for Real Time Payments Transfers.",
  ),
  routing_number: type('string').describe('The nine digit routing number identifier.'),
  type: type("'routing_number'").describe(
    "A constant representing the object's type. For this resource it will always be `routing_number`.",
  ),
  wire_transfers: type("'supported' | 'not_supported'").describe(
    "This routing number's support for Wire Transfers.",
  ),
}).describe('Routing numbers are used to identify your bank in a financial transaction.')

export type RoutingNumber = typeof RoutingNumberSchema.infer

export const RoutingNumberListSchema = type({
  data: type(RoutingNumberSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Routing Number objects')

export type RoutingNumberList = typeof RoutingNumberListSchema.infer

export const SimulateARealTimePaymentsTransferToYourAccountParametersSchema = type({
  account_number_id: type('string').describe(
    'The identifier of the Account Number the inbound Real Time Payments Transfer is for.',
  ),
  amount: type('number.integer >= 1').describe(
    'The transfer amount in USD cents. Must be positive.',
  ),
  'debtor_account_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The account number of the account that sent the transfer.'),
  'debtor_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name provided by the sender of the transfer.'),
  'debtor_routing_number?': type('string')
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe('The routing number of the account that sent the transfer.'),
  'remittance_information?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Additional information included with the transfer.'),
  'request_for_payment_id?': type('string').describe(
    'The identifier of a pending Request for Payment that this transfer will fulfill.',
  ),
})

export type SimulateARealTimePaymentsTransferToYourAccountParameters =
  typeof SimulateARealTimePaymentsTransferToYourAccountParametersSchema.infer

export const SimulateARefundOnACardParametersSchema = type({
  transaction_id: type('string').describe(
    "The identifier for the Transaction to refund. The Transaction's source must have a category of card_settlement.",
  ),
})

export type SimulateARefundOnACardParameters = typeof SimulateARefundOnACardParametersSchema.infer

export const SimulateATaxDocumentBeingCreatedParametersSchema = type({
  account_id: type('string').describe('The identifier of the Account the tax document is for.'),
})

export type SimulateATaxDocumentBeingCreatedParameters =
  typeof SimulateATaxDocumentBeingCreatedParametersSchema.infer

export const SimulateAWireTransferToYourAccountParametersSchema = type({
  account_number_id: type('string').describe(
    'The identifier of the Account Number the inbound Wire Transfer is for.',
  ),
  amount: type('number.integer >= 1').describe('The transfer amount in cents. Must be positive.'),
  'beneficiary_address_line1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set beneficiary_address_line1 in production. You can simulate any value here.',
    ),
  'beneficiary_address_line2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set beneficiary_address_line2 in production. You can simulate any value here.',
    ),
  'beneficiary_address_line3?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set beneficiary_address_line3 in production. You can simulate any value here.',
    ),
  'beneficiary_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set beneficiary_name in production. You can simulate any value here.',
    ),
  'beneficiary_reference?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set beneficiary_reference in production. You can simulate any value here.',
    ),
  'originator_address_line1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set originator_address_line1 in production. You can simulate any value here.',
    ),
  'originator_address_line2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set originator_address_line2 in production. You can simulate any value here.',
    ),
  'originator_address_line3?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set originator_address_line3 in production. You can simulate any value here.',
    ),
  'originator_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set originator_name in production. You can simulate any value here.',
    ),
  'originator_to_beneficiary_information_line1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set originator_to_beneficiary_information_line1 in production. You can simulate any value here.',
    ),
  'originator_to_beneficiary_information_line2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set originator_to_beneficiary_information_line2 in production. You can simulate any value here.',
    ),
  'originator_to_beneficiary_information_line3?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set originator_to_beneficiary_information_line3 in production. You can simulate any value here.',
    ),
  'originator_to_beneficiary_information_line4?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The sending bank will set originator_to_beneficiary_information_line4 in production. You can simulate any value here.',
    ),
})

export type SimulateAWireTransferToYourAccountParameters =
  typeof SimulateAWireTransferToYourAccountParametersSchema.infer

export const SimulateAnAccountStatementBeingCreatedParametersSchema = type({
  account_id: type('string').describe('The identifier of the Account the statement is for.'),
})

export type SimulateAnAccountStatementBeingCreatedParameters =
  typeof SimulateAnAccountStatementBeingCreatedParametersSchema.infer

export const SimulateAnAchTransferToYourAccountParametersSchema = type({
  account_number_id: type('string').describe(
    'The identifier of the Account Number the inbound ACH Transfer is for.',
  ),
  amount: type('number.integer').describe(
    'The transfer amount in cents. A positive amount originates a credit transfer pushing funds to the receiving account. A negative amount originates a debit transfer pulling funds from the receiving account.',
  ),
  'company_descriptive_date?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The description of the date of the transfer.'),
  'company_discretionary_data?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Data associated with the transfer set by the sender.'),
  'company_entry_description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The description of the transfer set by the sender.'),
  'company_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe("The sender's company id."),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('The name of the sender.'),
})

export type SimulateAnAchTransferToYourAccountParameters =
  typeof SimulateAnAchTransferToYourAccountParametersSchema.infer

export const SimulateAnAuthorizationOnACardParametersSchema = type({
  amount: type('number.integer >= 1 & number.integer <= 1000000000').describe(
    'The authorization amount in cents.',
  ),
  'card_id?': type('string').describe('The identifier of the Card to be authorized.'),
  'digital_wallet_token_id?': type('string').describe(
    'The identifier of the Digital Wallet Token to be authorized.',
  ),
})

export type SimulateAnAuthorizationOnACardParameters =
  typeof SimulateAnAuthorizationOnACardParametersSchema.infer

export const SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema = type({
  amount: type('number.integer >= 0').describe('The amount being requested in cents.'),
  beneficiary_account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The drawdown request's beneficiary's account number."),
  'beneficiary_address_line1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("Line 1 of the drawdown request's beneficiary's address."),
  'beneficiary_address_line2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("Line 2 of the drawdown request's beneficiary's address."),
  'beneficiary_address_line3?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("Line 3 of the drawdown request's beneficiary's address."),
  'beneficiary_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("The drawdown request's beneficiary's name."),
  beneficiary_routing_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The drawdown request's beneficiary's routing number."),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
    ),
  message_to_recipient: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("A message from the drawdown request's originator."),
  originator_account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The drawdown request's originator's account number."),
  'originator_address_line1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("Line 1 of the drawdown request's originator's address."),
  'originator_address_line2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("Line 2 of the drawdown request's originator's address."),
  'originator_address_line3?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("Line 3 of the drawdown request's originator's address."),
  'originator_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe("The drawdown request's originator's name."),
  originator_routing_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe("The drawdown request's originator's routing number."),
  'originator_to_beneficiary_information_line1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'Line 1 of the information conveyed from the originator of the message to the beneficiary.',
    ),
  'originator_to_beneficiary_information_line2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'Line 2 of the information conveyed from the originator of the message to the beneficiary.',
    ),
  'originator_to_beneficiary_information_line3?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'Line 3 of the information conveyed from the originator of the message to the beneficiary.',
    ),
  'originator_to_beneficiary_information_line4?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'Line 4 of the information conveyed from the originator of the message to the beneficiary.',
    ),
  recipient_account_number_id: type('string').describe(
    'The Account Number to which the recipient of this request is being requested to send funds from.',
  ),
})

export type SimulateAnInboundWireDrawdownRequestBeingCreatedParameters =
  typeof SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema.infer

export const SimulateDigitalWalletProvisioningForACardParametersSchema = type({
  card_id: type('string').describe('The identifier of the Card to be authorized.'),
})

export type SimulateDigitalWalletProvisioningForACardParameters =
  typeof SimulateDigitalWalletProvisioningForACardParametersSchema.infer

export const SimulateSettlingACardAuthorizationParametersSchema = type({
  'amount?': type('number.integer >= 1').describe(
    'The amount to be settled. This defaults to the amount of the Pending Transaction being settled.',
  ),
  card_id: type('string').describe('The identifier of the Card to create a settlement on.'),
  pending_transaction_id: type('string').describe(
    'The identifier of the Pending Transaction for the Card Authorization you wish to settle.',
  ),
})

export type SimulateSettlingACardAuthorizationParameters =
  typeof SimulateSettlingACardAuthorizationParametersSchema.infer

export const SimulatesAdvancingTheStateOfACardDisputeParametersSchema = type({
  'explanation?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Why the dispute was rejected. Not required for accepting disputes.'),
  status: type("'accepted' | 'rejected'").describe('The status to move the dispute to.'),
})

export type SimulatesAdvancingTheStateOfACardDisputeParameters =
  typeof SimulatesAdvancingTheStateOfACardDisputeParametersSchema.infer

export const TransactionSchema = type({
  account_id: type('string').describe('The identifier for the Account the Transaction belongs to.'),
  amount: type('number.integer').describe(
    'The Transaction amount in the minor unit of its currency. For dollars, for example, this is cents.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date on which the Transaction occured.',
  ),
  currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the Transaction's currency. This will match the currency on the Transcation's Account.",
  ),
  description: type('string').describe(
    'For a Transaction related to a transfer, this is the description you provide. For a Transaction related to a payment, this is the description the vendor provides.',
  ),
  id: type('string').describe('The Transaction identifier.'),
  route_id: type('string | null').describe(
    'The identifier for the route this Transaction came through. Routes are things like cards and ACH details.',
  ),
  route_type: type('string | null').describe(
    'The type of the route this Transaction came through.',
  ),
  source: type({
    account_transfer_intention: type(
      type({
        amount: type('number.integer').describe(
          "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the destination account currency.',
        ),
        description: type('string').describe('The description you chose to give the transfer.'),
        destination_account_id: type('string').describe(
          'The identifier of the Account to where the Account Transfer was sent.',
        ),
        source_account_id: type('string').describe(
          'The identifier of the Account from where the Account Transfer was sent.',
        ),
        transfer_id: type('string').describe(
          'The identifier of the Account Transfer that led to this Pending Transaction.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Account Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `account_transfer_intention`.',
      ),
    ach_check_conversion: type(
      type({
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        file_id: type('string').describe(
          'The identifier of the File containing an image of the returned check.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A ACH Check Conversion object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion`.',
      ),
    ach_check_conversion_return: type(
      type({
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        return_reason_code: type('string').describe('Why the transfer was returned.'),
      }),
    )
      .or('null')
      .describe(
        'A ACH Check Conversion Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_check_conversion_return`.',
      ),
    ach_transfer_intention: type(
      type({
        account_number: type('string').describe(''),
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        routing_number: type('string').describe(''),
        statement_descriptor: type('string').describe(''),
        transfer_id: type('string').describe(
          'The identifier of the ACH Transfer that led to this Transaction.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A ACH Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_intention`.',
      ),
    ach_transfer_rejection: type(
      type({
        transfer_id: type('string').describe(
          'The identifier of the ACH Transfer that led to this Transaction.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A ACH Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_rejection`.',
      ),
    ach_transfer_return: type(
      type({
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
        ),
        return_reason_code: type
          .enumerated(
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
          )
          .describe('Why the ACH Transfer was returned.'),
        transaction_id: type('string').describe(
          'The identifier of the Tranasaction associated with this return.',
        ),
        transfer_id: type('string').describe(
          'The identifier of the ACH Transfer associated with this return.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A ACH Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `ach_transfer_return`.',
      ),
    card_dispute_acceptance: type(
      type({
        accepted_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Card Dispute was accepted.',
        ),
        card_dispute_id: type('string').describe(
          'The identifier of the Card Dispute that was accepted.',
        ),
        transaction_id: type('string | null').describe(
          'The identifier of the Transaction that was created to return the disputed funds to your account.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Card Dispute Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `card_dispute_acceptance`.',
      ),
    card_refund: type(
      type({
        amount: type('number.integer').describe(
          "The pending amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        card_settlement_transaction_id: type('string | null').describe(
          'The identifier for the Transaction this refunds, if any.',
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        ),
        type: type("'card_refund'").describe(
          "A constant representing the object's type. For this resource it will always be `card_refund`.",
        ),
      }),
    )
      .or('null')
      .describe(
        'A Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_refund`.',
      ),
    card_route_refund: type(
      type({
        amount: type('number.integer').describe(
          'The refunded amount in the minor unit of the refunded currency. For dollars, for example, this is cents.',
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the refund currency.',
        ),
        merchant_acceptor_id: type('string').describe(''),
        merchant_category_code: type('string | null').describe(''),
        merchant_city: type('string | null').describe(''),
        merchant_country: type('string').describe(''),
        merchant_descriptor: type('string').describe(''),
        merchant_state: type('string | null').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Deprecated Card Refund object. This field will be present in the JSON response if and only if `category` is equal to `card_route_refund`.',
      ),
    card_route_settlement: type(
      type({
        amount: type('number.integer').describe(
          'The settled amount in the minor unit of the settlement currency. For dollars, for example, this is cents.',
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the settlement currency.',
        ),
        merchant_acceptor_id: type('string').describe(''),
        merchant_category_code: type('string | null').describe(''),
        merchant_city: type('string | null').describe(''),
        merchant_country: type('string | null').describe(''),
        merchant_descriptor: type('string').describe(''),
        merchant_state: type('string | null').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Deprecated Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_route_settlement`.',
      ),
    card_settlement: type(
      type({
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's settlement currency. For dollars, for example, this is cents.",
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's settlement currency.",
        ),
        merchant_category_code: type('string').describe(''),
        merchant_city: type('string | null').describe(''),
        merchant_country: type('string').describe(''),
        merchant_name: type('string | null').describe(''),
        merchant_state: type('string | null').describe(''),
        pending_transaction_id: type('string | null').describe(
          'The identifier of the Pending Transaction associated with this Transaction.',
        ),
        presentment_amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's presentment currency.",
        ),
        presentment_currency: type('string').describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's presentment currency.",
        ),
        type: type("'card_settlement'").describe(
          "A constant representing the object's type. For this resource it will always be `card_settlement`.",
        ),
      }),
    )
      .or('null')
      .describe(
        'A Card Settlement object. This field will be present in the JSON response if and only if `category` is equal to `card_settlement`.',
      ),
    category: type
      .enumerated(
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
      )
      .describe(
        'The type of transaction that took place. We may add additional possible values for this enum over time; your application should be able to handle such additions gracefully.',
      ),
    check_deposit_acceptance: type(
      type({
        account_number: type('string').describe('The account number printed on the check.'),
        amount: type('number.integer').describe(
          "The amount to be deposited in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        auxiliary_on_us: type('string | null').describe(
          'An additional line of metadata printed on the check. This typically includes the check number for business checks.',
        ),
        check_deposit_id: type('string').describe('The ID of the Check Deposit that was accepted.'),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        ),
        routing_number: type('string').describe('The routing number printed on the check.'),
        serial_number: type('string | null').describe(
          'The check serial number, if present, for consumer checks. For business checks, the serial number is usually in the `auxiliary_on_us` field.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Check Deposit Acceptance object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_acceptance`.',
      ),
    check_deposit_return: type(
      type({
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        check_deposit_id: type('string').describe(
          'The identifier of the Check Deposit that was returned.',
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        ),
        return_reason: type(
          "'ach_conversion_not_supported' | 'closed_account' | 'duplicate_submission' | 'insufficient_funds' | 'no_account' | 'not_authorized' | 'stale_dated' | 'stop_payment' | 'unknown_reason' | 'unmatched_details' | 'unreadable_image'",
        ).describe(''),
        returned_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the check deposit was returned.',
        ),
        transaction_id: type('string').describe(
          'The identifier of the transaction that reversed the original check deposit transaction.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Check Deposit Return object. This field will be present in the JSON response if and only if `category` is equal to `check_deposit_return`.',
      ),
    check_transfer_intention: type(
      type({
        address_city: type('string').describe("The city of the check's destination."),
        address_line1: type('string').describe("The street address of the check's destination."),
        address_line2: type('string | null').describe(
          "The second line of the address of the check's destination.",
        ),
        address_state: type('string').describe("The state of the check's destination."),
        address_zip: type('string').describe("The postal code of the check's destination."),
        amount: type('number.integer').describe('The transfer amount in USD cents.'),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the check's currency.",
        ),
        recipient_name: type('string').describe('The name that will be printed on the check.'),
        transfer_id: type('string').describe(
          'The identifier of the Check Transfer with which this is associated.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Check Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_intention`.',
      ),
    check_transfer_rejection: type(
      type({
        transfer_id: type('string').describe(
          'The identifier of the Check Transfer that led to this Transaction.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Check Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_rejection`.',
      ),
    check_transfer_return: type(
      type({
        file_id: type('string | null').describe(
          'If available, a document with additional information about the return.',
        ),
        transfer_id: type('string').describe('The identifier of the returned Check Transfer.'),
      }),
    )
      .or('null')
      .describe(
        'A Check Transfer Return object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_return`.',
      ),
    check_transfer_stop_payment_request: type(
      type({
        requested_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time the stop-payment was requested.'),
        transaction_id: type('string').describe(
          'The transaction ID of the corresponding credit transaction.',
        ),
        transfer_id: type('string').describe('The ID of the check transfer that was stopped.'),
        type: type("'check_transfer_stop_payment_request'").describe(
          "A constant representing the object's type. For this resource it will always be `check_transfer_stop_payment_request`.",
        ),
      }),
    )
      .or('null')
      .describe(
        'A Check Transfer Stop Payment Request object. This field will be present in the JSON response if and only if `category` is equal to `check_transfer_stop_payment_request`.',
      ),
    dispute_resolution: type(
      type({
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        ),
        disputed_transaction_id: type('string').describe(
          'The identifier of the Transaction that was disputed.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Dispute Resolution object. This field will be present in the JSON response if and only if `category` is equal to `dispute_resolution`.',
      ),
    empyreal_cash_deposit: type(
      type({
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        bag_id: type('string').describe(''),
        deposit_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Empyreal Cash Deposit object. This field will be present in the JSON response if and only if `category` is equal to `empyreal_cash_deposit`.',
      ),
    inbound_ach_transfer: type(
      type({
        amount: type('number.integer').describe(
          'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        ),
        originator_company_descriptive_date: type('string | null').describe(''),
        originator_company_discretionary_data: type('string | null').describe(''),
        originator_company_entry_description: type('string').describe(''),
        originator_company_id: type('string').describe(''),
        originator_company_name: type('string').describe(''),
        receiver_id_number: type('string | null').describe(''),
        receiver_name: type('string | null').describe(''),
        trace_number: type('string').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Inbound ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_ach_transfer`.',
      ),
    inbound_check: type(
      type({
        amount: type('number.integer').describe(
          'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        ),
        check_front_image_file_id: type('string | null').describe(''),
        check_number: type('string | null').describe(''),
        check_rear_image_file_id: type('string | null').describe(''),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction's currency.",
        ),
      }),
    )
      .or('null')
      .describe(
        'A Inbound Check object. This field will be present in the JSON response if and only if `category` is equal to `inbound_check`.',
      ),
    inbound_international_ach_transfer: type(
      type({
        amount: type('number.integer').describe(
          'The amount in the minor unit of the destination account currency. For dollars, for example, this is cents.',
        ),
        destination_country_code: type('string').describe(''),
        destination_currency_code: type('string').describe(''),
        foreign_exchange_indicator: type('string').describe(''),
        foreign_exchange_reference: type('string | null').describe(''),
        foreign_exchange_reference_indicator: type('string').describe(''),
        foreign_payment_amount: type('number.integer').describe(''),
        foreign_trace_number: type('string | null').describe(''),
        international_transaction_type_code: type('string').describe(''),
        originating_currency_code: type('string').describe(''),
        originating_depository_financial_institution_branch_country: type('string').describe(''),
        originating_depository_financial_institution_id: type('string').describe(''),
        originating_depository_financial_institution_id_qualifier: type('string').describe(''),
        originating_depository_financial_institution_name: type('string').describe(''),
        originator_city: type('string').describe(''),
        originator_company_entry_description: type('string').describe(''),
        originator_country: type('string').describe(''),
        originator_identification: type('string').describe(''),
        originator_name: type('string').describe(''),
        originator_postal_code: type('string | null').describe(''),
        originator_state_or_province: type('string | null').describe(''),
        originator_street_address: type('string').describe(''),
        payment_related_information: type('string | null').describe(''),
        payment_related_information2: type('string | null').describe(''),
        receiver_city: type('string').describe(''),
        receiver_country: type('string').describe(''),
        receiver_identification_number: type('string | null').describe(''),
        receiver_postal_code: type('string | null').describe(''),
        receiver_state_or_province: type('string | null').describe(''),
        receiver_street_address: type('string').describe(''),
        receiving_company_or_individual_name: type('string').describe(''),
        receiving_depository_financial_institution_country: type('string').describe(''),
        receiving_depository_financial_institution_id: type('string').describe(''),
        receiving_depository_financial_institution_id_qualifier: type('string').describe(''),
        receiving_depository_financial_institution_name: type('string').describe(''),
        trace_number: type('string').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Inbound International ACH Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_international_ach_transfer`.',
      ),
    inbound_real_time_payments_transfer_confirmation: type(
      type({
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transfer's currency. For dollars, for example, this is cents.",
        ),
        creditor_name: type('string').describe(
          'The name the sender of the transfer specified as the recipient of the transfer.',
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code of the transfer\'s currency. This will always be "USD" for a Real Time Payments transfer.',
        ),
        debtor_account_number: type('string').describe(
          'The account number of the account that sent the transfer.',
        ),
        debtor_name: type('string').describe('The name provided by the sender of the transfer.'),
        debtor_routing_number: type('string').describe(
          'The routing number of the account that sent the transfer.',
        ),
        remittance_information: type('string | null').describe(
          'Additional information included with the transfer.',
        ),
        transaction_identification: type('string').describe(
          'The Real Time Payments network identification of the transfer',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Inbound Real Time Payments Transfer Confirmation object. This field will be present in the JSON response if and only if `category` is equal to `inbound_real_time_payments_transfer_confirmation`.',
      ),
    inbound_wire_drawdown_payment: type(
      type({
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        beneficiary_address_line1: type('string | null').describe(''),
        beneficiary_address_line2: type('string | null').describe(''),
        beneficiary_address_line3: type('string | null').describe(''),
        beneficiary_name: type('string | null').describe(''),
        beneficiary_reference: type('string | null').describe(''),
        description: type('string').describe(''),
        input_message_accountability_data: type('string | null').describe(''),
        originator_address_line1: type('string | null').describe(''),
        originator_address_line2: type('string | null').describe(''),
        originator_address_line3: type('string | null').describe(''),
        originator_name: type('string | null').describe(''),
        originator_to_beneficiary_information: type('string | null').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Inbound Wire Drawdown Payment object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment`.',
      ),
    inbound_wire_drawdown_payment_reversal: type(
      type({
        amount: type('number.integer').describe('The amount that was reversed.'),
        description: type('string').describe(
          'The description on the reversal message from Fedwire.',
        ),
        input_cycle_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Fedwire cycle date for the wire reversal.'),
        input_message_accountability_data: type('string').describe(
          'The Fedwire transaction identifier.',
        ),
        input_sequence_number: type('string').describe('The Fedwire sequence number.'),
        input_source: type('string').describe('The Fedwire input source identifier.'),
        previous_message_input_cycle_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Fedwire cycle date for the wire transfer that was reversed.'),
        previous_message_input_message_accountability_data: type('string').describe(
          'The Fedwire transaction identifier for the wire transfer that was reversed.',
        ),
        previous_message_input_sequence_number: type('string').describe(
          'The Fedwire sequence number for the wire transfer that was reversed.',
        ),
        previous_message_input_source: type('string').describe(
          'The Fedwire input source identifier for the wire transfer that was reversed.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Inbound Wire Drawdown Payment Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_drawdown_payment_reversal`.',
      ),
    inbound_wire_reversal: type(
      type({
        amount: type('number.integer').describe('The amount that was reversed.'),
        description: type('string').describe(
          'The description on the reversal message from Fedwire.',
        ),
        financial_institution_to_financial_institution_information: type('string | null').describe(
          'Additional financial institution information included in the wire reversal.',
        ),
        input_cycle_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Fedwire cycle date for the wire reversal.'),
        input_message_accountability_data: type('string').describe(
          'The Fedwire transaction identifier.',
        ),
        input_sequence_number: type('string').describe('The Fedwire sequence number.'),
        input_source: type('string').describe('The Fedwire input source identifier.'),
        previous_message_input_cycle_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Fedwire cycle date for the wire transfer that was reversed.'),
        previous_message_input_message_accountability_data: type('string').describe(
          'The Fedwire transaction identifier for the wire transfer that was reversed.',
        ),
        previous_message_input_sequence_number: type('string').describe(
          'The Fedwire sequence number for the wire transfer that was reversed.',
        ),
        previous_message_input_source: type('string').describe(
          'The Fedwire input source identifier for the wire transfer that was reversed.',
        ),
        receiver_financial_institution_information: type('string | null').describe(
          'Information included in the wire reversal for the receiving financial institution.',
        ),
      }),
    )
      .or('null')
      .describe(
        'A Inbound Wire Reversal object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_reversal`.',
      ),
    inbound_wire_transfer: type(
      type({
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        beneficiary_address_line1: type('string | null').describe(''),
        beneficiary_address_line2: type('string | null').describe(''),
        beneficiary_address_line3: type('string | null').describe(''),
        beneficiary_name: type('string | null').describe(''),
        beneficiary_reference: type('string | null').describe(''),
        description: type('string').describe(''),
        input_message_accountability_data: type('string | null').describe(''),
        originator_address_line1: type('string | null').describe(''),
        originator_address_line2: type('string | null').describe(''),
        originator_address_line3: type('string | null').describe(''),
        originator_name: type('string | null').describe(''),
        originator_to_beneficiary_information: type('string | null').describe(''),
        originator_to_beneficiary_information_line1: type('string | null').describe(''),
        originator_to_beneficiary_information_line2: type('string | null').describe(''),
        originator_to_beneficiary_information_line3: type('string | null').describe(''),
        originator_to_beneficiary_information_line4: type('string | null').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Inbound Wire Transfer object. This field will be present in the JSON response if and only if `category` is equal to `inbound_wire_transfer`.',
      ),
    interest_payment: type(
      type({
        accrued_on_account_id: type('string | null').describe(
          'The account on which the interest was accrued.',
        ),
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
        ),
        period_end: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end of the period for which this transaction paid interest.'),
        period_start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start of the period for which this transaction paid interest.'),
      }),
    )
      .or('null')
      .describe(
        'A Interest Payment object. This field will be present in the JSON response if and only if `category` is equal to `interest_payment`.',
      ),
    internal_source: type(
      type({
        amount: type('number.integer').describe(
          "The amount in the minor unit of the transaction's currency. For dollars, for example, this is cents.",
        ),
        currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transaction currency.',
        ),
        reason: type(
          "'bank_migration' | 'cashback' | 'empyreal_adjustment' | 'error' | 'error_correction' | 'fees' | 'interest' | 'sample_funds' | 'sample_funds_return'",
        ).describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Internal Source object. This field will be present in the JSON response if and only if `category` is equal to `internal_source`.',
      ),
    sample_funds: type(
      type({ originator: type('string').describe('Where the sample funds came from.') }),
    )
      .or('null')
      .describe(
        'A Sample Funds object. This field will be present in the JSON response if and only if `category` is equal to `sample_funds`.',
      ),
    wire_drawdown_payment_intention: type(
      type({
        account_number: type('string').describe(''),
        amount: type('number.integer').describe('The transfer amount in USD cents.'),
        message_to_recipient: type('string').describe(''),
        routing_number: type('string').describe(''),
        transfer_id: type('string').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Wire Drawdown Payment Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_intention`.',
      ),
    wire_drawdown_payment_rejection: type(type({ transfer_id: type('string').describe('') }))
      .or('null')
      .describe(
        'A Wire Drawdown Payment Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_drawdown_payment_rejection`.',
      ),
    wire_transfer_intention: type(
      type({
        account_number: type('string').describe('The destination account number.'),
        amount: type('number.integer').describe('The transfer amount in USD cents.'),
        message_to_recipient: type('string').describe(
          "The message that will show on the recipient's bank statement.",
        ),
        routing_number: type('string').describe(
          "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
        ),
        transfer_id: type('string').describe(''),
      }),
    )
      .or('null')
      .describe(
        'A Wire Transfer Intention object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_intention`.',
      ),
    wire_transfer_rejection: type(type({ transfer_id: type('string').describe('') }))
      .or('null')
      .describe(
        'A Wire Transfer Rejection object. This field will be present in the JSON response if and only if `category` is equal to `wire_transfer_rejection`.',
      ),
  }).describe(
    'This is an object giving more details on the network-level event that caused the Transaction. Note that for backwards compatibility reasons, additional undocumented keys may appear in this object. These should be treated as deprecated and will be removed in the future.',
  ),
  type: type("'transaction'").describe(
    "A constant representing the object's type. For this resource it will always be `transaction`.",
  ),
}).describe(
  "Transactions are the immutable additions and removals of money from your bank account. They're the equivalent of line items on your bank statement.",
)

export type Transaction = typeof TransactionSchema.infer

export const TransactionListSchema = type({
  data: type(TransactionSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Transaction objects')

export type TransactionList = typeof TransactionListSchema.infer

export const UpdateACardParametersSchema = type({
  'billing_address?': type({
    city: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The city of the billing address.'),
    line1: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The first line of the billing address.'),
    'line2?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The second line of the billing address.'),
    postal_code: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The postal code of the billing address.'),
    state: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe('The US state of the billing address.'),
  }).describe("The card's updated billing address."),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The description you choose to give the card.'),
  'digital_wallet?': type({
    'card_profile_id?': type('string').describe(
      'The card profile assigned to this digital card. Card profiles may also be assigned at the program level.',
    ),
    'email?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe(
        'An email address that can be used to verify the cardholder via one-time passcode over email.',
      ),
    'phone?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
      .describe(
        'A phone number that can be used to verify the cardholder via one-time passcode over SMS.',
      ),
  }).describe(
    'The contact information used in the two-factor steps for digital wallet card creation. At least one field must be present to complete the digital wallet steps.',
  ),
  'status?': type("'active' | 'disabled' | 'canceled'").describe(
    'The status to update the Card with.',
  ),
})

export type UpdateACardParameters = typeof UpdateACardParametersSchema.infer

export const UpdateALimitParametersSchema = type({
  status: type("'inactive' | 'active'").describe('The status to update the limit with.'),
})

export type UpdateALimitParameters = typeof UpdateALimitParametersSchema.infer

export const UpdateAnAccountNumberParametersSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name you choose for the Account Number.'),
  'status?': type("'active' | 'disabled' | 'canceled'").describe(
    'This indicates if transfers can be made to the Account Number.',
  ),
})

export type UpdateAnAccountNumberParameters = typeof UpdateAnAccountNumberParametersSchema.infer

export const UpdateAnAccountParametersSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The new name of the Account.'),
})

export type UpdateAnAccountParameters = typeof UpdateAnAccountParametersSchema.infer

export const UpdateAnEventSubscriptionParametersSchema = type({
  'status?': type("'active' | 'disabled' | 'deleted'").describe(
    'The status to update the Event Subscription with.',
  ),
})

export type UpdateAnEventSubscriptionParameters =
  typeof UpdateAnEventSubscriptionParametersSchema.infer

export const UpdateAnExternalAccountParametersSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The description you choose to give the external account.'),
  'status?': type("'active' | 'archived'").describe('The status of the External Account.'),
})

export type UpdateAnExternalAccountParameters = typeof UpdateAnExternalAccountParametersSchema.infer

export const WireDrawdownRequestSchema = type({
  account_number_id: type('string').describe(
    'The Account Number to which the recipient of this request is being requested to send funds.',
  ),
  amount: type('number.integer').describe('The amount being requested in cents.'),
  currency: type('string').describe(
    'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the amount being requested. Will always be "USD".',
  ),
  fulfillment_transaction_id: type('string | null').describe(
    'If the recipient fulfills the drawdown request by sending funds, then this will be the identifier of the corresponding Transaction.',
  ),
  id: type('string').describe('The Wire drawdown request identifier.'),
  message_to_recipient: type('string').describe(
    'The message the recipient will see as part of the drawdown request.',
  ),
  recipient_account_number: type('string').describe(
    "The drawdown request's recipient's account number.",
  ),
  recipient_address_line1: type('string | null').describe(
    "Line 1 of the drawdown request's recipient's address.",
  ),
  recipient_address_line2: type('string | null').describe(
    "Line 2 of the drawdown request's recipient's address.",
  ),
  recipient_address_line3: type('string | null').describe(
    "Line 3 of the drawdown request's recipient's address.",
  ),
  recipient_name: type('string | null').describe("The drawdown request's recipient's name."),
  recipient_routing_number: type('string').describe(
    "The drawdown request's recipient's routing number.",
  ),
  status: type("'pending_submission' | 'pending_response' | 'fulfilled' | 'refused'").describe(
    'The lifecycle status of the drawdown request.',
  ),
  submission: type(
    type({
      input_message_accountability_data: type('string').describe(
        'The input message accountability data (IMAD) uniquely identifying the submission with Fedwire.',
      ),
    }),
  )
    .or('null')
    .describe(
      'After the drawdown request is submitted to Fedwire, this will contain supplemental details.',
    ),
  type: type("'wire_drawdown_request'").describe(
    "A constant representing the object's type. For this resource it will always be `wire_drawdown_request`.",
  ),
}).describe(
  'Wire drawdown requests enable you to request that someone else send you a wire. This feature is in beta; reach out to [support@increase.com](mailto:support@increase.com) to learn more.',
)

export type WireDrawdownRequest = typeof WireDrawdownRequestSchema.infer

export const WireDrawdownRequestListSchema = type({
  data: type(WireDrawdownRequestSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Wire Drawdown Request objects')

export type WireDrawdownRequestList = typeof WireDrawdownRequestListSchema.infer

export const WireTransferSchema = type({
  account_id: type('string').describe('The Account to which the transfer belongs.'),
  account_number: type('string').describe('The destination account number.'),
  amount: type('number.integer').describe('The transfer amount in USD cents.'),
  approval: type(
    type({
      approved_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was approved.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If your account requires approvals for transfers and the transfer was approved, this will contain details of the approval.',
    ),
  beneficiary_address_line1: type('string | null').describe("The beneficiary's address line 1."),
  beneficiary_address_line2: type('string | null').describe("The beneficiary's address line 2."),
  beneficiary_address_line3: type('string | null').describe("The beneficiary's address line 3."),
  beneficiary_name: type('string | null').describe("The beneficiary's name."),
  cancellation: type(
    type({
      canceled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the Transfer was canceled.',
      ),
    }),
  )
    .or('null')
    .describe(
      'If your account requires approvals for transfers and the transfer was not approved, this will contain details of the cancellation.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time at which the transfer was created.',
  ),
  currency: type("'CAD' | 'CHF' | 'EUR' | 'GBP' | 'JPY' | 'USD'").describe(
    "The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code for the transfer's currency. For wire transfers this is always equal to `usd`.",
  ),
  external_account_id: type('string | null').describe(
    'The identifier of the External Account the transfer was made to, if any.',
  ),
  id: type('string').describe("The wire transfer's identifier."),
  message_to_recipient: type('string | null').describe(
    "The message that will show on the recipient's bank statement.",
  ),
  network: type("'wire'").describe("The transfer's network."),
  reversal: type(
    type({
      amount: type('number.integer').describe('The amount that was reversed.'),
      description: type('string').describe('The description on the reversal message from Fedwire.'),
      financial_institution_to_financial_institution_information: type('string | null').describe(
        'Additional financial institution information included in the wire reversal.',
      ),
      input_cycle_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The Fedwire cycle date for the wire reversal.'),
      input_message_accountability_data: type('string').describe(
        'The Fedwire transaction identifier.',
      ),
      input_sequence_number: type('string').describe('The Fedwire sequence number.'),
      input_source: type('string').describe('The Fedwire input source identifier.'),
      previous_message_input_cycle_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The Fedwire cycle date for the wire transfer that was reversed.'),
      previous_message_input_message_accountability_data: type('string').describe(
        'The Fedwire transaction identifier for the wire transfer that was reversed.',
      ),
      previous_message_input_sequence_number: type('string').describe(
        'The Fedwire sequence number for the wire transfer that was reversed.',
      ),
      previous_message_input_source: type('string').describe(
        'The Fedwire input source identifier for the wire transfer that was reversed.',
      ),
      receiver_financial_institution_information: type('string | null').describe(
        'Information included in the wire reversal for the receiving financial institution.',
      ),
    }),
  )
    .or('null')
    .describe('If your transfer is reversed, this will contain details of the reversal.'),
  routing_number: type('string').describe(
    "The American Bankers' Association (ABA) Routing Transit Number (RTN).",
  ),
  status: type(
    "'canceled' | 'requires_attention' | 'pending_approval' | 'rejected' | 'reversed' | 'complete' | 'pending_creating'",
  ).describe('The lifecycle status of the transfer.'),
  submission: type(
    type({
      input_message_accountability_data: type('string').describe(
        'The accountability data for the submission.',
      ),
      submitted_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When this wire transfer was submitted to Fedwire.'),
    }),
  )
    .or('null')
    .describe(
      'After the transfer is submitted to Fedwire, this will contain supplemental details.',
    ),
  template_id: type('string | null').describe(
    "If the transfer was created from a template, this will be the template's ID.",
  ),
  transaction_id: type('string | null').describe(
    'The ID for the transaction funding the transfer.',
  ),
  type: type("'wire_transfer'").describe(
    "A constant representing the object's type. For this resource it will always be `wire_transfer`.",
  ),
}).describe(
  'Wire transfers move funds between your Increase account and any other account accessible by Fedwire.',
)

export type WireTransfer = typeof WireTransferSchema.infer

export const WireTransferListSchema = type({
  data: type(WireTransferSchema).array().describe('The contents of the list.'),
  next_cursor: type('string | null').describe('A pointer to a place in the list.'),
}).describe('A list of Wire Transfer objects')

export type WireTransferList = typeof WireTransferListSchema.infer

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountNumbersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'status?': type("'active' | 'disabled' | 'canceled'").describe(
        'The status to retrieve Account Numbers for.',
      ),
      'account_id?': type('string').describe(
        'Filter Account Numbers to those belonging to the specified Account.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccountNumberListSchema['~standard'] },
})

export const postAccountNumbersHandler = defineHandler({
  json: { '~standard': CreateAnAccountNumberParametersSchema['~standard'] },
  response: { '~standard': AccountNumberSchema['~standard'] },
})

export const getAccountNumbersAccountNumberIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_number_id: type('string').describe(
        'The identifier of the Account Number to retrieve.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccountNumberSchema['~standard'] },
})

export const patchAccountNumbersAccountNumberIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_number_id: type('string').describe('The identifier of the Account Number.'),
    })['~standard'],
  },
  json: { '~standard': UpdateAnAccountNumberParametersSchema['~standard'] },
  response: { '~standard': AccountNumberSchema['~standard'] },
})

export const getAccountStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter Account Statements to those belonging to the specified Account.',
      ),
      'statement_period_start.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'statement_period_start.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'statement_period_start.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'statement_period_start.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccountStatementListSchema['~standard'] },
})

export const getAccountStatementsAccountStatementIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_statement_id: type('string').describe(
        'The identifier of the Account Statement to retrieve.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccountStatementSchema['~standard'] },
})

export const getAccountTransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter Account Transfers to those that originated from the specified Account.',
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccountTransferListSchema['~standard'] },
})

export const postAccountTransfersHandler = defineHandler({
  json: { '~standard': CreateAnAccountTransferParametersSchema['~standard'] },
  response: { '~standard': AccountTransferSchema['~standard'] },
})

export const getAccountTransfersAccountTransferIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_transfer_id: type('string').describe('The identifier of the Account Transfer.'),
    })['~standard'],
  },
  response: { '~standard': AccountTransferSchema['~standard'] },
})

export const postAccountTransfersAccountTransferIdApproveHandler = defineHandler({
  param: {
    '~standard': type({
      account_transfer_id: type('string').describe(
        'The identifier of the Account Transfer to approve.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccountTransferSchema['~standard'] },
})

export const postAccountTransfersAccountTransferIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      account_transfer_id: type('string').describe(
        'The identifier of the pending Account Transfer to cancel.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccountTransferSchema['~standard'] },
})

export const getAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'entity_id?': type('string').describe(
        'Filter Accounts for those belonging to the specified Entity.',
      ),
      'status?': type("'open' | 'closed'").describe(
        'Filter Accounts for those with the specified status.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccountListSchema['~standard'] },
})

export const postAccountsHandler = defineHandler({
  json: { '~standard': CreateAnAccountParametersSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getAccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').describe('The identifier of the Account to retrieve.'),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const patchAccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').describe('The identifier of the Account to update.'),
    })['~standard'],
  },
  json: { '~standard': UpdateAnAccountParametersSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const postAccountsAccountIdCloseHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').describe('The identifier of the Account to close.'),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getAchPrenotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
    })['~standard'],
  },
  response: { '~standard': AchPrenotificationListSchema['~standard'] },
})

export const postAchPrenotificationsHandler = defineHandler({
  json: { '~standard': CreateAnAchPrenotificationParametersSchema['~standard'] },
  response: { '~standard': AchPrenotificationSchema['~standard'] },
})

export const getAchPrenotificationsAchPrenotificationIdHandler = defineHandler({
  param: {
    '~standard': type({
      ach_prenotification_id: type('string').describe(
        'The identifier of the ACH Prenotification to retrieve.',
      ),
    })['~standard'],
  },
  response: { '~standard': AchPrenotificationSchema['~standard'] },
})

export const getAchTransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter ACH Transfers to those that originated from the specified Account.',
      ),
      'external_account_id?': type('string').describe(
        'Filter ACH Transfers to those made to the specified External Account.',
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
    })['~standard'],
  },
  response: { '~standard': AchTransferListSchema['~standard'] },
})

export const postAchTransfersHandler = defineHandler({
  json: { '~standard': CreateAnAchTransferParametersSchema['~standard'] },
  response: { '~standard': AchTransferSchema['~standard'] },
})

export const getAchTransfersAchTransferIdHandler = defineHandler({
  param: {
    '~standard': type({
      ach_transfer_id: type('string').describe('The identifier of the ACH Transfer.'),
    })['~standard'],
  },
  response: { '~standard': AchTransferSchema['~standard'] },
})

export const postAchTransfersAchTransferIdApproveHandler = defineHandler({
  param: {
    '~standard': type({
      ach_transfer_id: type('string').describe('The identifier of the ACH Transfer to approve.'),
    })['~standard'],
  },
  response: { '~standard': AchTransferSchema['~standard'] },
})

export const postAchTransfersAchTransferIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      ach_transfer_id: type('string').describe(
        'The identifier of the pending ACH Transfer to cancel.',
      ),
    })['~standard'],
  },
  response: { '~standard': AchTransferSchema['~standard'] },
})

export const getCardDisputesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'status.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending_reviewing' | 'accepted' | 'rejected'").array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
    })['~standard'],
  },
  response: { '~standard': CardDisputeListSchema['~standard'] },
})

export const postCardDisputesHandler = defineHandler({
  json: { '~standard': CreateACardDisputeParametersSchema['~standard'] },
  response: { '~standard': CardDisputeSchema['~standard'] },
})

export const getCardDisputesCardDisputeIdHandler = defineHandler({
  param: {
    '~standard': type({
      card_dispute_id: type('string').describe('The identifier of the Card Dispute.'),
    })['~standard'],
  },
  response: { '~standard': CardDisputeSchema['~standard'] },
})

export const getCardProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'status.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending' | 'rejected' | 'active' | 'archived'").array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
    })['~standard'],
  },
  response: { '~standard': CardProfileListSchema['~standard'] },
})

export const postCardProfilesHandler = defineHandler({
  json: { '~standard': CreateACardProfileParametersSchema['~standard'] },
  response: { '~standard': CardProfileSchema['~standard'] },
})

export const getCardProfilesCardProfileIdHandler = defineHandler({
  param: {
    '~standard': type({
      card_profile_id: type('string').describe('The identifier of the Card Profile.'),
    })['~standard'],
  },
  response: { '~standard': CardProfileSchema['~standard'] },
})

export const getCardsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter Cards to ones belonging to the specified Account.',
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
    })['~standard'],
  },
  response: { '~standard': CardListSchema['~standard'] },
})

export const postCardsHandler = defineHandler({
  json: { '~standard': CreateACardParametersSchema['~standard'] },
  response: { '~standard': CardSchema['~standard'] },
})

export const getCardsCardIdHandler = defineHandler({
  param: {
    '~standard': type({ card_id: type('string').describe('The identifier of the Card.') })[
      '~standard'
    ],
  },
  response: { '~standard': CardSchema['~standard'] },
})

export const patchCardsCardIdHandler = defineHandler({
  param: {
    '~standard': type({ card_id: type('string').describe('The card identifier.') })['~standard'],
  },
  json: { '~standard': UpdateACardParametersSchema['~standard'] },
  response: { '~standard': CardSchema['~standard'] },
})

export const getCardsCardIdDetailsHandler = defineHandler({
  param: {
    '~standard': type({
      card_id: type('string').describe('The identifier of the Card to retrieve details for.'),
    })['~standard'],
  },
  response: { '~standard': CardDetailsSchema['~standard'] },
})

export const getCheckDepositsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter Check Deposits to those belonging to the specified Account.',
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
    })['~standard'],
  },
  response: { '~standard': CheckDepositListSchema['~standard'] },
})

export const postCheckDepositsHandler = defineHandler({
  json: { '~standard': CreateACheckDepositParametersSchema['~standard'] },
  response: { '~standard': CheckDepositSchema['~standard'] },
})

export const getCheckDepositsCheckDepositIdHandler = defineHandler({
  param: {
    '~standard': type({
      check_deposit_id: type('string').describe('The identifier of the Check Deposit to retrieve.'),
    })['~standard'],
  },
  response: { '~standard': CheckDepositSchema['~standard'] },
})

export const getCheckTransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter Check Transfers to those that originated from the specified Account.',
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
    })['~standard'],
  },
  response: { '~standard': CheckTransferListSchema['~standard'] },
})

export const postCheckTransfersHandler = defineHandler({
  json: { '~standard': CreateACheckTransferParametersSchema['~standard'] },
  response: { '~standard': CheckTransferSchema['~standard'] },
})

export const getCheckTransfersCheckTransferIdHandler = defineHandler({
  param: {
    '~standard': type({
      check_transfer_id: type('string').describe('The identifier of the Check Transfer.'),
    })['~standard'],
  },
  response: { '~standard': CheckTransferSchema['~standard'] },
})

export const postCheckTransfersCheckTransferIdApproveHandler = defineHandler({
  param: {
    '~standard': type({
      check_transfer_id: type('string').describe(
        'The identifier of the Check Transfer to approve.',
      ),
    })['~standard'],
  },
  response: { '~standard': CheckTransferSchema['~standard'] },
})

export const postCheckTransfersCheckTransferIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      check_transfer_id: type('string').describe(
        'The identifier of the pending Check Transfer to cancel.',
      ),
    })['~standard'],
  },
  response: { '~standard': CheckTransferSchema['~standard'] },
})

export const postCheckTransfersCheckTransferIdStopPaymentHandler = defineHandler({
  param: {
    '~standard': type({
      check_transfer_id: type('string').describe('The identifier of the Check Transfer.'),
    })['~standard'],
  },
  response: { '~standard': CheckTransferSchema['~standard'] },
})

export const getDeclinedTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter Declined Transactions to ones belonging to the specified Account.',
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'route_id?': type('string').describe(
        'Filter Declined Transactions to those belonging to the specified route.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeclinedTransactionListSchema['~standard'] },
})

export const getDeclinedTransactionsDeclinedTransactionIdHandler = defineHandler({
  param: {
    '~standard': type({
      declined_transaction_id: type('string').describe(
        'The identifier of the Declined Transaction.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeclinedTransactionSchema['~standard'] },
})

export const getDigitalWalletTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'card_id?': type('string').describe(
        'Filter Digital Wallet Tokens to ones belonging to the specified Card.',
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
    })['~standard'],
  },
  response: { '~standard': DigitalWalletTokenListSchema['~standard'] },
})

export const getDigitalWalletTokensDigitalWalletTokenIdHandler = defineHandler({
  param: {
    '~standard': type({
      digital_wallet_token_id: type('string').describe(
        'The identifier of the Digital Wallet Token.',
      ),
    })['~standard'],
  },
  response: { '~standard': DigitalWalletTokenSchema['~standard'] },
})

export const getDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'entity_id?': type('string').describe(
        'Filter Documents to ones belonging to the specified Entity.',
      ),
      'category.in?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'form_1099_int'[]")
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentListSchema['~standard'] },
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      document_id: type('string').describe('The identifier of the Document to retrieve.'),
    })['~standard'],
  },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const getEntitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
    })['~standard'],
  },
  response: { '~standard': EntityListSchema['~standard'] },
})

export const postEntitiesHandler = defineHandler({
  json: { '~standard': CreateAnEntityParametersSchema['~standard'] },
  response: { '~standard': EntitySchema['~standard'] },
})

export const getEntitiesEntityIdHandler = defineHandler({
  param: {
    '~standard': type({
      entity_id: type('string').describe('The identifier of the Entity to retrieve.'),
    })['~standard'],
  },
  response: { '~standard': EntitySchema['~standard'] },
})

export const postEntitiesEntityIdSupplementalDocumentsHandler = defineHandler({
  param: {
    '~standard': type({
      entity_id: type('string').describe('The identifier of the Entity to retrieve.'),
    })['~standard'],
  },
  json: { '~standard': CreateASupplementalDocumentForAnEntityParametersSchema['~standard'] },
  response: { '~standard': EntitySchema['~standard'] },
})

export const getEventSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
    })['~standard'],
  },
  response: { '~standard': EventSubscriptionListSchema['~standard'] },
})

export const postEventSubscriptionsHandler = defineHandler({
  json: { '~standard': CreateAnEventSubscriptionParametersSchema['~standard'] },
  response: { '~standard': EventSubscriptionSchema['~standard'] },
})

export const getEventSubscriptionsEventSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      event_subscription_id: type('string').describe('The identifier of the Event Subscription.'),
    })['~standard'],
  },
  response: { '~standard': EventSubscriptionSchema['~standard'] },
})

export const patchEventSubscriptionsEventSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      event_subscription_id: type('string').describe('The identifier of the Event Subscription.'),
    })['~standard'],
  },
  json: { '~standard': UpdateAnEventSubscriptionParametersSchema['~standard'] },
  response: { '~standard': EventSubscriptionSchema['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'category.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      'associated_object_id?': type('string').describe(
        'Filter Events to those belonging to the object with the provided identifier.',
      ),
    })['~standard'],
  },
  response: { '~standard': EventListSchema['~standard'] },
})

export const getEventsEventIdHandler = defineHandler({
  param: {
    '~standard': type({ event_id: type('string').describe('The identifier of the Event.') })[
      '~standard'
    ],
  },
  response: { '~standard': EventSchema['~standard'] },
})

export const getExternalAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'status.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'active' | 'archived'").array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
    })['~standard'],
  },
  response: { '~standard': ExternalAccountListSchema['~standard'] },
})

export const postExternalAccountsHandler = defineHandler({
  json: { '~standard': CreateAnExternalAccountParametersSchema['~standard'] },
  response: { '~standard': ExternalAccountSchema['~standard'] },
})

export const getExternalAccountsExternalAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      external_account_id: type('string').describe('The identifier of the External Account.'),
    })['~standard'],
  },
  response: { '~standard': ExternalAccountSchema['~standard'] },
})

export const patchExternalAccountsExternalAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      external_account_id: type('string').describe('The external account identifier.'),
    })['~standard'],
  },
  json: { '~standard': UpdateAnExternalAccountParametersSchema['~standard'] },
  response: { '~standard': ExternalAccountSchema['~standard'] },
})

export const getFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'purpose.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'check_image_front' | 'check_image_back' | 'form_1099_int' | 'form_ss_4' | 'identity_document' | 'increase_statement' | 'other' | 'trust_formation_document' | 'digital_wallet_artwork' | 'digital_wallet_app_icon' | 'entity_supplemental_document'",
          ).array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
    })['~standard'],
  },
  response: { '~standard': FileListSchema['~standard'] },
})

export const postFilesHandler = defineHandler({
  form: { '~standard': CreateAFileParametersSchema['~standard'] },
  response: { '~standard': FileSchema['~standard'] },
})

export const getFilesFileIdHandler = defineHandler({
  param: {
    '~standard': type({ file_id: type('string').describe('The identifier of the File.') })[
      '~standard'
    ],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getGroupsCurrentHandler = defineHandler({
  response: { '~standard': GroupSchema['~standard'] },
})

export const getInboundAchTransferReturnsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
    })['~standard'],
  },
  response: { '~standard': InboundAchTransferReturnListSchema['~standard'] },
})

export const postInboundAchTransferReturnsHandler = defineHandler({
  json: { '~standard': CreateAnAchReturnParametersSchema['~standard'] },
  response: { '~standard': InboundAchTransferReturnSchema['~standard'] },
})

export const getInboundAchTransferReturnsInboundAchTransferReturnIdHandler = defineHandler({
  param: {
    '~standard': type({
      inbound_ach_transfer_return_id: type('string').describe(
        'The identifier of the Inbound ACH Transfer Return to retrieve.',
      ),
    })['~standard'],
  },
  response: { '~standard': InboundAchTransferReturnSchema['~standard'] },
})

export const getInboundWireDrawdownRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
    })['~standard'],
  },
  response: { '~standard': InboundWireDrawdownRequestListSchema['~standard'] },
})

export const getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdHandler = defineHandler({
  param: {
    '~standard': type({
      inbound_wire_drawdown_request_id: type('string').describe(
        'The identifier of the Inbound Wire Drawdown Request to retrieve.',
      ),
    })['~standard'],
  },
  response: { '~standard': InboundWireDrawdownRequestSchema['~standard'] },
})

export const getLimitsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'model_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The model to retrieve limits for.'),
      'status?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The status to retrieve limits for.'),
    })['~standard'],
  },
  response: { '~standard': LimitListSchema['~standard'] },
})

export const postLimitsHandler = defineHandler({
  json: { '~standard': CreateALimitParametersSchema['~standard'] },
  response: { '~standard': LimitSchema['~standard'] },
})

export const getLimitsLimitIdHandler = defineHandler({
  param: {
    '~standard': type({
      limit_id: type('string').describe('The identifier of the Limit to retrieve.'),
    })['~standard'],
  },
  response: { '~standard': LimitSchema['~standard'] },
})

export const patchLimitsLimitIdHandler = defineHandler({
  param: {
    '~standard': type({ limit_id: type('string').describe('The limit to update.') })['~standard'],
  },
  json: { '~standard': UpdateALimitParametersSchema['~standard'] },
  response: { '~standard': LimitSchema['~standard'] },
})

export const getOauthConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
    })['~standard'],
  },
  response: { '~standard': OauthConnectionListSchema['~standard'] },
})

export const getOauthConnectionsOauthConnectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      oauth_connection_id: type('string').describe('The identifier of the OAuth Connection.'),
    })['~standard'],
  },
  response: { '~standard': OauthConnectionSchema['~standard'] },
})

export const getPendingTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter pending transactions to those belonging to the specified Account.',
      ),
      'route_id?': type('string').describe(
        'Filter pending transactions to those belonging to the specified Route.',
      ),
      'source_id?': type('string').describe(
        'Filter pending transactions to those caused by the specified source.',
      ),
      'status.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending' | 'complete'").array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
    })['~standard'],
  },
  response: { '~standard': PendingTransactionListSchema['~standard'] },
})

export const getPendingTransactionsPendingTransactionIdHandler = defineHandler({
  param: {
    '~standard': type({
      pending_transaction_id: type('string').describe('The identifier of the Pending Transaction.'),
    })['~standard'],
  },
  response: { '~standard': PendingTransactionSchema['~standard'] },
})

export const getRealTimeDecisionsRealTimeDecisionIdHandler = defineHandler({
  param: {
    '~standard': type({
      real_time_decision_id: type('string').describe('The identifier of the Real-Time Decision.'),
    })['~standard'],
  },
  response: { '~standard': RealTimeDecisionSchema['~standard'] },
})

export const postRealTimeDecisionsRealTimeDecisionIdActionHandler = defineHandler({
  param: {
    '~standard': type({
      real_time_decision_id: type('string').describe('The identifier of the Real-Time Decision.'),
    })['~standard'],
  },
  json: { '~standard': ActionARealTimeDecisionParametersSchema['~standard'] },
  response: { '~standard': RealTimeDecisionSchema['~standard'] },
})

export const getRoutingNumbersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      routing_number: type('string')
        .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
        .describe('Filter financial institutions by routing number.'),
    })['~standard'],
  },
  response: { '~standard': RoutingNumberListSchema['~standard'] },
})

export const postSimulationsAccountStatementsHandler = defineHandler({
  json: { '~standard': SimulateAnAccountStatementBeingCreatedParametersSchema['~standard'] },
  response: { '~standard': AccountStatementSchema['~standard'] },
})

export const postSimulationsAccountTransfersAccountTransferIdCompleteHandler = defineHandler({
  param: {
    '~standard': type({
      account_transfer_id: type('string').describe(
        'The identifier of the Account Transfer you wish to complete.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccountTransferSchema['~standard'] },
})

export const postSimulationsAchTransfersAchTransferIdReturnHandler = defineHandler({
  param: {
    '~standard': type({
      ach_transfer_id: type('string').describe(
        'The identifier of the ACH Transfer you wish to return.',
      ),
    })['~standard'],
  },
  json: { '~standard': ReturnASandboxAchTransferParametersSchema['~standard'] },
  response: { '~standard': AchTransferSchema['~standard'] },
})

export const postSimulationsAchTransfersAchTransferIdSubmitHandler = defineHandler({
  param: {
    '~standard': type({
      ach_transfer_id: type('string').describe(
        'The identifier of the ACH Transfer you wish to submit.',
      ),
    })['~standard'],
  },
  response: { '~standard': AchTransferSchema['~standard'] },
})

export const postSimulationsCardAuthorizationsHandler = defineHandler({
  json: { '~standard': SimulateAnAuthorizationOnACardParametersSchema['~standard'] },
  response: { '~standard': InboundCardAuthorizationSimulationResultSchema['~standard'] },
})

export const postSimulationsCardDisputesCardDisputeIdActionHandler = defineHandler({
  param: {
    '~standard': type({
      card_dispute_id: type('string').describe('The dispute you would like to action.'),
    })['~standard'],
  },
  json: { '~standard': SimulatesAdvancingTheStateOfACardDisputeParametersSchema['~standard'] },
  response: { '~standard': CardDisputeSchema['~standard'] },
})

export const postSimulationsCardRefundsHandler = defineHandler({
  json: { '~standard': SimulateARefundOnACardParametersSchema['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const postSimulationsCardSettlementsHandler = defineHandler({
  json: { '~standard': SimulateSettlingACardAuthorizationParametersSchema['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const postSimulationsCheckDepositsCheckDepositIdRejectHandler = defineHandler({
  param: {
    '~standard': type({
      check_deposit_id: type('string').describe(
        'The identifier of the Check Deposit you wish to reject.',
      ),
    })['~standard'],
  },
  response: { '~standard': CheckDepositSchema['~standard'] },
})

export const postSimulationsCheckDepositsCheckDepositIdReturnHandler = defineHandler({
  param: {
    '~standard': type({
      check_deposit_id: type('string').describe(
        'The identifier of the Check Deposit you wish to return.',
      ),
    })['~standard'],
  },
  response: { '~standard': CheckDepositSchema['~standard'] },
})

export const postSimulationsCheckDepositsCheckDepositIdSubmitHandler = defineHandler({
  param: {
    '~standard': type({
      check_deposit_id: type('string').describe(
        'The identifier of the Check Deposit you wish to submit.',
      ),
    })['~standard'],
  },
  response: { '~standard': CheckDepositSchema['~standard'] },
})

export const postSimulationsCheckTransfersCheckTransferIdDepositHandler = defineHandler({
  param: {
    '~standard': type({
      check_transfer_id: type('string').describe(
        'The identifier of the Check Transfer you wish to mark deposited.',
      ),
    })['~standard'],
  },
  response: { '~standard': CheckTransferSchema['~standard'] },
})

export const postSimulationsCheckTransfersCheckTransferIdMailHandler = defineHandler({
  param: {
    '~standard': type({
      check_transfer_id: type('string').describe(
        'The identifier of the Check Transfer you wish to mail.',
      ),
    })['~standard'],
  },
  response: { '~standard': CheckTransferSchema['~standard'] },
})

export const postSimulationsDigitalWalletTokenRequestsHandler = defineHandler({
  json: { '~standard': SimulateDigitalWalletProvisioningForACardParametersSchema['~standard'] },
  response: { '~standard': InboundDigitalWalletTokenRequestSimulationResultSchema['~standard'] },
})

export const postSimulationsDocumentsHandler = defineHandler({
  json: { '~standard': SimulateATaxDocumentBeingCreatedParametersSchema['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const postSimulationsInboundAchTransfersHandler = defineHandler({
  json: { '~standard': SimulateAnAchTransferToYourAccountParametersSchema['~standard'] },
  response: { '~standard': InboundAchTransferSimulationResultSchema['~standard'] },
})

export const postSimulationsInboundRealTimePaymentsTransfersHandler = defineHandler({
  json: {
    '~standard': SimulateARealTimePaymentsTransferToYourAccountParametersSchema['~standard'],
  },
  response: { '~standard': InboundRealTimePaymentsTransferSimulationResultSchema['~standard'] },
})

export const postSimulationsInboundWireDrawdownRequestsHandler = defineHandler({
  json: {
    '~standard': SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema['~standard'],
  },
  response: { '~standard': InboundWireDrawdownRequestSchema['~standard'] },
})

export const postSimulationsInboundWireTransfersHandler = defineHandler({
  json: { '~standard': SimulateAWireTransferToYourAccountParametersSchema['~standard'] },
  response: { '~standard': InboundWireTransferSimulationResultSchema['~standard'] },
})

export const postSimulationsWireTransfersWireTransferIdReverseHandler = defineHandler({
  param: {
    '~standard': type({
      wire_transfer_id: type('string').describe(
        'The identifier of the Wire Transfer you wish to reverse.',
      ),
    })['~standard'],
  },
  response: { '~standard': WireTransferSchema['~standard'] },
})

export const postSimulationsWireTransfersWireTransferIdSubmitHandler = defineHandler({
  param: {
    '~standard': type({
      wire_transfer_id: type('string').describe(
        'The identifier of the Wire Transfer you wish to submit.',
      ),
    })['~standard'],
  },
  response: { '~standard': WireTransferSchema['~standard'] },
})

export const getTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter Transactions for those belonging to the specified Account.',
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'category.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
      'route_id?': type('string').describe(
        'Filter Transactions for those belonging to the specified route.',
      ),
    })['~standard'],
  },
  response: { '~standard': TransactionListSchema['~standard'] },
})

export const getTransactionsTransactionIdHandler = defineHandler({
  param: {
    '~standard': type({
      transaction_id: type('string').describe('The identifier of the Transaction to retrieve.'),
    })['~standard'],
  },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const getWireDrawdownRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
    })['~standard'],
  },
  response: { '~standard': WireDrawdownRequestListSchema['~standard'] },
})

export const postWireDrawdownRequestsHandler = defineHandler({
  json: { '~standard': CreateAWireDrawdownRequestParametersSchema['~standard'] },
  response: { '~standard': WireDrawdownRequestSchema['~standard'] },
})

export const getWireDrawdownRequestsWireDrawdownRequestIdHandler = defineHandler({
  param: {
    '~standard': type({
      wire_drawdown_request_id: type('string').describe(
        'The identifier of the Wire Drawdown Request to retrieve.',
      ),
    })['~standard'],
  },
  response: { '~standard': WireDrawdownRequestSchema['~standard'] },
})

export const getWireTransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter Wire Transfers to those belonging to the specified Account.',
      ),
      'external_account_id?': type('string').describe(
        'Filter Wire Transfers to those made to the specified External Account.',
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
    })['~standard'],
  },
  response: { '~standard': WireTransferListSchema['~standard'] },
})

export const postWireTransfersHandler = defineHandler({
  json: { '~standard': CreateAWireTransferParametersSchema['~standard'] },
  response: { '~standard': WireTransferSchema['~standard'] },
})

export const getWireTransfersWireTransferIdHandler = defineHandler({
  param: {
    '~standard': type({
      wire_transfer_id: type('string').describe('The identifier of the Wire Transfer.'),
    })['~standard'],
  },
  response: { '~standard': WireTransferSchema['~standard'] },
})

export const postWireTransfersWireTransferIdApproveHandler = defineHandler({
  param: {
    '~standard': type({
      wire_transfer_id: type('string').describe('The identifier of the Wire Transfer to approve.'),
    })['~standard'],
  },
  response: { '~standard': WireTransferSchema['~standard'] },
})

export const postWireTransfersWireTransferIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      wire_transfer_id: type('string').describe(
        'The identifier of the pending Wire Transfer to cancel.',
      ),
    })['~standard'],
  },
  response: { '~standard': WireTransferSchema['~standard'] },
})
