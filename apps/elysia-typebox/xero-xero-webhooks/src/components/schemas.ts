import { t } from 'elysia'

export const WebhookEventSchema = t.Object({
  events: t.Array(
    t.Object({
      resourceUrl: t.String({
        format: 'uri',
        description: 'The URL to retrieve the resource that has changed',
      }),
      resourceId: t.String({
        format: 'uuid',
        description: 'The ID of the resource that has changed (e.g. ContactID)',
      }),
      eventDateUtc: t.Date({ description: 'The date and time that event occurred (UTC time)' }),
      eventType: t.Union(
        [
          t.Literal('CREATE', { description: 'When a new resource is created' }),
          t.Literal('UPDATE', {
            description: 'When an existing resource is updated (including when they are archived)',
          }),
        ],
        { description: 'The type of event of that occurred (e.g. UPDATE)' },
      ),
      eventCategory: t.Union(
        [
          t.Literal('CONTACT', { description: 'For organisation contact-related events' }),
          t.Literal('INVOICE', { description: 'For organisation invoice-related events' }),
          t.Literal('SUBSCRIPTION', { description: 'For application subscription-related events' }),
          t.Literal('CREDITNOTE', { description: 'For organisation credit note-related events' }),
          t.Literal('PREPAYMENT', { description: 'For organisation prepayment-related events' }),
          t.Literal('OVERPAYMENT', { description: 'For organisation overpayment-related events' }),
          t.Literal('PAYMENT', { description: 'For organisation payment-related events' }),
        ],
        {
          description:
            'The category of event that occurred (e.g. CONTACT). You will only retrieve events from categories that your webhook is subscribed to',
        },
      ),
      tenantId: t.String({
        format: 'uuid',
        description:
          'The ID of the tenant that the event happened in relation to (OrganisationID or ApplicationID)',
      }),
      tenantType: t.Union(
        [
          t.Literal('ORGANISATION', {
            description: 'Represents a Xero organisation (for non-Subscription events)',
          }),
          t.Literal('APPLICATION', {
            description: 'Represents a Xero application (for Subscription events)',
          }),
        ],
        { description: 'The type of tenant' },
      ),
    }),
    { description: 'A list of events that have occurred' },
  ),
  lastEventSequence: t.Integer({
    minimum: 1,
    maximum: 2147483647,
    description: 'The sequence number of the last event in the list',
  }),
  firstEventSequence: t.Integer({
    minimum: 1,
    maximum: 2147483647,
    description: 'The sequence number of the first event in the list',
  }),
  entropy: t.String({ description: 'A random string used for security or validation purposes' }),
})

export const CreditNoteWebhookEventSchema = t.Intersect([
  WebhookEventSchema,
  t.Object({
    events: t.Optional(
      t.Array(
        t.Intersect([
          t.Unknown(),
          t.Object({
            eventCategory: t.Optional(t.Literal('CREDITNOTE')),
            data: t.Object(
              {
                Type: t.Union(
                  [
                    t.Literal('ACCPAYCREDIT', {
                      description: 'An Accounts Payable(supplier) Credit Note',
                    }),
                    t.Literal('ACCRECCREDIT', {
                      description: 'An Account Receivable(customer) Credit Note',
                    }),
                  ],
                  {
                    externalDocs: {
                      url: 'https://developer.xero.com/documentation/api/accounting/types#credit-notes',
                    },
                    description: 'The type of credit note',
                  },
                ),
                Status: t.Union(
                  [
                    t.Literal('DRAFT', { description: 'Draft credit note' }),
                    t.Literal('SUBMITTED', { description: 'Submitted credit note' }),
                    t.Literal('DELETED', { description: 'Deleted credit note' }),
                    t.Literal('AUTHORISED', { description: 'Authorised credit note' }),
                    t.Literal('PAID', { description: 'Paid credit note' }),
                    t.Literal('VOIDED', { description: 'Voided credit note' }),
                  ],
                  {
                    externalDocs: {
                      url: 'https://developer.xero.com/documentation/api/accounting/types#invoice-status-codes',
                    },
                    description: 'The status of the credit note',
                  },
                ),
              },
              { description: 'Additional data for credit note events' },
            ),
          }),
        ]),
      ),
    ),
  }),
])

