import { t, type UnwrapSchema } from 'elysia'
import {
  CreditNoteSchema,
  DownloadSchema,
  EmailLogSchema,
  InvoiceSchema,
  TransactionSchema,
} from '../../components/schemas'

export const CreditNotesModel = {
  record_refund_for_a_credit_noteParams: t.Object({ 'credit-note-id': t.String() }),
  record_refund_for_a_credit_noteHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  record_refund_for_a_credit_noteBody: t.Object(
    {
      refund_reason_code: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description:
            'Reason code for the refund. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Credit Notes \\> Refund Credit Note**.\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n',
          deprecated: false,
        }),
      ),
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description: 'Remarks, if any, on the refund.\n',
          deprecated: false,
        }),
      ),
      transaction: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                maxLength: 40,
                example: null,
                description: 'The payment transaction ID.\n',
                deprecated: false,
              }),
            ),
            amount: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: null,
                description:
                  'The amount to be recorded as refunded. If not specified, the entire [refundable amount](/docs/api/credit_notes/credit_note-object#amount_available)\nfor this `credit_note`\nis assumed.\n',
                deprecated: false,
              }),
            ),
            payment_method: t.UnionEnum(
              ['cash', 'check', 'chargeback', 'bank_transfer', 'other', 'custom'],
              {
                example: null,
                description:
                  'The payment method of this transaction\n\n* cash - Cash\n* other - Payment Methods other than the above types\n* custom - Custom\n* check - Check\n* bank_transfer - Bank Transfer\n* chargeback -\n  Only applicable for a transaction of [type](/docs/api/transactions/transaction-object#type)\n  = `refund`.\n  This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process)\n  occurs. You can also set this explicitly when [recording a refund](/docs/api/transactions/record-an-offline-refund)\n  .\n',
                deprecated: false,
                default: undefined,
              },
            ),
            reference_number: t.Optional(
              t.String({
                maxLength: 100,
                example: null,
                description:
                  'The reference number for this transaction. For example, the check number when [payment_method](/docs/api/transactions/transaction-object#payment_method)\n= `check`\n.\n',
                deprecated: false,
              }),
            ),
            custom_payment_method_id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'Identifier of the custom payment method of this transaction.\n',
                deprecated: false,
              }),
            ),
            date: t.Integer({
              format: 'unix-time',
              maximum: 9007199254740991,
              example: null,
              description: 'Indicates when this transaction occurred.\n',
              deprecated: false,
            }),
          },
          { example: null, description: 'Parameters for transaction\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  record_refund_for_a_credit_noteResponse200: t.Object(
    { credit_note: CreditNoteSchema, transaction: t.Optional(TransactionSchema) },
    { example: null },
  ),
  import_credit_noteHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  import_credit_noteBody: t.Object(
    {
      id: t.String({
        maxLength: 50,
        example: null,
        description:
          'The unique identifier for the credit note (credit note number).  \n**Constraints**\n\n* Must not conflict with existing credit note numbers in your Chargebee Billing site.\n* Must not conflict with future credit note numbers that your Chargebee Billing site may [generate](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/invoice-numbering).\n',
        deprecated: false,
      }),
      customer_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'The unique identifier of the customer for whom the credit note is created.  \n**Required if**\n\n* `subscription_id` is not provided.  \n**Constraints**\n\n* Must match the [customer](/docs/api/invoices/invoice-object#invoice_customer_id) of the `reference_invoice_id`.\n',
          deprecated: false,
        }),
      ),
      subscription_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'The unique identifier of the subscription for which this credit note is created.  \n**Required if**\n\n* `customer_id` is not provided.  \n**Constraints**\n\n* Must match the [subscription](/docs/api/invoices/invoice-object#invoice_subscription_id) of the `reference_invoice_id`.\n* Must not be provided if `line_items[subscription_id][]` is provided.\n',
          deprecated: false,
        }),
      ),
      reference_invoice_id: t.String({
        maxLength: 50,
        example: null,
        description:
          'The unique identifier of the invoice against which this credit note is issued. The invoice must already exist in your Chargebee Billing site.\n',
        deprecated: false,
      }),
      type: t.UnionEnum(['adjustment', 'refundable', 'store'], {
        example: null,
        description:
          'The credit note type. Determines how the credit note can be used. [Learn more](/docs/api/credit_notes/credit-note-object#credit_note_types) about credit note types.\n\n* refundable - Refundable credit note.\n* store -\n  Store credit note.  \n  **Constraints**\n\n  * The `type` value `store` is not supported for this API operation.\n* adjustment - Adjustment credit note.\n',
        deprecated: false,
        default: undefined,
      }),
      currency_code: t.Optional(
        t.String({
          maxLength: 3,
          example: null,
          description:
            'The currency code ([ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) format) for the credit note.  \n**Required if**\n\n* [Multi-currency pricing](https://www.chargebee.com/docs/billing/2.0/site-configuration/multi-currency-pricing) is enabled for the site and `customer_id` is provided.\n',
          deprecated: false,
        }),
      ),
      create_reason_code: t.String({
        maxLength: 100,
        example: null,
        description:
          'The [reason code](https://www.chargebee.com/docs/billing/2.0/site-configuration/reason-codes#managing-reason-codes-for-credit-notes) for creating the credit note.  \n**Required if**\n\n* Reason codes are mandatory in Chargebee Billing.  \n**Constraints**\n\n* Must be a valid and enabled reason code from the list configured in Chargebee Billing.\n* The reason code can also be from **Refund Credit Note** reason codes.\n* The codes are case-sensitive.\n',
        deprecated: false,
      }),
      date: t.Integer({
        format: 'unix-time',
        maximum: 9007199254740991,
        example: null,
        description:
          'The date when the credit note was issued.  \n**Constraints**\n\n* Must be a date in the past.\n* Must be after the [`date`](/docs/api/invoices/invoice-object#invoice_date) of the reference invoice.\n',
        deprecated: false,
      }),
      customer_notes: t.Optional(t.String({ maxLength: 2000, example: null, deprecated: false })),
      status: t.Optional(
        t.UnionEnum(['adjusted', 'refunded', 'refund_due', 'voided'], {
          example: null,
          description:
            'The status of the credit note. Determines the current state of the credit note and how it can be used.  \n**Default value**\n\n* `adjusted` if `type` is `adjustment`.\n* if `type` is `refundable`:\n  * `refunded` if the credit note `total` is equal to the sum of `linked_refunds[amount][]` plus the sum of `allocations[allocated_amount][]`.\n  * `refund_due` otherwise.\n\n* refund_due -\n  The credits are yet to be used or have been partially used.  \n  **Constraints**\n\n  * Must only be set when `type` is `refundable`.\n  * The credit note `total` must be greater than the sum of `linked_refunds[amount][]` plus the sum of `allocations[allocated_amount][]`.\n* refunded -\n  The entire credit note amount has been used (either allocated to invoices or refunded).  \n  **Constraints**\n\n  * Must only be set when `type` is `refundable`.\n  * Requires `linked_refunds[]` and/or `allocations[]` to be provided.\n  * The sum of `linked_refunds[amount][]` plus the sum of `allocations[allocated_amount][]` must equal the credit note `total`.\n* voided -\n  The credit note has been cancelled.  \n  **Constraints**\n\n  * `linked_refunds[]` and `allocations[]` must not be provided when `status` is `voided`.\n* adjusted -\n  The credit note has been adjusted against an invoice.  \n  **Constraints**\n\n  * Must only be set when `type` is `adjustment`.\n  * Requires `allocations[]` to be provided and `linked_refunds[]` must not be provided.\n',
          deprecated: false,
          default: undefined,
        }),
      ),
      total: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: null,
          description:
            "The total amount of the credit note.  \n**Constraints**\n\n* For refundable credit notes (`type` = `refundable`), this must be less than or equal to the reference invoice's [refundable amount](/docs/api/invoices/invoice-object#refundable-amount).\n* For adjustment credit notes (`type` = `adjustment`), this must be less than or equal to the reference invoice's [`amount_to_collect`](/docs/api/invoices/invoice-object#invoice_amount_to_collect).\n",
          default: 0,
          deprecated: false,
        }),
      ),
      refunded_at: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          description:
            'The timestamp when this credit note was fully used (refunded or allocated). This field is automatically set when the credit note `status` becomes `refunded` or `adjusted`.\n',
          deprecated: false,
        }),
      ),
      voided_at: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          description:
            'The timestamp indicating when this credit note was voided.  \n**Constraints**\n\n* `status` must be `voided`.  \n**Default value**\n\n* The credit note `date`.\n',
          deprecated: false,
        }),
      ),
      sub_total: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: null,
          description:
            'The credit note sub-total (total before round-off, fractional correction, and taxes).\n',
          deprecated: false,
        }),
      ),
      round_off_amount: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: -99,
          maximum: 99,
          example: null,
          description:
            'The rounded-off amount for the credit note. For example, if the credit note amount is $99.99 and it is rounded off to $100.00, then $0.01 is the `round_off_amount`.  \n**Constraints**\n\n* Not supported for zero-decimal [currencies](/docs/api/currencies).\n',
          deprecated: false,
        }),
      ),
      fractional_correction: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: -50000,
          maximum: 50000,
          example: null,
          description: 'Indicates the fractional correction amount.\n',
          deprecated: false,
        }),
      ),
      vat_number_prefix: t.Optional(
        t.String({
          maxLength: 10,
          example: null,
          description:
            "An overridden value for the first two characters of the [full VAT number](https://en.wikipedia.org/wiki/VAT_identification_number).\nOnly applicable specifically for customers with [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`\n(which is **United Kingdom - Northern Ireland**\n).\n\nWhen you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, you have the option of setting [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`.\nThat's the code for **United Kingdom - Northern Ireland** .\nThe first two characters of the VAT number in such a case is\n`XI`\nby default. However, if the VAT number was registered in UK, the value should be `GB`.\nSet\n`vat_number_prefix`\nto `GB`\nfor such cases.\n",
          deprecated: false,
        }),
      ),
      line_items: t.Optional(
        t.Object(
          {
            reference_line_item_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description:
                  'The unique identifier of the [line item](/docs/api/invoices/invoice-object#invoice_line_items) from the reference invoice that this credit note line item reverses.  \n**Constraints**\n\n* If **Validate credit note lines against invoice** is enabled, the [`line_item.id`](/docs/api/invoices/invoice-object#invoice_line_items) must exist in the reference invoice. [Contact Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this feature.\n',
              }),
            ),
            id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description: 'The unique identifier for this line item.\n',
              }),
            ),
            date_from: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'unix-time',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'Start date of this line item.\n' },
              ),
            ),
            date_to: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'unix-time',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'End date of this line item.\n' },
              ),
            ),
            subscription_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  "The unique identifier of the subscription this line item belongs to.  \n**Constraints**\n\n* Must not be provided if `subscription_id` is provided.\n* The subscription's [customer](/docs/api/subscriptions/subscription-object#subscription_customer_id) must match the [customer](/docs/api/invoices/invoice-object#invoice_customer_id) of the reference invoice.\n",
              }),
            ),
            description: t.ArrayQuery(
              t.String({ maxLength: 250, example: null, deprecated: false }),
              { example: null, description: 'Description for this line item\n' },
            ),
            unit_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The unit amount of the line item.  \n**Required if**\n\n* Pricing model for the line item is `flat_fee`, `per_unit`, or `volume`.  \n**Constraints**\n\n* If **Validate credit note lines against invoice** is enabled, the amount must not exceed the `unit_amount` of the [line item](/docs/api/invoices/invoice-object#invoice_line_items) in the reference invoice. [Contact Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this feature.\n',
                },
              ),
            ),
            quantity: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  example: null,
                  default: 1,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The quantity of the line item.  \n**Required if**\n\n* Pricing model for the line item is `per_unit` or `volume`.  \n**Constraints**\n\n* If **Validate credit note lines against invoice** is enabled, the quantity must not exceed the quantity of the [line item](/docs/api/invoices/invoice-object#invoice_line_items) in the reference invoice. [Contact Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this feature.\n',
                },
              ),
            ),
            amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The total amount of this line item.  \n**Required if**\n\n* Pricing model for the line item is `stairstep` or `tiered`.\n* `line_items[unit_amount]` is not provided.  \n**Constraints**\n\n* Must be consistent with `line_items[unit_amount]` and `line_items[quantity]`, when both are provided.\n* If **Validate credit note lines against invoice** is enabled, the amount must not exceed the `amount` of the [line item](/docs/api/invoices/invoice-object#invoice_line_items) in the reference invoice. [Contact Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this feature.\n',
                },
              ),
            ),
            unit_amount_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 39, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the unit amount of the `line_item`.\nThe value is in major units of the currency. Returned when the `line_item`\nis quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            quantity_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 33, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the quantity of this line_item. Returned when the `line_item`\nis quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            amount_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 39, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the amount for the `line_item`\n, in major units of the currency. Typically equals to `unit_amount_in_decimal`\nx `quantity_in_decimal`.\nReturned when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            entity_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['adhoc', 'plan_item_price', 'addon_item_price', 'charge_item_price'], {
                  example: null,
                  description:
                    "Specifies the modelled entity this line item is based on.\n\n* plan_item_price - Indicates that this line item is based on plan Item Price\n* addon_item_price - Indicates that this line item is based on addon Item Price\n* charge_item_price - Indicates that this line item is based on charge Item Price\n* adhoc - Indicates that this lineitem is not modelled. i.e created adhoc. So the 'entity_id' attribute will be null in this case\n",
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            entity_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  "The identifier of the modelled entity this line item is based on. Will be null for 'adhoc' entity type\n",
              }),
            ),
            item_level_discount1_entity_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description: 'First item level discount entity id\n',
              }),
            ),
            item_level_discount1_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'First item level discount amount\n' },
              ),
            ),
            item_level_discount2_entity_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description: 'Second item level discount entity id\n',
              }),
            ),
            item_level_discount2_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'Second item level discount amount\n' },
              ),
            ),
            tax1_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'First tax name.  \n**Required if**\n\n* `line_items[tax1_amount]` is provided.  \n**Constraints**\n\n* Must match one of `taxes[name]`.\n',
              }),
            ),
            tax1_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'First tax amount.  \n**Required if**\n\n* `line_items[tax1_name]` is provided.\n',
                },
              ),
            ),
            tax2_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'Second tax name.  \n**Required if**\n\n* `line_items[tax2_amount]` is provided.  \n**Constraints**\n\n* Must match one of `taxes[name]`.\n',
              }),
            ),
            tax2_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Second tax amount.  \n**Required if**\n\n* `line_items[tax2_name]` is provided.\n',
                },
              ),
            ),
            tax3_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'Third tax name.  \n**Required if**\n\n* `line_items[tax3_amount]` is provided.  \n**Constraints**\n\n* Must match one of `taxes[name]`.\n',
              }),
            ),
            tax3_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Third tax amount.  \n**Required if**\n\n* `line_items[tax3_name]` is provided.\n',
                },
              ),
            ),
            tax4_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'Fourth tax name.  \n**Required if**\n\n* `line_items[tax4_amount]` is provided.  \n**Constraints**\n\n* Must match one of `taxes[name]`.\n',
              }),
            ),
            tax4_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Fourth tax amount.  \n**Required if**\n\n* `line_items[tax4_name]` is provided.\n',
                },
              ),
            ),
            tax5_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'Fifth tax name.  \n**Required if**\n\n* `line_items[tax5_amount]` is provided.  \n**Constraints**\n\n* Must match one of `taxes[name]`.\n',
              }),
            ),
            tax5_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Fifth tax amount.  \n**Required if**\n\n* `line_items[tax5_name]` is provided.\n',
                },
              ),
            ),
            tax6_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'Sixth tax name.  \n**Required if**\n\n* `line_items[tax6_amount]` is provided.  \n**Constraints**\n\n* Must match one of `taxes[name]`.\n',
              }),
            ),
            tax6_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Sixth tax amount.  \n**Required if**\n\n* `line_items[tax6_name]` is provided.\n',
                },
              ),
            ),
            tax7_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'Seventh tax name.  \n**Required if**\n\n* `line_items[tax7_amount]` is provided.  \n**Constraints**\n\n* Must match one of `taxes[name]`.\n',
              }),
            ),
            tax7_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Seventh tax amount.  \n**Required if**\n\n* `line_items[tax7_name]` is provided.\n',
                },
              ),
            ),
            tax8_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'Eighth tax name.  \n**Required if**\n\n* `line_items[tax8_amount]` is provided.  \n**Constraints**\n\n* Must match one of `taxes[name]`.\n',
              }),
            ),
            tax8_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Eighth tax amount.  \n**Required if**\n\n* `line_items[tax8_name]` is provided.\n',
                },
              ),
            ),
            tax9_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'Ninth tax name.  \n**Required if**\n\n* `line_items[tax9_amount]` is provided.  \n**Constraints**\n\n* Must match one of `taxes[name]`.\n',
              }),
            ),
            tax9_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Ninth tax amount.  \n**Required if**\n\n* `line_items[tax9_name]` is provided.\n',
                },
              ),
            ),
            tax10_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'Tenth tax name.  \n**Required if**\n\n* `line_items[tax10_amount]` is provided.  \n**Constraints**\n\n* Must match one of `taxes[name]`.\n',
              }),
            ),
            tax10_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Tenth tax amount.  \n**Required if**\n\n* `line_items[tax10_name]` is provided.\n',
                },
              ),
            ),
            is_partial_tax_applied: t.Optional(
              t.ArrayQuery(t.BooleanString({ example: null, deprecated: false }), {
                example: null,
                description:
                  'Indicates whether tax is applied only to a portion of the line item amount.  \n**Constraints**\n\n* Must not be provided when the line item has no taxes.\n',
              }),
            ),
            taxable_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The portion of the line item amount, in cents, that is taxable.\nChargebee stores this amount with the imported credit note.  \n**Required if**\n\n* `line_items[is_partial_tax_applied]` is `true`.  \n**Constraints**\n\n* Must not be provided when the line item has no taxes.\n',
                },
              ),
            ),
            proration_mode: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['reset', 'delta', 'service_period_revision', 'adjusted_term'], {
                  example: null,
                  description: 'Proration mode for the line item.\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
          },
          {
            example: null,
            description: 'Parameters for line items. At least one line item is required.\n',
            deprecated: false,
          },
        ),
      ),
      line_item_tiers: t.Optional(
        t.Object(
          {
            line_item_id: t.ArrayQuery(
              t.String({ maxLength: 40, example: null, deprecated: false }),
              {
                example: null,
                description: 'The unique identifier of the line item this tier belongs to.\n',
              },
            ),
            starting_unit: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 0,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description: 'The lower limit of a range of units for the tier\n',
                },
              ),
            ),
            ending_unit: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The upper limit of the unit range for this tier. Not applicable for the highest tier.\n',
                },
              ),
            ),
            quantity_used: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 0,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description: 'The number of units purchased within this tier range.\n',
                },
              ),
            ),
            unit_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The price of the tier if the charge model is a `stairtstep`\npricing , or the price of each unit in the tier if the charge model is `tiered`\n/`volume`\npricing.\n',
                },
              ),
            ),
            starting_unit_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 33, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the `line_items.pricing_model`\nis `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            ending_unit_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 33, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the `line_items.pricing_model`\nis `tiered`\n, `volume`\nor stairstep and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            quantity_used_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 33, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the quantity purchased from this tier. Returned when the `line_item`\nis quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            unit_amount_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for `line_item`.\nThe value is in major units of the currency. Returned when the `line_item`\nis quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
          },
          {
            example: null,
            description:
              'Parameters for line item tiers. Used to specify tiered pricing details for line items with `tiered`, `volume`, or `stairstep` pricing models.\n',
            deprecated: false,
          },
        ),
      ),
      discounts: t.Optional(
        t.Object(
          {
            line_item_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description:
                  'The unique identifier of the line item that this deduction is for. This must match the `line_items[id]` of the line item to which the discount is applied.  \n**Required if**\n\n* `discounts[entity_type]` is `item_level_coupon` or `item_level_discount`.  \n**Constraints**\n\n* The line item must have an `id` specified (i.e., `line_items[id]` must be provided for the line item).\n',
              }),
            ),
            entity_type: t.ArrayQuery(
              t.UnionEnum(
                [
                  'item_level_coupon',
                  'document_level_coupon',
                  'promotional_credits',
                  'item_level_discount',
                  'document_level_discount',
                ],
                {
                  example: null,
                  description:
                    "The type of deduction and the amount to which it is applied. Determines whether the discount is applied at the document level or item level, and whether it's a coupon, discount, or promotional credit.\n\n* document_level_coupon -\n  The deduction is due to a [coupon](/docs/api/coupons) applied at the document level.  \n  **Constraints**\n\n  * Requires `discounts[entity_id]` to be provided to identify the coupon.\n* item_level_coupon -\n  The deduction is due to a [coupon](/docs/api/coupons) applied at the line item level.  \n  **Constraints**\n\n  * `discounts[line_item_id]` is required and must match the `line_items[id]` of the line item.\n  * Requires `discounts[entity_id]` to be provided to identify the coupon.\n* item_level_discount -\n  The deduction is due to a [discount](/docs/api/discounts) applied at the line item level.  \n  **Constraints**\n\n  * `discounts[line_item_id]` is required and must match the `line_items[id]` of the line item.\n  * `discounts[entity_id]` must not be provided.\n* promotional_credits -\n  The deduction is due to a [promotional credit](/docs/api/promotional_credits) applied.  \n  **Constraints**\n\n  * Only one promotional credit discount entry is allowed per credit note.\n  * `discounts[entity_id]` must not be provided.\n* document_level_discount -\n  The deduction is due to a [discount](/docs/api/discounts) applied at the document level.  \n  **Constraints**\n\n  * `discounts[entity_id]` must not be provided.\n",
                  deprecated: false,
                  default: undefined,
                },
              ),
              { example: null },
            ),
            entity_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  'The unique identifier of the [coupon](/docs/api/coupons).  \n**Required if**\n\n* `discounts[entity_type]` is `item_level_coupon` or `document_level_coupon`.  \n**Constraints**\n\n* Must not be provided when `discounts[entity_type]` is `document_level_discount` or `item_level_discount`.\n* For `item_level_coupon`, the coupon must be applicable to the plan or addon associated with the line item.\n* For `document_level_coupon`, the coupon must have `apply_on` set to `invoice_amount`.\n',
              }),
            ),
            description: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 250, example: null, deprecated: false }), {
                example: null,
                description: 'Description for this deduction.\n',
              }),
            ),
            amount: t.ArrayQuery(
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: null,
                deprecated: false,
              }),
              {
                example: null,
                description:
                  'The amount deducted. The format of this value depends on the [kind of currency](/docs/api/currencies)\n.\n',
              },
            ),
          },
          {
            example: null,
            description:
              'Parameters for discounts. Used to specify discounts, coupons, or promotional credits applied to the credit note at the document level or item level.\n',
            deprecated: false,
          },
        ),
      ),
      taxes: t.Optional(
        t.Object(
          {
            name: t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
              example: null,
              description:
                'The name of the tax applied.  \n**Constraints**\n\n* Must match at least one `line_items[tax*_name]`.\n',
            }),
            rate: t.ArrayQuery(
              t.Numeric({
                format: 'double',
                minimum: 0,
                maximum: 100,
                example: null,
                default: 0,
                deprecated: false,
              }),
              {
                example: null,
                description:
                  'The rate of tax.  \n**Note**\n\n* This parameter is only used to disambiguate between multiple taxes with the same `name` and other tax metadata. It is not used to calculate or validate the tax amount.\n',
              },
            ),
            amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The total tax amount for this credit note.  \n**Constraints**\n\n* Must match the sum of the line-level tax amounts (`line_items[tax*_amount][]`) for the given combination of `name`, `rate`, `juris_type`, `juris_name`, and `juris_code`.\n',
                },
              ),
            ),
            description: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Description of tax\n',
              }),
            ),
            juris_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(
                  [
                    'country',
                    'federal',
                    'state',
                    'county',
                    'city',
                    'special',
                    'unincorporated',
                    'other',
                  ],
                  {
                    example: null,
                    description:
                      'The type of tax jurisdiction\n\n* country - The tax jurisdiction is a country\n* special - Special tax jurisdiction.\n* county - The tax jurisdiction is a county\n* state - The tax jurisdiction is a state\n* city - The tax jurisdiction is a city\n* other - Jurisdictions other than the ones listed above.\n* unincorporated - Combined tax of state and county.\n* federal - The tax jurisdiction is a federal\n',
                    default: 'other',
                    deprecated: false,
                  },
                ),
                { example: null },
              ),
            ),
            juris_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 250, example: null, deprecated: false }), {
                example: null,
                description: 'The name of the tax jurisdiction\n',
              }),
            ),
            juris_code: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 250, example: null, deprecated: false }), {
                example: null,
                description: 'The tax jurisdiction code\n',
              }),
            ),
          },
          {
            example: null,
            description:
              'Parameters for document-level taxes. Used to specify tax information at the credit note level.  \n**Prerequisite**\n\n* `taxes[]` must not be provided if the reference invoice has **all** line items exempted from tax for any one of the following reasons: `customer_exempt`, `reverse_charge`, or `export` (i.e. if all [`line_items[].tax_exempt_reason`](/docs/api/invoices/invoice-object#invoice_line_items) on the reference invoice are set to `customer_exempt`, `reverse_charge`, or `export`).\n',
            deprecated: false,
          },
        ),
      ),
      allocations: t.Optional(
        t.Object(
          {
            invoice_id: t.ArrayQuery(
              t.String({ maxLength: 50, example: null, deprecated: false }),
              {
                example: null,
                description:
                  'The unique identifier of the invoice to which this credit note amount is allocated. The invoice must already exist in Chargebee.\n',
              },
            ),
            allocated_amount: t.ArrayQuery(
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: null,
                deprecated: false,
              }),
              {
                example: null,
                description:
                  'The amount allocated from this credit note to the specified invoice.  \n**Constraints**\n\n* The sum of `allocated_amount[]` plus the sum of `linked_refunds[amount][]` must not exceed the `total`.\n',
              },
            ),
            allocated_at: t.ArrayQuery(
              t.Integer({
                format: 'unix-time',
                maximum: 9007199254740991,
                example: null,
                deprecated: false,
              }),
              {
                example: null,
                description:
                  'The timestamp when the allocation occurred.  \n**Constraints**\n\n* Must be equal to or after the credit note `date`.  \n**Default value**\n\n* The credit note `date`.\n',
              },
            ),
          },
          {
            example: null,
            description:
              'Parameters for credit allocations. Used to specify how the credit note amount is allocated to invoices.  \n**Required if**\n\n* `status` is `adjusted`.  \n**Constraints**\n\n* For adjustment credit notes (`type` = `adjustment`), only one allocation is allowed.\n* Must not be provided if `status` is `voided`.\n',
            deprecated: false,
          },
        ),
      ),
      linked_refunds: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description: '',
              }),
            ),
            amount: t.ArrayQuery(
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: null,
                deprecated: false,
              }),
              {
                example: null,
                description:
                  'The amount of this refund transaction.  \n**Constraints**\n\n* The sum of `linked_refunds[amount][]` plus the sum of `allocations[allocated_amount][]` must not exceed the `total` of the credit note.\n',
              },
            ),
            payment_method: t.ArrayQuery(
              t.UnionEnum(['cash', 'check', 'bank_transfer', 'other', 'custom'], {
                example: null,
                description:
                  'The payment method used for the refund.\n\n* other - Payment Methods other than the above types\n* cash - Cash\n* custom - Custom\n* bank_transfer - Bank Transfer\n* check - Check\n',
                deprecated: false,
                default: undefined,
              }),
              { example: null },
            ),
            date: t.ArrayQuery(
              t.Integer({
                format: 'unix-time',
                maximum: 9007199254740991,
                example: null,
                deprecated: false,
              }),
              {
                example: null,
                description:
                  'The date when the refund occurred.  \n**Constraints**\n\n* Must be a date in the past.\n',
              },
            ),
            reference_number: t.Optional(
              t.ArrayQuery(
                t.String({ minLength: 1, maxLength: 100, example: null, deprecated: false }),
                { example: null, description: 'Reference number for this refund.\n' },
              ),
            ),
          },
          {
            example: null,
            description:
              'Parameters for linked refunds. Used to record refund transactions associated with this credit note.  \n**Required if**\n\n* `status` is `refunded` and no `allocations[]` are provided.  \n**Constraints**\n\n* Must not be provided if `status` is `adjusted` or `voided`.\n',
            deprecated: false,
          },
        ),
      ),
    },
    { example: null },
  ),
  import_credit_noteResponse200: t.Object({ credit_note: CreditNoteSchema }, { example: null }),
  delete_a_credit_noteParams: t.Object({ 'credit-note-id': t.String() }),
  delete_a_credit_noteHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  delete_a_credit_noteBody: t.Object(
    {
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description:
            'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  delete_a_credit_noteResponse200: t.Object({ credit_note: CreditNoteSchema }, { example: null }),
  retrieve_credit_note_as_pdfParams: t.Object({ 'credit-note-id': t.String() }),
  retrieve_credit_note_as_pdfHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  retrieve_credit_note_as_pdfBody: t.Object(
    {
      disposition_type: t.Optional(
        t.UnionEnum(['attachment', 'inline'], {
          example: null,
          description:
            'Determines the pdf should be rendered as inline or attachment in the browser.\n\n* attachment - PDF is rendered as attachment in the browser\n* inline - PDF is rendered as inline in the browser\n',
          default: 'attachment',
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  retrieve_credit_note_as_pdfResponse200: t.Object({ download: DownloadSchema }, { example: null }),
  send_an_einvoice_for_credit_notesParams: t.Object({ 'credit-note-id': t.String() }),
  send_an_einvoice_for_credit_notesHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  send_an_einvoice_for_credit_notesResponse200: t.Object(
    { credit_note: CreditNoteSchema },
    { example: null },
  ),
  void_a_credit_noteParams: t.Object({ 'credit-note-id': t.String() }),
  void_a_credit_noteHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  void_a_credit_noteBody: t.Object(
    {
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description:
            'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  void_a_credit_noteResponse200: t.Object({ credit_note: CreditNoteSchema }, { example: null }),
  refund_a_credit_noteParams: t.Object({ 'credit-note-id': t.String() }),
  refund_a_credit_noteHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  refund_a_credit_noteBody: t.Object(
    {
      refund_amount: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: null,
          description:
            'The amount to be refunded.  \n**Constraints**\n\n* If multiple [transactions](/docs/api/invoices/invoice-object#linked_payments) are associated with the credit note, the refund can be processed only for one transaction at a time.\n* Offline refunds, including those for [`linked_taxes_withheld`](/docs/api/invoices/invoice-object#linked_taxes_withheld), cannot be refunded via this operation. Use the [Record refund for a credit note](/docs/api/credit_notes/refund-a-credit-note) API instead.  \n**Default behavior**\n\n* If not specified, the `amount_available` for this credit note is implied.\n',
          deprecated: false,
        }),
      ),
      customer_notes: t.Optional(
        t.String({
          maxLength: 2000,
          example: null,
          description:
            'A note to be added for this operation, to the credit note. This note is displayed on customer-facing documents such as the [Credit Note PDF](/docs/api/credit_notes/retrieve-credit-note-as-pdf)\n.\n',
          deprecated: false,
        }),
      ),
      refund_reason_code: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description:
            'Reason code for the refund. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Credit Notes \\> Refund Credit Note**.\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n',
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  refund_a_credit_noteResponse200: t.Object(
    { credit_note: CreditNoteSchema, transaction: TransactionSchema },
    { example: null },
  ),
  list_credit_notesQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: null, default: 10 }),
    ),
    offset: t.Optional(t.String({ maxLength: 1000, example: null })),
    include_deleted: t.Optional(t.Boolean({ example: null, default: false })),
    id: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: 'CN_123', deprecated: false },
      ),
    ),
    customer_id: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: '4gmiXbsjdm', deprecated: false },
      ),
    ),
    subscription_id: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          is_present: t.Optional(
            t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
          ),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: '4gmiXbsjdm', deprecated: false },
      ),
    ),
    reference_invoice_id: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          is_present: t.Optional(
            t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
          ),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: 'INVOICE_876', deprecated: false },
      ),
    ),
    type: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['adjustment', 'refundable', 'store'], {
              example: null,
              description:
                '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['adjustment', 'refundable', 'store'], {
              example: null,
              description:
                '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['adjustment', 'refundable', 'store'], {
              example: null,
              description:
                '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['adjustment', 'refundable', 'store'], {
              example: null,
              description:
                '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
              default: undefined,
            }),
          ),
        },
        { example: 'adjustment', deprecated: false },
      ),
    ),
    reason_code: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(
              [
                'write_off',
                'subscription_change',
                'subscription_cancellation',
                'subscription_pause',
                'chargeback',
                'product_unsatisfactory',
                'service_unsatisfactory',
                'order_change',
                'order_cancellation',
                'waiver',
                'other',
                'fraudulent',
              ],
              {
                example: null,
                description:
                  '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                default: undefined,
              },
            ),
          ),
          is_not: t.Optional(
            t.UnionEnum(
              [
                'write_off',
                'subscription_change',
                'subscription_cancellation',
                'subscription_pause',
                'chargeback',
                'product_unsatisfactory',
                'service_unsatisfactory',
                'order_change',
                'order_cancellation',
                'waiver',
                'other',
                'fraudulent',
              ],
              {
                example: null,
                description:
                  '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                default: undefined,
              },
            ),
          ),
          in: t.Optional(
            t.UnionEnum(
              [
                'write_off',
                'subscription_change',
                'subscription_cancellation',
                'subscription_pause',
                'chargeback',
                'product_unsatisfactory',
                'service_unsatisfactory',
                'order_change',
                'order_cancellation',
                'waiver',
                'other',
                'fraudulent',
              ],
              {
                example: null,
                description:
                  '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                default: undefined,
              },
            ),
          ),
          not_in: t.Optional(
            t.UnionEnum(
              [
                'write_off',
                'subscription_change',
                'subscription_cancellation',
                'subscription_pause',
                'chargeback',
                'product_unsatisfactory',
                'service_unsatisfactory',
                'order_change',
                'order_cancellation',
                'waiver',
                'other',
                'fraudulent',
              ],
              {
                example: null,
                description:
                  '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                default: undefined,
              },
            ),
          ),
        },
        { example: 'waiver', deprecated: false },
      ),
    ),
    create_reason_code: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: 'Other', deprecated: false },
      ),
    ),
    status: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['adjusted', 'refunded', 'refund_due', 'voided'], {
              example: null,
              description:
                '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['adjusted', 'refunded', 'refund_due', 'voided'], {
              example: null,
              description:
                '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['adjusted', 'refunded', 'refund_due', 'voided'], {
              example: null,
              description:
                '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['adjusted', 'refunded', 'refund_due', 'voided'], {
              example: null,
              description:
                '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
              default: undefined,
            }),
          ),
        },
        { example: 'adjusted', deprecated: false },
      ),
    ),
    date: t.Optional(
      t.ObjectString(
        {
          after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null })),
        },
        { example: '1435054328', deprecated: false },
      ),
    ),
    total: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null })),
        },
        { example: '1200', deprecated: false },
      ),
    ),
    price_type: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
              example: null,
              description:
                '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
              example: null,
              description:
                '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
              example: null,
              description:
                '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
              example: null,
              description:
                '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
              default: undefined,
            }),
          ),
        },
        { example: 'tax_exclusive', deprecated: false },
      ),
    ),
    amount_allocated: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null })),
        },
        { example: '1200', deprecated: false },
      ),
    ),
    amount_refunded: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null })),
        },
        { example: '130', deprecated: false },
      ),
    ),
    amount_available: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          is_not: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          lt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          lte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          gt: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          gte: t.Optional(t.String({ pattern: '^-?\\d+$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', example: null })),
        },
        { example: '1400', deprecated: false },
      ),
    ),
    voided_at: t.Optional(
      t.ObjectString(
        {
          after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null })),
        },
        { example: '1435054328', deprecated: false },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null })),
        },
        { example: '1243545465', deprecated: false },
      ),
    ),
    sort_by: t.Optional(
      t.ObjectString(
        {
          asc: t.Optional(t.Literal('date', { example: null })),
          desc: t.Optional(t.Literal('date', { example: null })),
        },
        { example: null },
      ),
    ),
    channel: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['web', 'app_store', 'play_store'], {
              example: null,
              description:
                '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['web', 'app_store', 'play_store'], {
              example: null,
              description:
                '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['web', 'app_store', 'play_store'], {
              example: null,
              description:
                '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['web', 'app_store', 'play_store'], {
              example: null,
              description:
                '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
              default: undefined,
            }),
          ),
        },
        { example: 'APP STORE', deprecated: false },
      ),
    ),
    einvoice: t.Optional(
      t.ObjectString(
        {
          status: t.Optional(
            t.Object(
              {
                is: t.Optional(
                  t.UnionEnum(
                    [
                      'scheduled',
                      'skipped',
                      'in_progress',
                      'success',
                      'failed',
                      'registered',
                      'accepted',
                      'rejected',
                      'message_acknowledgement',
                      'in_process',
                      'under_query',
                      'conditionally_accepted',
                      'paid',
                    ],
                    {
                      example: null,
                      description:
                        '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                      default: undefined,
                    },
                  ),
                ),
                is_not: t.Optional(
                  t.UnionEnum(
                    [
                      'scheduled',
                      'skipped',
                      'in_progress',
                      'success',
                      'failed',
                      'registered',
                      'accepted',
                      'rejected',
                      'message_acknowledgement',
                      'in_process',
                      'under_query',
                      'conditionally_accepted',
                      'paid',
                    ],
                    {
                      example: null,
                      description:
                        '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                      default: undefined,
                    },
                  ),
                ),
                in: t.Optional(
                  t.UnionEnum(
                    [
                      'scheduled',
                      'skipped',
                      'in_progress',
                      'success',
                      'failed',
                      'registered',
                      'accepted',
                      'rejected',
                      'message_acknowledgement',
                      'in_process',
                      'under_query',
                      'conditionally_accepted',
                      'paid',
                    ],
                    {
                      example: null,
                      description:
                        '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                      default: undefined,
                    },
                  ),
                ),
                not_in: t.Optional(
                  t.UnionEnum(
                    [
                      'scheduled',
                      'skipped',
                      'in_progress',
                      'success',
                      'failed',
                      'registered',
                      'accepted',
                      'rejected',
                      'message_acknowledgement',
                      'in_process',
                      'under_query',
                      'conditionally_accepted',
                      'paid',
                    ],
                    {
                      example: null,
                      description:
                        '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                      default: undefined,
                    },
                  ),
                ),
              },
              {
                example: 'failed',
                description:
                  'The status of processing the e-invoice. To obtain detailed information about the current `status`\n, see `message`\n.\n',
                deprecated: false,
              },
            ),
          ),
        },
        { example: null, deprecated: false },
      ),
    ),
  }),
  list_credit_notesHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  list_credit_notesResponse200: t.Object(
    {
      list: t.Array(t.Object({ credit_note: CreditNoteSchema }, { example: null }), {
        example: null,
      }),
      next_offset: t.Optional(
        t.String({
          maxLength: 1000,
          example: null,
          description:
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        }),
      ),
    },
    { example: null },
  ),
  create_credit_noteHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  create_credit_noteBody: t.Object(
    {
      reference_invoice_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'The identifier of the invoice against which this credit note is issued.  \n**Required when**\n\n* `type` is `adjustment` or `store`.  \n**Note**\nWhen not provided and `type` is `refundable`, then `customer_id` must be provided because this creates a [standalone credit note](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/credit-notes#standalone-credits).\n',
          deprecated: false,
        }),
      ),
      customer_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'The identifier of the customer for whom this credit note is issued.  \n**Required when**\n\n* `type` is `refundable` and `reference_invoice_id` is not provided. This creates a [standalone credit note](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/credit-notes#standalone-credits).\n',
          deprecated: false,
        }),
      ),
      total: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: null,
          description:
            'The total credit note amount.  \n**Constraints**\n\n* Pass either the `total` or `line_items` parameter.\n* If `type` is `adjustment`, `total` must not exceed the amount due on the invoice minus the total amount of any transactions in progress for the invoice. Calculate this as `invoice.amount_due` minus the sum of `invoice.linked_payments[i].amount` where `invoice.linked_payments[i].txn_status` is `in_progress`.\n* If `type` is `refundable` or `store`:\n  * If `reference_invoice_id` is provided, `total` must not exceed the refundable amount on the invoice. Calculate the refundable amount as the sum of:\n    * Sum of `linked_payments[i].amount` where `linked_payments[i].txn_status` is `success`\n    * Sum of `applied_credits[i].applied_amount` where `applied_credits[i].status` is not `voided`\n    * Sum of `linked_taxes_withheld[].amount`\n    * Minus the sum of `issued_credit_notes[i].cn_total` where `issued_credit_notes[i].status` is not `voided`\n  * If `reference_invoice_id` is not provided, there is no limit on the `total` because this creates a [standalone credit note](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/credit-notes#standalone-credits).\n',
          default: 0,
          deprecated: false,
        }),
      ),
      type: t.UnionEnum(['adjustment', 'refundable', 'store'], {
        example: null,
        description:
          'The [type](/docs/api/credit_notes/credit-note-object) of credit note to create.  \n**Prerequisites**\n\n* If `type` is `adjustment`, the `invoice.status` must be `payment_due`, `posted` or `not_paid`.\n* If `type` is `refundable` or `store`, the `invoice.status` must be `paid`, `payment_due`, `posted`, or `not_paid`.\n\n* refundable -\n  Creates a refundable credit note.  \n  **Prerequisites**\n\n  * The `invoice.status` must be `paid`, `payment_due`, `posted`, or `not_paid`.\n* store -\n  Creates a store credit note.  \n  **Prerequisites**\n\n  * The `invoice.status` must be `paid`, `payment_due`, `posted`, or `not_paid`.\n* adjustment -\n  Creates an adjustment credit note.  \n  **Prerequisites**\n\n  * The `invoice.status` must be `payment_due`, `posted` or `not_paid`.\n',
        deprecated: false,
        default: undefined,
      }),
      reason_code: t.Optional(
        t.UnionEnum(
          [
            'product_unsatisfactory',
            'service_unsatisfactory',
            'order_change',
            'order_cancellation',
            'waiver',
            'other',
          ],
          {
            example: null,
            description:
              'The reason for issuing this Credit Note. The following reason codes are supported now\\[Deprecated; use the [create_reason_code](/docs/api/credit_notes/credit_note-object#create_reason_code)\nparameter instead\\].\n\n* waiver - Waiver\n* order_cancellation - Order Cancellation\n* order_change - Order Change\n* product_unsatisfactory - Product Unsatisfactory\n* service_unsatisfactory - Service Unsatisfactory\n* other - Can be set when none of the above reason codes are applicable\n',
            deprecated: false,
            default: undefined,
          },
        ),
      ),
      create_reason_code: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description:
            'Reason code for creating the credit note.  \n**Constraints**\n\n* Must be one of the case-sensitive [reason codes](https://www.chargebee.com/docs/billing/2.0/site-configuration/reason-codes#managing-reason-codes-for-credit-notes) set in Chargebee Billing.  \n**Required when**\n\n* Reason codes are configured as mandatory on the site.\n',
          deprecated: false,
        }),
      ),
      date: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          description:
            'The date on which the credit note is issued.  \n**Constraints**\n\n* Must be on or after the `invoice.date` and cannot be a future date.\n',
          deprecated: false,
        }),
      ),
      customer_notes: t.Optional(
        t.String({
          maxLength: 2000,
          example: null,
          description:
            'A note to be added for this operation, to the credit note. This note is displayed on customer-facing documents such as the [Credit Note PDF](/docs/api/credit_notes/retrieve-credit-note-as-pdf)\n.\n',
          deprecated: false,
        }),
      ),
      currency_code: t.Optional(
        t.String({
          maxLength: 3,
          example: null,
          description:
            'The currency code (ISO 4217 format) for the credit note. It is required for a standalone credit note if Multicurrency is enabled.\n',
          deprecated: false,
        }),
      ),
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description:
            'An internal [comment](/docs/api/comments)\nto be added for this operation, to the credit note. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Credit Note PDF](/docs/api/credit_notes/retrieve-credit-note-as-pdf)\n.\n',
          deprecated: false,
        }),
      ),
      line_items: t.Optional(
        t.Object(
          {
            reference_line_item_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description: 'Uniquely identifies a line_item\n',
              }),
            ),
            unit_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Unit amount of the line item. Required for FLAT_FEE, PER_UNIT and VOLUME pricing model.\n',
                },
              ),
            ),
            unit_amount_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 39, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the unit amount of the `line_item`.\nThe value is in major units of the currency. Applicable for the line_item when the `pricing_model`\nis `flat_fee`\n, `per_unit`\nor `volume`.\nCan be provided only when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            quantity: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  example: null,
                  default: 1,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Quantity of the line item. Required for PER_UNIT and VOLUME pricing model.\n',
                },
              ),
            ),
            quantity_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 33, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the quantity of the `line_item`.\nApplicable for the `line_item`\nwhen the `pricing_model`\nis `per_unit`\nand `volume`.\nCan be provided only when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Amount of the line item. Applicable only for STAIRSTEP, TIERED pricing_model.\n',
                },
              ),
            ),
            date_from: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'unix-time',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'Start date of this line item.\n' },
              ),
            ),
            date_to: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'unix-time',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'End date of this line item.\n' },
              ),
            ),
            description: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 250, example: null, deprecated: false }), {
                example: null,
                description: 'Description for the line item.\n',
              }),
            ),
            entity_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['adhoc', 'plan_item_price', 'addon_item_price', 'charge_item_price'], {
                  example: null,
                  description:
                    '* addon_item_price - Indicates that this line item is based on an addon item price.\n* charge_item_price - Indicates that this line item is based on a charge item price.\n* adhoc - Indicates that this line item is not modelled; that is, it was created ad hoc. The `entity_id` attribute is `null` in this case.\n* plan_item_price - Indicates that this line item is based on a plan item price.\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            entity_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description: '',
              }),
            ),
          },
          { example: null, description: 'Parameters for line_items\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  create_credit_noteResponse200: t.Object(
    { credit_note: CreditNoteSchema, invoice: t.Optional(InvoiceSchema) },
    { example: null },
  ),
  update_credit_note_detailsParams: t.Object({ 'credit-note-id': t.String() }),
  update_credit_note_detailsHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  update_credit_note_detailsBody: t.Object(
    {
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description:
            'An internal [comment](/docs/api/comments)\nto be added for this operation, to the credit note. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Credit Note PDF](/docs/api/credit_notes/retrieve-credit-note-as-pdf)\n.\n',
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  update_credit_note_detailsResponse200: t.Object(
    { credit_note: CreditNoteSchema },
    { example: null },
  ),
  downloadEInvoiceForCreditNoteParams: t.Object({ 'credit-note-id': t.String() }),
  downloadEInvoiceForCreditNoteHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  downloadEInvoiceForCreditNoteResponse200: t.Object(
    {
      downloads: t.Array(DownloadSchema, {
        example: null,
        description: 'Resource object representing download\n',
      }),
    },
    { example: null },
  ),
  resend_failed_einvoice_in_credit_notesParams: t.Object({ 'credit-note-id': t.String() }),
  resend_failed_einvoice_in_credit_notesHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  resend_failed_einvoice_in_credit_notesResponse200: t.Object(
    { credit_note: CreditNoteSchema },
    { example: null },
  ),
  remove_tax_withheld_refunds_from_a_credit_noteParams: t.Object({ 'credit-note-id': t.String() }),
  remove_tax_withheld_refunds_from_a_credit_noteHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  remove_tax_withheld_refunds_from_a_credit_noteBody: t.Object(
    {
      tax_withheld: t.Optional(
        t.Object(
          {
            id: t.String({
              maxLength: 40,
              example: null,
              description:
                'An auto-generated unique identifier for the tax withheld. The value starts with the prefix `tax_wh_`.\nFor example, `tax_wh_16BdDXSlbu4uV1Ee6`\n.\n',
              deprecated: false,
            }),
          },
          { example: null, description: 'Parameters for tax_withheld\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  remove_tax_withheld_refunds_from_a_credit_noteResponse200: t.Object(
    { credit_note: CreditNoteSchema },
    { example: null },
  ),
  retrieve_a_credit_noteParams: t.Object({ 'credit-note-id': t.String() }),
  retrieve_a_credit_noteQuery: t.Object({
    line_items_limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 300,
        example: null,
        default: 100,
        deprecated: false,
      }),
    ),
    line_items_offset: t.Optional(t.String({ maxLength: 1000, example: null, deprecated: false })),
  }),
  retrieve_a_credit_noteHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  retrieve_a_credit_noteResponse200: t.Object({ credit_note: CreditNoteSchema }, { example: null }),
  send_credit_note_emailParams: t.Object({ 'credit-note-id': t.String() }),
  send_credit_note_emailHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
    prefer: t.String({
      example: 'respond-async',
      description:
        'Must be set to `respond-async`. Instructs Chargebee to process the request asynchronously and return `202 Accepted` immediately.',
    }),
    'chargebee-request-id': t.String({
      maxLength: 100,
      example: '7c9e2f4a-8b1d-4e6f-9a0c-3d5e7f9b1c2d',
      description:
        'A client-generated unique identifier (UUID recommended) for this request. Echoed back as `request.id` in the async callback payload, allowing you to correlate each callback to its originating request.',
    }),
    'chargebee-async-callback-url': t.String({
      format: 'uri',
      example: 'https://username:password@example.com',
      description:
        'The callback URL where Chargebee will `POST` the async result. Must be an `https://` URL and may embed basic-auth credentials, e.g. `https://username:password@example.com`.',
    }),
  }),
  send_credit_note_emailResponse200: t.Object(
    {
      email_logs: t.Array(EmailLogSchema, {
        example: null,
        description:
          'List of [email log](/docs/api/email_logs) objects for the send request. Each entry describes one email that was sent or attempted.\n',
      }),
    },
    { example: null },
  ),
} as const

export type CreditNotesModel = {
  [k in keyof typeof CreditNotesModel]: UnwrapSchema<(typeof CreditNotesModel)[k]>
}