export const PrepaymentWebhookEventSchema = t.Intersect([
  WebhookEventSchema,
  t.Object({
    events: t.Optional(
      t.Array(
        t.Intersect([
          t.Unknown(),
          t.Object({
            eventCategory: t.Optional(t.Literal('PREPAYMENT')),
            data: t.Object(
              {
                Type: t.Union(
                  [
                    t.Literal('RECEIVE-PREPAYMENT', { description: 'A customer prepayment' }),
                    t.Literal('SPEND-PREPAYMENT', { description: 'A supplier prepayment' }),
                  ],
                  {
                    externalDocs: {
                      url: 'https://developer.xero.com/documentation/api/accounting/types#prepayments',
                    },
                    description: 'The specific type of prepayment',
                  },
                ),
                Status: t.Union(
                  [
                    t.Literal('AUTHORISED', { description: 'Authorised prepayment' }),
                    t.Literal('PAID', { description: 'Paid prepayment' }),
                    t.Literal('VOIDED', { description: 'Voided prepayment' }),
                  ],
                  {
                    externalDocs: {
                      url: 'https://developer.xero.com/documentation/api/accounting/types#prepayment-status-codes',
                    },
                    description: 'The current lifecycle status of the prepayment',
                  },
                ),
                UpdatedDateUTCString: t.Date({
                  description:
                    'The date and time the prepayment was last updated in UTC ISO format',
                }),
              },
              {
                description:
                  'Prepayment document lifecycle events for customer/supplier advance payments',
              },
            ),
          }),
        ]),
      ),
    ),
  }),
])

export const OverpaymentWebhookEventSchema = t.Intersect([
  WebhookEventSchema,
  t.Object({
    events: t.Optional(
      t.Array(
        t.Intersect([
          t.Unknown(),
          t.Object({
            eventCategory: t.Optional(t.Literal('OVERPAYMENT')),
            data: t.Object(
              {
                Type: t.Union(
                  [
                    t.Literal('RECEIVE-OVERPAYMENT', { description: 'A customer overpayment' }),
                    t.Literal('SPEND-OVERPAYMENT', { description: 'A supplier overpayment' }),
                  ],
                  {
                    externalDocs: {
                      url: 'https://developer.xero.com/documentation/api/accounting/types#overpayments',
                    },
                    description: 'The specific type of overpayment',
                  },
                ),
                Status: t.Union(
                  [
                    t.Literal('AUTHORISED', { description: 'Authorised overpayment' }),
                    t.Literal('PAID', { description: 'Paid overpayment' }),
                    t.Literal('VOIDED', { description: 'Voided overpayment' }),
                  ],
                  {
                    externalDocs: {
                      url: 'https://developer.xero.com/documentation/api/accounting/types#overpayment-status-codes',
                    },
                    description: 'The current lifecycle status of the overpayment',
                  },
                ),
                UpdatedDateUTCString: t.Date({
                  description:
                    'The date and time the overpayment was last updated in UTC ISO format',
                }),
              },
              {
                description:
                  'Overpayment document lifecycle events for excess customer/supplier payments',
              },
            ),
          }),
        ]),
      ),
    ),
  }),
])

export const PaymentWebhookEventSchema = t.Intersect([
  WebhookEventSchema,
  t.Object({
    events: t.Optional(
      t.Array(
        t.Intersect([
          t.Unknown(),
          t.Object({
            eventCategory: t.Optional(t.Literal('PAYMENT')),
            data: t.Object(
              {
                PaymentType: t.Union(
                  [
                    t.Literal('ACCRECPAYMENT', { description: 'Accounts Receivable Payment' }),
                    t.Literal('ACCPAYPAYMENT', { description: 'Accounts Payable Payment' }),
                    t.Literal('ARCREDITPAYMENT', {
                      description: 'Accounts Receivable Credit Payment (Refund)',
                    }),
                    t.Literal('APCREDITPAYMENT', {
                      description: 'Accounts Payable Credit Payment (Refund)',
                    }),
                    t.Literal('AROVERPAYMENTPAYMENT', {
                      description: 'Accounts Receivable Overpayment Payment (Refund)',
                    }),
                    t.Literal('ARPREPAYMENTPAYMENT', {
                      description: 'Accounts Receivable Prepayment Payment (Refund)',
                    }),
                    t.Literal('APPREPAYMENTPAYMENT', {
                      description: 'Accounts Payable Prepayment Payment (Refund)',
                    }),
                    t.Literal('APOVERPAYMENTPAYMENT', {
                      description: 'Accounts Payable Overpayment Payment (Refund)',
                    }),
                  ],
                  {
                    externalDocs: {
                      url: 'https://developer.xero.com/documentation/api/accounting/types#payments',
                    },
                    description:
                      'The specific type of payment, determined by the type of the document the payment was applied to',
                  },
                ),
                Status: t.Union(
                  [
                    t.Literal('AUTHORISED', { description: 'Authorised payment' }),
                    t.Literal('DELETED', { description: 'Deleted payment' }),
                  ],
                  {
                    externalDocs: {
                      url: 'https://developer.xero.com/documentation/api/accounting/types#payment-status-codes',
                    },
                    description: 'The current lifecycle status of the payment',
                  },
                ),
                UpdatedDateUTCString: t.Date({
                  description:
                    'The date and time the parent document was last updated in UTC ISO format',
                }),
              },
              {
                description:
                  'Payment lifecycle events for payments applied to and removed from accounting documents',
              },
            ),
          }),
        ]),
      ),
    ),
  }),
])
