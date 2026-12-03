import { t, type UnwrapSchema } from 'elysia'
import {
  CreditNoteSchema,
  DownloadSchema,
  EmailLogSchema,
  InvoiceSchema,
  PaymentReferenceNumberSchema,
  PaymentScheduleSchema,
  PaymentVoucherSchema,
  TransactionSchema,
} from '../../components/schemas'

export const InvoicesModel = {
  delete_line_itemsParams: t.Object({ 'invoice-id': t.String() }),
  delete_line_itemsHeaders: t.Object({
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
  delete_line_itemsBody: t.Object(
    {
      line_items: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description: 'Uniquely identifies a line_item\n',
              }),
            ),
          },
          {
            example: null,
            description: 'The list of line items which have to be deleted.\n',
            deprecated: false,
          },
        ),
      ),
    },
    { example: null },
  ),
  delete_line_itemsResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  remove_credit_note_from_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  remove_credit_note_from_an_invoiceHeaders: t.Object({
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
  remove_credit_note_from_an_invoiceBody: t.Object(
    {
      credit_note: t.Optional(
        t.Object(
          {
            id: t.String({
              maxLength: 50,
              example: null,
              description: 'Credit-note id.\n',
              deprecated: false,
            }),
          },
          { example: null, description: 'Parameters for credit_note\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  remove_credit_note_from_an_invoiceResponse200: t.Object(
    { invoice: InvoiceSchema, credit_note: CreditNoteSchema },
    { example: null },
  ),
  remove_payment_from_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  remove_payment_from_an_invoiceHeaders: t.Object({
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
  remove_payment_from_an_invoiceBody: t.Object(
    {
      transaction: t.Optional(
        t.Object(
          {
            id: t.String({
              maxLength: 40,
              example: null,
              description: 'Uniquely identifies the transaction.\n',
              deprecated: false,
            }),
          },
          { example: null, description: 'Parameters for transaction\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  remove_payment_from_an_invoiceResponse200: t.Object(
    { invoice: InvoiceSchema, transaction: TransactionSchema },
    { example: null },
  ),
  stop_dunning_for_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  stop_dunning_for_invoiceHeaders: t.Object({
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
  stop_dunning_for_invoiceBody: t.Object(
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
  stop_dunning_for_invoiceResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  apply_payments_for_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  apply_payments_for_an_invoiceHeaders: t.Object({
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
  apply_payments_for_an_invoiceBody: t.Object(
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
      transactions: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description:
                  'Uniquely identifies the transaction. Excess payments available with the customer will be applied against this invoice if this parameter is not passed.\n',
              }),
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
                    'Specifies the amount from the transaction to apply as a payment towards the invoice. The amount applied is the smallest of the following values: the amount you specify for this parameter, [transactions.unused_amount](/docs/api/invoices/invoice-object#amount_due)\n, or [invoice.amount_due](/docs/api/invoices/invoice-object#amount_due)\n.\n',
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for transactions\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  apply_payments_for_an_invoiceResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  apply_payment_schedule_scheme_to_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  apply_payment_schedule_scheme_to_an_invoiceHeaders: t.Object({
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
  apply_payment_schedule_scheme_to_an_invoiceBody: t.Object(
    {
      scheme_id: t.String({
        example: null,
        description:
          'The identifier of the `payment_schedule_scheme`\n, used to create the payment schedules.\n',
        deprecated: false,
      }),
      amount: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: null,
          description:
            'The part of the `invoice.amount_due`\nto be distributed across the payment schedules. If not specified, the entire `invoice.amount_due`\nis considered by default.\n',
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  apply_payment_schedule_scheme_to_an_invoiceResponse200: t.Object(
    { invoice: InvoiceSchema },
    { example: null },
  ),
  void_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  void_an_invoiceHeaders: t.Object({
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
  void_an_invoiceBody: t.Object(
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
      void_reason_code: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description:
            'Reason code for voiding the invoice. Select from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Invoices \\> Void invoice**.\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n',
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  void_an_invoiceResponse200: t.Object(
    { invoice: InvoiceSchema, credit_note: t.Optional(CreditNoteSchema) },
    { example: null },
  ),
  addOneTimeChargeToAPendingInvoiceParams: t.Object({ 'invoice-id': t.String() }),
  addOneTimeChargeToAPendingInvoiceHeaders: t.Object({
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
  addOneTimeChargeToAPendingInvoiceBody: t.Object(
    {
      amount: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: null,
        description:
          'The amount to be charged. The unit depends on the [type of currency](/docs/api/getting-started)\n.\n',
        deprecated: false,
      }),
      description: t.String({
        maxLength: 250,
        example: null,
        description: 'Detailed description about this lineitem.\n',
        deprecated: false,
      }),
      avalara_sale_type: t.Optional(
        t.UnionEnum(['wholesale', 'retail', 'consumed', 'vendor_use'], {
          example: null,
          description:
            "Indicates the type of sale carried out. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* retail - Transaction is a sale to an end user\n* wholesale - Transaction is a sale to another company that will resell your product or service to another consumer\n* vendor_use - Transaction is for an item that is subject to vendor use tax\n* consumed - Transaction is for an item that is consumed directly\n",
          deprecated: false,
          default: undefined,
        }),
      ),
      avalara_transaction_type: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          description:
            "Indicates the type of product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
          deprecated: false,
        }),
      ),
      avalara_service_type: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          description:
            "Indicates the type of service for the product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
          deprecated: false,
        }),
      ),
      avalara_tax_code: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            "This represents the Avalara tax code to which the one-time charge is mapped. Applicable only if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avatax-for-sales.html)\n.\n",
          deprecated: false,
        }),
      ),
      hsn_code: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            "The [HSN code](https://cbic-gst.gov.in/gst-goods-services-rates.html)\nto which the one-time charge is mapped for calculating the customer's tax in India. Applicable when both the conditions are true:\n\n* [**India**](https://www.chargebee.com/docs/indian-gst.html#configuring-indian-gst) has been enabled as a **Tax Region**. (An error is returned when this condition is not true.)\n* The [**AvaTax for Sales** integration](https://www.chargebee.com/docs/avalara.html) has been enabled in Chargebee. .\n",
          deprecated: false,
        }),
      ),
      taxjar_product_code: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            "This represents the TaxJar product code to which the one-time charge is mapped. Applicable only if you use Chargebee's [TaxJar integration](https://www.chargebee.com/docs/taxjar.html)\n.\n",
          deprecated: false,
        }),
      ),
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description:
            'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
          deprecated: false,
        }),
      ),
      subscription_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'Identifier of the subscription for which this charge needs to be created. Applicable for consolidated invoice.\n',
          deprecated: false,
        }),
      ),
      line_item: t.Optional(
        t.Object(
          {
            date_from: t.Optional(
              t.Integer({
                format: 'unix-time',
                maximum: 9007199254740991,
                example: null,
                description: 'The time when the service period for the charge starts.\n',
                deprecated: false,
              }),
            ),
            date_to: t.Optional(
              t.Integer({
                format: 'unix-time',
                maximum: 9007199254740991,
                example: null,
                description: 'The time when the service period for the charge ends.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for line_item\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  addOneTimeChargeToAPendingInvoiceResponse200: t.Object(
    { invoice: InvoiceSchema },
    { example: null },
  ),
  send_an_einvoice_for_invoicesParams: t.Object({ 'invoice-id': t.String() }),
  send_an_einvoice_for_invoicesHeaders: t.Object({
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
  send_an_einvoice_for_invoicesBody: t.Object({}, { example: null }),
  send_an_einvoice_for_invoicesResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  retrieve_payment_schedules_for_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  retrieve_payment_schedules_for_an_invoiceHeaders: t.Object({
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
  retrieve_payment_schedules_for_an_invoiceResponse200: t.Object(
    {
      payment_schedules: t.Array(PaymentScheduleSchema, {
        example: null,
        description: 'Resource object representing payment_schedule\n',
      }),
    },
    { example: null },
  ),
  write_off_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  write_off_an_invoiceHeaders: t.Object({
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
  write_off_an_invoiceBody: t.Object(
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
  write_off_an_invoiceResponse200: t.Object(
    { invoice: InvoiceSchema, credit_note: CreditNoteSchema },
    { example: null },
  ),
  addAChargeItemToAPendingInvoiceParams: t.Object({ 'invoice-id': t.String() }),
  addAChargeItemToAPendingInvoiceHeaders: t.Object({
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
  addAChargeItemToAPendingInvoiceBody: t.Object(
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
      subscription_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'Identifier of the subscription for which this addon needs to be created. Applicable for consolidated invoice.\n',
          deprecated: false,
        }),
      ),
      item_price: t.Optional(
        t.Object(
          {
            item_price_id: t.String({
              maxLength: 100,
              example: null,
              description: 'A unique ID for your system to identify the item price.\n',
              deprecated: false,
            }),
            quantity: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: 1,
                maximum: 2147483647,
                example: null,
                description: 'Item price quantity\n',
                deprecated: false,
              }),
            ),
            quantity_in_decimal: t.Optional(
              t.String({
                maxLength: 33,
                example: null,
                description:
                  'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                deprecated: false,
              }),
            ),
            unit_price: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: null,
                description:
                  'The price or per-unit-price of the item price. By default, it is the [value set](/docs/api/item_prices/item_price-object#price)\nfor the `item_price`.\nThis is only applicable when the `pricing_model`\nof the `item_price`\nis `flat_fee`\nor `per_unit`.\nThe value depends on the [type of currency](/docs/api/currencies)\n.\n',
                deprecated: false,
              }),
            ),
            unit_price_in_decimal: t.Optional(
              t.String({
                maxLength: 39,
                example: null,
                description:
                  'The decimal representation of the price or per-unit price of the plan. The value is in major units of the currency. Always returned when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                deprecated: false,
              }),
            ),
            date_from: t.Optional(
              t.Integer({
                format: 'unix-time',
                maximum: 9007199254740991,
                example: null,
                description: 'The time when the service period for the item starts.\n',
                deprecated: false,
              }),
            ),
            date_to: t.Optional(
              t.Integer({
                format: 'unix-time',
                maximum: 9007199254740991,
                example: null,
                description: 'The time when the service period for the item ends.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for item_price\n', deprecated: false },
        ),
      ),
      item_tiers: t.Optional(
        t.Object(
          {
            starting_unit: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'The lowest value in the quantity tier.\n' },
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
                { example: null, description: 'The highest value in the quantity tier.\n' },
              ),
            ),
            price: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  default: 0,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nThe total cost for the item price when the `pricing_model`\nis `stairstep`.\nThe value is in the minor unit of the currency.\n',
                },
              ),
            ),
            starting_unit_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 33, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            ending_unit_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 33, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            price_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 39, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/invoices/add-a-charge-item-to-a-pending-invoice)\nis enabled.\n',
              }),
            ),
            pricing_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['per_unit', 'flat_fee', 'package'], {
                  example: null,
                  description:
                    'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            package_size: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for item_tiers\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  addAChargeItemToAPendingInvoiceResponse200: t.Object(
    { invoice: InvoiceSchema },
    { example: null },
  ),
  pause_dunning_for_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  pause_dunning_for_invoiceHeaders: t.Object({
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
  pause_dunning_for_invoiceBody: t.Object(
    {
      expected_payment_date: t.Integer({
        format: 'unix-time',
        maximum: 9007199254740991,
        example: null,
        description:
          'The date and time at which dunning should resume.\n**See also** : [Dunning resumption process](/docs/api/invoices/resume-dunning-for-invoice).\n',
        deprecated: false,
      }),
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description:
            'An internal [comment](/docs/api/comments) to add to the invoice for this operation. This comment is displayed on the Chargebee Billing UI.\n**Note** : This comment does not appear on any customer-facing [hosted pages](/docs/api/hosted_pages) or documents, such as the [invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf).\n',
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  pause_dunning_for_invoiceResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  list_invoicesQuery: t.Object({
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
        { example: 'INVOICE_654', deprecated: false },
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
        { example: '3bdjnDnsdQn', deprecated: false },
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
        { example: '3bdjnDnsdQn', deprecated: false },
      ),
    ),
    recurring: t.Optional(
      t.ObjectString(
        { is: t.Optional(t.UnionEnum(['true', 'false'], { example: null, default: undefined })) },
        { example: 'true', deprecated: false },
      ),
    ),
    status: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'], {
              example: null,
              description:
                '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'], {
              example: null,
              description:
                '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'], {
              example: null,
              description:
                '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'], {
              example: null,
              description:
                '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
              default: undefined,
            }),
          ),
        },
        { example: 'paid', deprecated: false },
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
    date: t.Optional(
      t.ObjectString(
        {
          after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null })),
        },
        { example: '1394532759', deprecated: false },
      ),
    ),
    paid_at: t.Optional(
      t.ObjectString(
        {
          after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null })),
        },
        { example: '1394532759', deprecated: false },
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
        { example: '1000', deprecated: false },
      ),
    ),
    amount_paid: t.Optional(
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
        { example: '800', deprecated: false },
      ),
    ),
    amount_adjusted: t.Optional(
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
        { example: '100', deprecated: false },
      ),
    ),
    credits_applied: t.Optional(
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
        { example: '100', deprecated: false },
      ),
    ),
    amount_due: t.Optional(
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
        { example: '200', deprecated: false },
      ),
    ),
    dunning_status: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
              example: null,
              description:
                '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
              example: null,
              description:
                '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
              example: null,
              description:
                '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['in_progress', 'exhausted', 'stopped', 'success'], {
              example: null,
              description:
                '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
              default: undefined,
            }),
          ),
          is_present: t.Optional(
            t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
          ),
        },
        { example: 'in_progress', deprecated: false },
      ),
    ),
    payment_owner: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: 'payment_customer', deprecated: false },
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
    voided_at: t.Optional(
      t.ObjectString(
        {
          after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null })),
        },
        { example: '1394532759', deprecated: false },
      ),
    ),
    void_reason_code: t.Optional(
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
    sort_by: t.Optional(
      t.ObjectString(
        {
          asc: t.Optional(
            t.UnionEnum(['date', 'updated_at'], { example: null, default: undefined }),
          ),
          desc: t.Optional(
            t.UnionEnum(['date', 'updated_at'], { example: null, default: undefined }),
          ),
        },
        { example: null },
      ),
    ),
    exclude: t.Optional(
      t.ObjectString(
        { in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })) },
        { example: 'line_items', deprecated: false },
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
  list_invoicesHeaders: t.Object({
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
  list_invoicesResponse200: t.Object(
    {
      list: t.Array(t.Object({ invoice: InvoiceSchema }, { example: null }), { example: null }),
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
  void_authorizations_before_captureParams: t.Object({ 'invoice-id': t.String() }),
  void_authorizations_before_captureHeaders: t.Object({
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
  void_authorizations_before_captureBody: t.Object(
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
      void_reason_code: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description:
            'Reason code for voiding the invoice. Applicable only when `invoice_action` is `void`. Select from the reason codes configured in **Settings \\> Configure Chargebee \\> Reason Codes \\> Invoices \\> Void invoice**. This parameter is required when a void reason code is configured as mandatory. The codes are case-sensitive.\n',
          deprecated: false,
        }),
      ),
      invoice_action: t.Optional(
        t.UnionEnum(['void', 'write_off'], {
          example: null,
          description:
            'Determines whether Chargebee voids or writes off the invoice after voiding all eligible outstanding scheduled-capture authorizations. Possible values are `void` and `write_off`. This is not related to [Close a pending invoice](/docs/api/invoices#close_a_pending_invoice).  \n**Default value**\n\n`void`\n\n* void - Voids the invoice after all eligible outstanding scheduled-capture authorizations are voided.\n* write_off - Writes off the invoice after all eligible outstanding scheduled-capture authorizations are voided. `void_reason_code` is not applicable for this value.\n',
          deprecated: false,
          default: undefined,
        }),
      ),
    },
    { example: null },
  ),
  void_authorizations_before_captureResponse200: t.Object(
    { invoice: InvoiceSchema, credit_note: t.Optional(CreditNoteSchema) },
    { example: null },
  ),
  close_a_pending_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  close_a_pending_invoiceHeaders: t.Object({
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
  close_a_pending_invoiceBody: t.Object(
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
      invoice_note: t.Optional(
        t.String({
          maxLength: 2000,
          example: null,
          description:
            'A note for this particular invoice. This, and [all other notes](/docs/api/invoices/invoice-object#notes)\nfor the invoice are displayed on the PDF invoice sent to the customer.\n',
          deprecated: false,
        }),
      ),
      remove_general_note: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Set as `true`\nto remove the [**general note**](https://www.chargebee.com/docs/invoice_notes.html#adding-general-notes)\nfrom this invoice.\n',
          default: false,
          deprecated: false,
        }),
      ),
      invoice_date: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          description:
            'Set the [invoice date](/docs/api/invoices/invoice-object#date).\nMust lie between the date when the invoice was generated and current date. Can only be passed when the site setting to allow overriding is enabled. If not passed, then the default value [set at the site level](https://www.chargebee.com/docs/metered_billing.html#overview)\nis used.\n',
          deprecated: false,
        }),
      ),
      notes_to_remove: t.Optional(
        t.Object(
          {
            entity_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(
                  [
                    'customer',
                    'subscription',
                    'coupon',
                    'plan_item_price',
                    'addon_item_price',
                    'charge_item_price',
                  ],
                  {
                    example: null,
                    description:
                      'Type of entity to which the [note](/docs/api/invoices/invoice-object#notes)\nbelongs. To remove the general note, use the `remove_general_note`\nparameter.\n\n* customer - Entity that represents a customer.\n* charge_item_price - Indicates that this line item is based on charge Item Price\n* coupon - Entity that represents a coupon.\n* addon_item_price - Indicates that this line item is based on addon Item Price\n* subscription - Entity that represents a subscription of customer.\n* plan_item_price - Indicates that this line item is based on plan Item Price\n',
                    deprecated: false,
                    default: undefined,
                  },
                ),
                { example: null },
              ),
            ),
            entity_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  'Unique identifier of the [note](/docs/api/invoices/invoice-object#notes)\n.\n',
              }),
            ),
          },
          { example: null, description: 'Parameters for notes_to_remove\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  close_a_pending_invoiceResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  apply_credits_for_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  apply_credits_for_an_invoiceHeaders: t.Object({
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
  apply_credits_for_an_invoiceBody: t.Object(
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
      credit_notes: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'The ID of the credit note to be applied to the invoice.  \n**Constraints**\n\n* `credit_note.type` must be `refundable`.\n* The `credit_note.customer_id` must always be the same as `invoice.customer_id` even if `invoice.payment_owner` is different.  \n**Default behavior**\n\nWhen the parameter is not passed, [available refundable credits](/docs/api/customers/customer-object#refundable_credits) with the customer are applied to the invoice.\n',
              }),
            ),
            amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null },
              ),
            ),
            applied_at: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'unix-time',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null },
              ),
            ),
          },
          { example: null, description: 'Parameters for credit_notes\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  apply_credits_for_an_invoiceResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  send_invoice_emailParams: t.Object({ 'invoice-id': t.String() }),
  send_invoice_emailHeaders: t.Object({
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
  send_invoice_emailResponse200: t.Object(
    {
      email_logs: t.Array(EmailLogSchema, {
        example: null,
        description:
          'List of [email log](/docs/api/email_logs) objects for the send request. Each entry describes one email that was sent or attempted.\n',
      }),
    },
    { example: null },
  ),
  retrieve_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  retrieve_an_invoiceQuery: t.Object({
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
  retrieve_an_invoiceHeaders: t.Object({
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
  retrieve_an_invoiceResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  createInvoiceForItemsAndOneTimeChargesHeaders: t.Object({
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
  createInvoiceForItemsAndOneTimeChargesBody: t.Object(
    {
      customer_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'Unique ID of the customer this invoice should be created for. Either this or `subscription_id` must be provided.  \n**Note**\n\nThe invoice is [linked](/docs/api/getting-started) to the same [business entity](/docs/api/getting-started) as this customer.\n',
          deprecated: false,
        }),
      ),
      subscription_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'Unique ID of the subscription this invoice should be created for. Either this or `customer_id` must be provided.  \n**Note**\n\nThe invoice is [linked](/docs/api/getting-started) to the same [business entity](/docs/api/getting-started) as this subscription.\n',
          deprecated: false,
        }),
      ),
      currency_code: t.Optional(
        t.String({
          maxLength: 3,
          example: null,
          description: 'The currency code (ISO 4217 format) of the invoice amount.\n',
          deprecated: false,
        }),
      ),
      invoice_note: t.Optional(
        t.String({
          maxLength: 2000,
          example: null,
          description:
            'A note for this particular invoice. This, and [all other notes](/docs/api/invoices/invoice-object#notes)\nfor the invoice are displayed on the PDF invoice sent to the customer.\n',
          deprecated: false,
        }),
      ),
      remove_general_note: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Set as `true`\nto remove the [**general note**](https://www.chargebee.com/docs/invoice_notes.html#adding-general-notes)\nfrom this invoice.\n',
          default: false,
          deprecated: false,
        }),
      ),
      po_number: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description: 'Purchase Order Number for this invoice.\n',
          deprecated: false,
        }),
      ),
      coupon_ids: t.Optional(
        t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
          example: null,
          description: 'List of Coupons to be added.\n',
          deprecated: false,
        }),
      ),
      authorization_transaction_id: t.Optional(
        t.String({
          maxLength: 40,
          example: null,
          description: 'Authorization transaction to be captured.\n',
          deprecated: false,
        }),
      ),
      payment_source_id: t.Optional(
        t.String({
          maxLength: 40,
          example: null,
          description: 'Payment source to be used for this payment.\n',
          deprecated: false,
        }),
      ),
      auto_collection: t.Optional(
        t.UnionEnum(['on', 'off'], {
          example: null,
          description:
            'If specified, the customer level auto collection will be overridden.  \n**Note**\n\n* When `create_pending_invoice` is `true`, `auto_collection` cannot be passed. When the pending invoice is closed, the [subscription](/docs/api/subscriptions/subscription-object#auto_collection) `auto_collection` setting is used when available; otherwise, the [customer](/docs/api/customers/customer-object#auto_collection) `auto_collection` setting applies.\n\n* on - Whenever an invoice is created, an automatic attempt will be made to charge.\n* off - Whenever an invoice is created as payment due.\n',
          deprecated: false,
          default: undefined,
        }),
      ),
      net_term_days: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          description:
            'The [Net D](https://www.chargebee.com/docs/billing/2.0/subscriptions/net_d) value explicitly set for this invoice. Net D is the number of days within which the invoice must be paid. When this value is provided, it overrides the payment terms defined at the subscription or customer level. **Note:** This value is used only for this invoice operation and does not update the customer or subscription records.\n',
          deprecated: false,
        }),
      ),
      offline_payment_method: t.Optional(
        t.UnionEnum(
          [
            'no_preference',
            'cash',
            'check',
            'bank_transfer',
            'ach_credit',
            'sepa_credit',
            'boleto',
            'us_automated_bank_transfer',
            'eu_automated_bank_transfer',
            'uk_automated_bank_transfer',
            'jp_automated_bank_transfer',
            'mx_automated_bank_transfer',
            'custom',
          ],
          { example: null, deprecated: false, default: undefined },
        ),
      ),
      invoice_date: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          description:
            'The document date displayed on the invoice PDF. By default, it is the date of creation of the invoice or, when Metered Billing is enabled, it can be the date of closing the invoice. Provide this value to backdate the invoice (set the invoice date to a value in the past). Backdating an invoice is done for reasons such as booking revenue for a previous date or when the non-recurring charge is effective as of a past date.\n`taxes`\nand\n`line_item_taxes`\nare computed based on the tax configuration as of this date. The date should not be more than one calendar month into the past. For example, if today is 13th January, then you cannot pass a value that is earlier than 13th December.\n',
          deprecated: false,
        }),
      ),
      create_pending_invoice: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'When set to `true`, the invoice is created with `status` as `pending` and payment is not collected. The invoice can be closed later via the [close a pending invoice](/docs/api/invoices/close-a-pending-invoice) operation.  \n**Prerequisites**\n\n* [Usage-based billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/setting-up-usage-based-billing) must be enabled for the site.\n* `subscription_id` must be provided.  \n**Constraints**\n\n* Payment collection parameters cannot be passed when this parameter is `true`. This includes `payment_source_id`, `authorization_transaction_id`, `auto_collection`, `payment_method` parameters, `card` parameters, `payment_intent` parameters, and `token_id`.\n* `auto_collection` cannot be overridden on this request. When the pending invoice is closed, the [subscription](/docs/api/subscriptions/subscription-object#auto_collection) or [customer](/docs/api/customers/customer-object#auto_collection) `auto_collection` setting applies.\n',
          deprecated: false,
        }),
      ),
      token_id: t.Optional(
        t.String({
          maxLength: 40,
          example: null,
          description: 'Token generated by Chargebee.js representing payment method details.\n',
          deprecated: false,
        }),
      ),
      replace_primary_payment_source: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Indicates whether the primary payment source should be replaced with this payment source.\nIn case of Create Subscription for Customer endpoint, the default value is True. Otherwise, the default value is False.\n',
          default: false,
          deprecated: false,
        }),
      ),
      retain_payment_source: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Indicates whether the payment source should be retained for the customer.\n',
          default: true,
          deprecated: false,
        }),
      ),
      payment_initiator: t.Optional(
        t.UnionEnum(['customer', 'merchant'], {
          example: null,
          description:
            'The type of initiator to be used for the payment request triggered by this operation.\n\n* customer - Pass this value to indicate that the request is initiated by the customer\n* merchant - Pass this value to indicate that the request is initiated by the merchant\n',
          deprecated: false,
          default: undefined,
        }),
      ),
      shipping_address: t.Optional(
        t.Object(
          {
            first_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The first name of the contact.\n',
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The last name of the contact.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description: 'The email address.\n',
                deprecated: false,
              }),
            ),
            company: t.Optional(
              t.String({
                maxLength: 250,
                example: null,
                description: 'The company name.\n',
                deprecated: false,
              }),
            ),
            phone: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The phone number.\n',
                deprecated: false,
              }),
            ),
            line1: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 1\n',
                deprecated: false,
              }),
            ),
            line2: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 2\n',
                deprecated: false,
              }),
            ),
            line3: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 3\n',
                deprecated: false,
              }),
            ),
            city: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The name of the city.\n',
                deprecated: false,
              }),
            ),
            state_code: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                deprecated: false,
              }),
            ),
            state: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                deprecated: false,
              }),
            ),
            zip: t.Optional(
              t.String({
                maxLength: 20,
                example: null,
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                deprecated: false,
              }),
            ),
            country: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                deprecated: false,
              }),
            ),
            validation_status: t.Optional(
              t.UnionEnum(['not_validated', 'valid', 'partially_valid', 'invalid'], {
                example: null,
                description:
                  'The address verification status.\n\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n',
                default: 'not_validated',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for shipping_address\n', deprecated: false },
        ),
      ),
      statement_descriptor: t.Optional(
        t.Object(
          {
            descriptor: t.Optional(
              t.String({
                maxLength: 65000,
                example: null,
                description: 'Payment descriptor text\n',
                deprecated: false,
              }),
            ),
          },
          {
            example: null,
            description: 'Parameters for statement_descriptor\n',
            deprecated: false,
          },
        ),
      ),
      card: t.Optional(
        t.Object(
          {
            gateway_account_id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The gateway account in which this payment source is stored.\n',
                deprecated: false,
              }),
            ),
            first_name: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: "Cardholder's first name\n",
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: "Cardholder's last name\n",
                deprecated: false,
              }),
            ),
            number: t.Optional(
              t.String({
                maxLength: 1500,
                example: null,
                description:
                  'The credit card number without any format. If you are using [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2#getting-braintree.js)\n, you can specify the Braintree encrypted card number here.\n',
                deprecated: false,
              }),
            ),
            expiry_month: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: 1,
                maximum: 12,
                example: null,
                description: 'Card expiry month.\n',
                deprecated: false,
              }),
            ),
            expiry_year: t.Optional(
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                example: null,
                description: 'Card expiry year.\n',
                deprecated: false,
              }),
            ),
            cvv: t.Optional(
              t.String({
                maxLength: 520,
                example: null,
                description:
                  'The card verification value (CVV). If you are using [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2#getting-braintree.js)\n, you can specify the Braintree encrypted CVV here.\n',
                deprecated: false,
              }),
            ),
            preferred_scheme: t.Optional(
              t.UnionEnum(['cartes_bancaires', 'mastercard', 'visa', 'dankort'], {
                example: null,
                description:
                  "The customer's preferred card scheme for co-branded cards.  \n**Note**:\nCurrently, this parameter is supported only for Stripe, Adyen, and Chargebee Payments.\n\n* cartes_bancaires - A Cartes Bancaires card scheme.\n* mastercard - A MasterCard scheme.\n* dankort - A Dankort card scheme. Supported only for Adyen and Chargebee Payments.\n* visa - A Visa card scheme.\n",
                deprecated: false,
                default: undefined,
              }),
            ),
            billing_addr1: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 1, as available in card billing address.\n',
                deprecated: false,
              }),
            ),
            billing_addr2: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 2, as available in card billing address.\n',
                deprecated: false,
              }),
            ),
            billing_city: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'City, as available in card billing address.\n',
                deprecated: false,
              }),
            ),
            billing_state_code: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `billing_state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                deprecated: false,
              }),
            ),
            billing_state: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `billing_state_code`\nis provided.\n',
                deprecated: false,
              }),
            ),
            billing_zip: t.Optional(
              t.String({
                maxLength: 20,
                example: null,
                description: 'Postal or Zip code, as available in card billing address.\n',
                deprecated: false,
              }),
            ),
            billing_country: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                deprecated: false,
              }),
            ),
            additional_information: t.Optional(
              t.Object(
                {},
                {
                  example: null,
                  description:
                    "* `checkout_com`: While adding a new payment method using [permanent token](/docs/api/payment_sources/create-using-permanent-token) or passing raw card details to Checkout.com, `document` ID and `country_of_residence` are required to support payments through [dLocal](https://www.checkout.com/docs/previous/payments/payment-methods/cards/dlocal).\n\n  * `payer`: User related information.\n    * `country_of_residence`: This is required since the billing country associated with the user's payment method may not be the same as their country of residence. Hence the user's country of residence needs to be specified. The country code should be a [two-character ISO code](https://docs.checkout.com/resources/codes/country-codes).\n    * `document`: Document ID is the user's [identification number](https://docs.dlocal.com/api-documentation/payins-api-reference/country-reference#documents) based on their country.\n* `bluesnap`: While passing raw card details to BlueSnap, if `fraud_session_id` is added, [additional validation](https://developers.bluesnap.com/docs/fraud-prevention) is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your [BlueSnap fraud session ID](https://developers.bluesnap.com/docs/fraud-prevention#section-implementing-device-data-collector) required to perform anti-fraud validation.\n* `braintree`: While passing raw card details to Braintree, your `fraud_merchant_id` and the user's `device_session_id` can be added to perform [additional validation](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n    * `fraud_merchant_id`: Your [merchant ID](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) for fraud detection.\n* `chargebee_payments`: While passing raw card details to Chargebee Payments, if `fraud_session_id` is added, additional validation is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your Chargebee Payments fraud session ID required to perform anti-fraud validation.\n* `bank_of_america`: While passing raw card details to Bank of America, your user's `device_session_id` can be added to perform additional validation and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n* `ecentric`: This parameter is used to verify and process payment method details in Ecentric. If the `merchant_id` parameter is included, Chargebee will vault it / perform a lookup and verification against this `merchant_id`, overriding the one configured in Chargebee. If tokens and processing occur in the same Merchant GUID, you can just skip this part.\n\n  * `merchant_id`: Merchant GUID where the card is vaulted or need to be vaulted.\n* `ebanx`: While passing raw card details to EBANX, the user's `document` is required for some countries and `device_session_id` can be added to perform [additional validation](https://developer.ebanx.com/docs/payments/guides/features/device-fingerprint#device-fingerprint) and avoid fraudulent transactions.\n\n  * `payer`: User related information.\n    * `document`: Document is the user's identification number based on their country.\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device\n",
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for card\n', deprecated: false },
        ),
      ),
      bank_account: t.Optional(
        t.Object(
          {
            gateway_account_id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The gateway account in which this payment source is stored.\n',
                deprecated: false,
              }),
            ),
            iban: t.Optional(
              t.String({
                minLength: 10,
                maxLength: 50,
                example: null,
                description:
                  "Account holder's International Bank Account Number. For the [GoCardless](https://www.chargebee.com/docs/gocardless.html)\nplatform, this can be the [local bank details](https://developer.gocardless.com/api-reference/#appendix-local-bank-details)\n",
                deprecated: false,
              }),
            ),
            first_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description:
                  "Account holder's first name as per bank account. If not passed, details from customer details will be considered.\n",
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description:
                  "Account holder's last name as per bank account. If not passed, details from customer details will be considered.\n",
                deprecated: false,
              }),
            ),
            company: t.Optional(
              t.String({
                maxLength: 250,
                example: null,
                description:
                  "Account holder's company name as per bank account. If not passed, details from customer details will be considered.\n",
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description:
                  "Account holder's email address. If not passed, details from customer details will be considered. All Direct Debit compliant emails will be sent to this email address.\n",
                deprecated: false,
              }),
            ),
            phone: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'Phone number of the account holder that is linked to the bank account.\n',
                deprecated: false,
              }),
            ),
            bank_name: t.Optional(
              t.String({
                maxLength: 100,
                example: null,
                description: "Name of account holder's bank.\n",
                deprecated: false,
              }),
            ),
            account_number: t.Optional(
              t.String({
                minLength: 4,
                maxLength: 17,
                example: null,
                description: "Account holder's bank account number.\n",
                deprecated: false,
              }),
            ),
            routing_number: t.Optional(
              t.String({
                minLength: 3,
                maxLength: 9,
                example: null,
                description: 'Bank account routing number.\n',
                deprecated: false,
              }),
            ),
            bank_code: t.Optional(
              t.String({
                maxLength: 20,
                example: null,
                description: 'Indicates the bank code.\n',
                deprecated: false,
              }),
            ),
            account_type: t.Optional(
              t.UnionEnum(['checking', 'savings', 'business_checking', 'current'], {
                example: null,
                description:
                  'Represents the account type used to create a payment source. Available for [Authorize.net](https://www.authorize.net/)\nACH and Razorpay NetBanking users only. If not passed, account type is taken as null.\n\n* checking - Checking Account\n* business_checking - Business Checking Account\n* savings - Savings Account\n* current - Current Account\n',
                deprecated: false,
                default: undefined,
              }),
            ),
            account_holder_type: t.Optional(
              t.UnionEnum(['individual', 'company'], {
                example: null,
                description:
                  'For Stripe ACH users only. Indicates the account holder type.\n\n* individual - Individual Account.\n* company - Company Account.\n',
                deprecated: false,
                default: undefined,
              }),
            ),
            echeck_type: t.Optional(
              t.UnionEnum(['web', 'ppd', 'ccd'], {
                example: null,
                description:
                  'For Authorize.net ACH users only. Indicates the type of eCheck.\n\n* ppd - Payment Authorization is prearranged between the customer and the merchant.\n* ccd - Payment Authorization agreement from the corporate customer is required. Applicable for business_checking account_type.\n* web - Payment Authorization obtained from the customer via the internet.\n',
                deprecated: false,
                default: undefined,
              }),
            ),
            issuing_country: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  '[two-letter(alpha2)](https://www.iso.org/iso-3166-country-codes.html)\nISO country code. Required when local bank details are provided, and not IBAN.\n',
                deprecated: false,
              }),
            ),
            swedish_identity_number: t.Optional(
              t.String({
                minLength: 10,
                maxLength: 12,
                example: null,
                description:
                  "For GoCardless Autogiro users only. The civic/company number (personnummer, samordningsnummer, or organisationsnummer) of the customer. Must be supplied if the customer's bank account is denominated in Swedish krona (SEK). This field cannot be changed once it has been set.\n",
                deprecated: false,
              }),
            ),
            billing_address: t.Optional(
              t.Object(
                {},
                {
                  example: null,
                  description:
                    'The billing address associated with the bank account. The value is a JSON object with the following keys and their values:- `first_name`:(string, max chars=150) The first name of the contact.\n\n* `last_name`:(string, max chars=150) The last name of the contact.\n* `company_name`:(string, max chars=250) The company name for the address.\n* `line1`:(string, max chars=180) The first line of the address.\n* `line2`:(string, max chars=180) The second line of the address.\n* `country`:(string) The name of the country for the address.\n* `country_code`:(string, max chars=50) The two-letter, [ISO 3166 alpha-2](https://www.iso.org/iso-3166-country-codes.html) country code for the address.\n* `state`:(string, max chars=50) The name of the state or province for the address. When not provided, this is set automatically for US, Canada, India, and UAE.\n* `state_code`:(string, max chars=50) The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code/) without the country prefix. This is supported for USA, Canada, India, and UAE. For instance, for Arizona (USA), set state_code as `AZ` (not `US-AZ`). For Tamil Nadu (India), set as `TN` (not `IN-TN`). For British Columbia (Canada), set as `BC` (not `CA-BC`). For Dubai (UAE), set as `DU` (not `AE-DU`).\n* `city`:(string, max chars=50) The city name for the address.\n* `postal_code`:(string, max chars=20) The postal or ZIP code for the address.\n* `phone`:(string, max chars=50) The contact phone number for the address.\n* `email`:(string, max chars=70) The contact email address for the address.\n',
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for bank_account\n', deprecated: false },
        ),
      ),
      payment_method: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.UnionEnum(
                [
                  'card',
                  'paypal_express_checkout',
                  'amazon_payments',
                  'direct_debit',
                  'generic',
                  'alipay',
                  'unionpay',
                  'apple_pay',
                  'wechat_pay',
                  'ideal',
                  'google_pay',
                  'sofort',
                  'bancontact',
                  'giropay',
                  'dotpay',
                  'upi',
                  'netbanking_emandates',
                  'venmo',
                  'pay_to',
                  'faster_payments',
                  'sepa_instant_transfer',
                  'automated_bank_transfer',
                  'klarna_pay_now',
                  'online_banking_poland',
                  'payconiq_by_bancontact',
                  'electronic_payment_standard',
                  'kbc_payment_button',
                  'pay_by_bank',
                  'trustly',
                  'stablecoin',
                  'kakao_pay',
                  'naver_pay',
                  'revolut_pay',
                  'cash_app_pay',
                  'twint',
                  'go_pay',
                  'grab_pay',
                  'pay_co',
                  'after_pay',
                  'swish',
                  'payme',
                  'pix',
                  'klarna',
                  'alipay_hk',
                  'paypay',
                  'gcash',
                  'south_korean_cards',
                  'paynow',
                  'bizum',
                  'promptpay',
                  'dana',
                  'touch_n_go',
                  'tamara',
                  'qpay',
                  'ovo',
                  'momo',
                  'mercado_pago',
                  'nequi',
                  'nupay',
                  'picpay',
                  'thai_qr',
                  'blik',
                  'fpx',
                  'wero',
                  'p24',
                  'affirm_pay',
                  'rakuten_pay',
                ],
                {
                  example: null,
                  description:
                    "The type of payment method. For more details refer [Update payment method for a customer](/docs/api/customers/update-payment-method-for-a-customer)\nAPI under Customer resource.\n\n* grab_pay - Payments made via GrabPay\n* go_pay - Payments made via GoPay\n* nequi - Payments made via Nequi.\n* google_pay - Payments made via Google Pay.\n* after_pay - Payments made via Afterpay\n* qpay - Payments made via Qpay.\n* pix - Payments made via Pix\n* pay_by_bank - Pay By Bank\n* sofort - Payments made via Sofort.\n* twint - Payments made via Twint\n* netbanking_emandates - Netbanking (eMandates) Payments.\n* apple_pay - Payments made via Apple Pay.\n* unionpay - Payments made via UnionPay.\n* giropay - Payments made via giropay.\n* direct_debit - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* rakuten_pay - Payments made via Rakuten Pay.\n* ovo - Payments made via OVO.\n* mercado_pago - Payments made via Mercado Pago.\n* paypay - Payments made via PayPay\n* south_korean_cards - Payments made via South Korean Cards\n* bancontact - Payments made via Bancontact Card.\n* upi - UPI Payments.\n* revolut_pay - Payments made via Revolut Pay.\n* stablecoin - Payments made via Stablecoin.\n* alipay -\n  Payments made via Alipay.  \n  This payment source is deprecated.\n* tamara - Payments made via Tamara.\n* payme - Payments made via PayMe\n* pay_to - Payments made via PayTo\n* pay_co - Payments made via PayCo\n* picpay - Payments made via PicPay.\n* kakao_pay - Payments made via Kakao Pay.\n* fpx - Payments made via FPX.\n* wechat_pay -\n  Payments made via WeChat Pay.  \n  This payment source is deprecated.\n* sepa_instant_transfer - Payments made via Sepa Instant Transfer\n* dotpay - Payments made via Dotpay.\n* p24 - Payments made via Przelewy24 (P24).\n* klarna - Payments made via Klarna.\n* paypal_express_checkout - Payments made via PayPal Express Checkout.\n* ideal - Payments made via iDEAL.\n* affirm_pay - Payments made via Affirm Pay.\n* electronic_payment_standard - Electronic Payment Standard\n* generic - Payments made via Generic Payment Method.\n* klarna_pay_now - Payments made via Klarna Pay Now\n* faster_payments - Payments made via Faster Payments\n* thai_qr - Payments made via Thai QR.\n* swish - Payments made via Swish\n* venmo - Payments made via Venmo\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* naver_pay - Payments made via Naver Pay.\n* wero - Payments made via Wero.\n* touch_n_go - Payments made via Touch 'n Go.\n* momo - Payments made via MoMo.\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* automated_bank_transfer - Represents virtual bank account using which the payment will be done.\n* amazon_payments - Payments made via Amazon Payments.\n* gcash - Payments made via GCash.\n* card - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* online_banking_poland - Payments made via Online Banking Poland\n* nupay - Payments made via NuPay.\n* trustly - Trustly\n* kbc_payment_button - KBC Payment Button\n* alipay_hk - Payments made via Alipay HK.\n* cash_app_pay - Payments made via Cash App Pay.\n",
                  deprecated: false,
                  default: undefined,
                },
              ),
            ),
            gateway_account_id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The gateway account in which this payment source is stored.\n',
                deprecated: false,
              }),
            ),
            reference_id: t.Optional(
              t.String({
                maxLength: 200,
                example: null,
                description:
                  "The reference id. In the case of Amazon and PayPal this will be the *billing agreement id* .\nFor GoCardless direct debit this will be 'mandate id'. In the case of card this will be the identifier provided by the gateway/card vault for the specific payment method resource. **Note:**\nThis is not the one-time temporary token provided by gateways like Stripe.\n\nFor more details refer [Update payment method for a customer](/docs/api/customers/update-payment-method-for-a-customer)\nAPI under Customer resource.\n",
                deprecated: false,
              }),
            ),
            tmp_token: t.Optional(
              t.String({
                maxLength: 65000,
                example: null,
                description:
                  'Single-use tokens created by payment gateways. In Stripe, a single-use token is created for Apple Pay Wallet, card details or direct debit. In Braintree, a nonce is created for Apple Pay Wallet, PayPal, or card details. In Authorize.Net, a nonce is created for card details. In Adyen, an encrypted data is created from the card details.\n',
                deprecated: false,
              }),
            ),
            issuing_country: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  '[ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, then `XI`\n(the code for **United Kingdom - Northern Ireland**\n) is available as an option.\n',
                deprecated: false,
              }),
            ),
            additional_information: t.Optional(
              t.Object(
                {},
                {
                  example: null,
                  description:
                    "* `checkout_com`: While adding a new payment method using [permanent token](/docs/api/payment_sources/create-using-permanent-token) or passing raw card details to Checkout.com, `document` ID and `country_of_residence` are required to support payments through [dLocal](https://www.checkout.com/docs/previous/payments/payment-methods/cards/dlocal).\n\n  * `payer`: User related information.\n    * `country_of_residence`: This is required since the billing country associated with the user's payment method may not be the same as their country of residence. Hence the user's country of residence needs to be specified. The country code should be a [two-character ISO code](https://docs.checkout.com/resources/codes/country-codes).\n    * `document`: Document ID is the user's [identification number](https://docs.dlocal.com/api-documentation/payins-api-reference/country-reference#documents) based on their country.\n* `bluesnap`: While passing raw card details to BlueSnap, if `fraud_session_id` is added, [additional validation](https://developers.bluesnap.com/docs/fraud-prevention) is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your [BlueSnap fraud session ID](https://developers.bluesnap.com/docs/fraud-prevention#section-implementing-device-data-collector) required to perform anti-fraud validation.\n* `braintree`: While passing raw card details to Braintree, your `fraud_merchant_id` and the user's `device_session_id` can be added to perform [additional validation](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n    * `fraud_merchant_id`: Your [merchant ID](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) for fraud detection.\n* `chargebee_payments`: While passing raw card details to Chargebee Payments, if `fraud_session_id` is added, additional validation is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your Chargebee Payments fraud session ID required to perform anti-fraud validation.\n* `bank_of_america`: While passing raw card details to Bank of America, your user's `device_session_id` can be added to perform additional validation and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n* `ecentric`: This parameter is used to verify and process payment method details in Ecentric. If the `merchant_id` parameter is included, Chargebee will vault it / perform a lookup and verification against this `merchant_id`, overriding the one configured in Chargebee. If tokens and processing occur in the same Merchant GUID, you can just skip this part.\n\n  * `merchant_id`: Merchant GUID where the card is vaulted or need to be vaulted.\n* `ebanx`: While passing raw card details to EBANX, the user's `document` is required for some countries and `device_session_id` can be added to perform [additional validation](https://developer.ebanx.com/docs/payments/guides/features/device-fingerprint#device-fingerprint) and avoid fraudulent transactions.\n\n  * `payer`: User related information.\n    * `document`: Document is the user's identification number based on their country.\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device\n",
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for payment_method\n', deprecated: false },
        ),
      ),
      payment_intent: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description:
                  "Identifier for PaymentIntent generated by Chargebee.js. Applicable only when you are using Chargebee.js for completing the 3DS flow. The PaymentIntent should be in 'authorized' state while passing it here. You need not pass other PaymentIntent parameters if this is passed.\n",
                deprecated: false,
              }),
            ),
            gateway_account_id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The gateway account used for performing the 3DS flow.\n',
                deprecated: false,
              }),
            ),
            gw_token: t.Optional(
              t.String({
                maxLength: 65000,
                example: null,
                description:
                  'Identifier for 3DS transaction/verification object at the gateway. Can be passed only after successfully completing the 3DS flow. Refer [3DS implementation in Chargebee](/docs/api/3ds_card_payments)\nto find out the gateway-specific gw_token format. Applicable when you are using gateway APIs directly for completing the 3DS flow.\n',
                deprecated: false,
              }),
            ),
            payment_method_type: t.Optional(
              t.UnionEnum(
                [
                  'card',
                  'ideal',
                  'sofort',
                  'bancontact',
                  'google_pay',
                  'dotpay',
                  'giropay',
                  'apple_pay',
                  'upi',
                  'netbanking_emandates',
                  'paypal_express_checkout',
                  'direct_debit',
                  'boleto',
                  'venmo',
                  'amazon_payments',
                  'pay_to',
                  'faster_payments',
                  'sepa_instant_transfer',
                  'klarna_pay_now',
                  'online_banking_poland',
                  'payconiq_by_bancontact',
                  'electronic_payment_standard',
                  'kbc_payment_button',
                  'pay_by_bank',
                  'trustly',
                  'stablecoin',
                  'kakao_pay',
                  'naver_pay',
                  'revolut_pay',
                  'cash_app_pay',
                  'wechat_pay',
                  'alipay',
                  'twint',
                  'go_pay',
                  'grab_pay',
                  'pay_co',
                  'after_pay',
                  'swish',
                  'payme',
                  'pix',
                  'klarna',
                  'alipay_hk',
                  'paypay',
                  'gcash',
                  'south_korean_cards',
                  'paynow',
                  'bizum',
                  'promptpay',
                  'dana',
                  'touch_n_go',
                  'tamara',
                  'qpay',
                  'ovo',
                  'momo',
                  'mercado_pago',
                  'nequi',
                  'nupay',
                  'picpay',
                  'thai_qr',
                  'blik',
                  'fpx',
                  'wero',
                  'p24',
                  'affirm_pay',
                  'rakuten_pay',
                ],
                {
                  example: null,
                  description:
                    "The list of payment method types (For example, card, ideal, sofort, bancontact, etc.) this Payment Intent is allowed to use. If payment method type is empty, Card is taken as the default type for all gateways except Razorpay.\n\n* card - card\n* twint - Payments made via Twint\n* dotpay - dotpay\n* faster_payments -\n* upi - upi\n* kbc_payment_button - KBC Payment Button\n* klarna - Payments made via Klarna.\n* payme - Payments made via PayMe\n* google_pay - google_pay\n* paypal_express_checkout - paypal_express_checkout\n* pix - Pix\n* klarna_pay_now - Klarna Pay Now\n* ideal - ideal\n* picpay - Payments made via PicPay.\n* ovo - Payments made via OVO.\n* boleto - boleto\n* wechat_pay - Payments made via WeChat Pay.\n* after_pay - Payments made via Afterpay\n* grab_pay - Payments made via GrabPay\n* mercado_pago - Payments made via Mercado Pago.\n* direct_debit - direct_debit\n* sepa_instant_transfer -\n* bancontact - bancontact\n* touch_n_go - Payments made via Touch 'n Go.\n* qpay - Payments made via Qpay.\n* momo - Payments made via MoMo.\n* affirm_pay - Payments made via Affirm Pay.\n* kakao_pay - Payments made via Kakao Pay.\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* south_korean_cards - Payments made via South Korean Cards\n* swish - Payments made via Swish\n* thai_qr - Payments made via Thai QR.\n* go_pay - Payments made via GoPay\n* trustly - Trustly\n* naver_pay - Payments made via Naver Pay.\n* stablecoin - Payments made via Stablecoin.\n* venmo -\n* alipay - Payments made via Alipay.\n* tamara - Payments made via Tamara.\n* pay_to -\n* pay_co - Payments made via PayCo\n* cash_app_pay - Payments made via Cash App Pay.\n* rakuten_pay - Payments made via Rakuten Pay.\n* alipay_hk - Payments made via Alipay HK.\n* netbanking_emandates - netbanking_emandates\n* nequi - Payments made via Nequi.\n* paypay - PayPay\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* p24 - Payments made via Przelewy24 (P24).\n* electronic_payment_standard - Electronic Payment Standard\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* apple_pay - apple_pay\n* online_banking_poland - Online Banking Poland\n* gcash - Payments made via GCash.\n* nupay - Payments made via NuPay.\n* giropay - giropay\n* sofort - sofort\n* amazon_payments - amazon_payments\n* fpx - Payments made via FPX.\n* revolut_pay - Payments made via Revolut Pay.\n",
                  deprecated: false,
                  default: undefined,
                },
              ),
            ),
            reference_id: t.Optional(
              t.String({
                maxLength: 65000,
                example: null,
                description:
                  'Identifier for Braintree permanent token. Applicable when you are using Braintree APIs for completing the 3DS flow.\n',
                deprecated: false,
              }),
            ),
            additional_information: t.Optional(
              t.Object(
                {},
                {
                  example: null,
                  description:
                    "* `checkout_com`: While adding a new payment method using [permanent token](/docs/api/payment_sources/create-using-permanent-token) or passing raw card details to Checkout.com, `document` ID and `country_of_residence` are required to support payments through [dLocal](https://www.checkout.com/docs/previous/payments/payment-methods/cards/dlocal).\n\n  * `payer`: User related information.\n    * `country_of_residence`: This is required since the billing country associated with the user's payment method may not be the same as their country of residence. Hence the user's country of residence needs to be specified. The country code should be a [two-character ISO code](https://docs.checkout.com/resources/codes/country-codes).\n    * `document`: Document ID is the user's [identification number](https://docs.dlocal.com/api-documentation/payins-api-reference/country-reference#documents) based on their country.\n* `bluesnap`: While passing raw card details to BlueSnap, if `fraud_session_id` is added, [additional validation](https://developers.bluesnap.com/docs/fraud-prevention) is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your [BlueSnap fraud session ID](https://developers.bluesnap.com/docs/fraud-prevention#section-implementing-device-data-collector) required to perform anti-fraud validation.\n* `braintree`: While passing raw card details to Braintree, your `fraud_merchant_id` and the user's `device_session_id` can be added to perform [additional validation](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n    * `fraud_merchant_id`: Your [merchant ID](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) for fraud detection.\n* `chargebee_payments`: While passing raw card details to Chargebee Payments, if `fraud_session_id` is added, additional validation is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your Chargebee Payments fraud session ID required to perform anti-fraud validation.\n* `bank_of_america`: While passing raw card details to Bank of America, your user's `device_session_id` can be added to perform additional validation and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n* `ecentric`: This parameter is used to verify and process payment method details in Ecentric. If the `merchant_id` parameter is included, Chargebee will vault it / perform a lookup and verification against this `merchant_id`, overriding the one configured in Chargebee. If tokens and processing occur in the same Merchant GUID, you can just skip this part.\n\n  * `merchant_id`: Merchant GUID where the card is vaulted or need to be vaulted.\n* `ebanx`: While passing raw card details to EBANX, the user's `document` is required for some countries and `device_session_id` can be added to perform [additional validation](https://developer.ebanx.com/docs/payments/guides/features/device-fingerprint#device-fingerprint) and avoid fraudulent transactions.\n\n  * `payer`: User related information.\n    * `document`: Document is the user's identification number based on their country.\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device\n",
                  deprecated: false,
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for payment_intent\n', deprecated: false },
        ),
      ),
      item_prices: t.Optional(
        t.Object(
          {
            item_price_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description: 'A unique ID for your system to identify the item price.\n',
              }),
            ),
            quantity: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'Item price quantity\n' },
              ),
            ),
            quantity_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 33, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
              }),
            ),
            unit_price: t.Optional(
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
                    'The price or per-unit-price of the item price. By default, it is the [value set](/docs/api/item_prices/item_price-object#price)\nfor the `item_price`.\nThis is only applicable when the `pricing_model`\nof the `item_price`\nis `flat_fee`\nor `per_unit`.\nThe value depends on the [type of currency](/docs/api/getting-started)\n.\n',
                },
              ),
            ),
            unit_price_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 39, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the price or per-unit price of the plan. The value is in major units of the currency. Always returned when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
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
                {
                  example: null,
                  description: 'The time when the service period for the item starts.\n',
                },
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
                {
                  example: null,
                  description: 'The time when the service period for the item ends.\n',
                },
              ),
            ),
            description: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 250, example: null, deprecated: false }), {
                example: null,
                description:
                  'The line item name to display on the invoice for this charge item.  \n**Default value**\n\n* The invoice name defined for the item in the product catalog.\n',
              }),
            ),
            entity_description: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 2000, example: null, deprecated: false }), {
                example: null,
                description:
                  'Descriptive text displayed below the line item name on the invoice for this charge item.  \n**Default value**\n\n* The [item price description](/docs/api/item_prices/item_price-object#description) from the product catalog.\n',
              }),
            ),
          },
          { example: null, description: 'Parameters for item_prices\n', deprecated: false },
        ),
      ),
      item_tiers: t.Optional(
        t.Object(
          {
            item_price_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description: 'The id of the item price to which this tier belongs.\n',
              }),
            ),
            starting_unit: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'The lowest value in the quantity tier.\n' },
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
                { example: null, description: 'The highest value in the quantity tier.\n' },
              ),
            ),
            price: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: null,
                  default: 0,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nThe total cost for the item price when the `pricing_model`\nis `stairstep`.\nThe value is in the minor unit of the currency.\n',
                },
              ),
            ),
            starting_unit_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 33, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
              }),
            ),
            ending_unit_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 33, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
              }),
            ),
            price_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 39, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
              }),
            ),
            pricing_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['per_unit', 'flat_fee', 'package'], {
                  example: null,
                  description:
                    'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            package_size: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for item_tiers\n', deprecated: false },
        ),
      ),
      charges: t.Optional(
        t.Object(
          {
            entity_description: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 2000, example: null, deprecated: false }), {
                example: null,
                description:
                  'Descriptive text for this one-time charge displayed on the invoice, shown below the line item name.\n',
              }),
            ),
            amount: t.Optional(
              t.ArrayQuery(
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
                    'The amount to be charged. The unit depends on the [type of currency](/docs/api/getting-started)\n.\n',
                },
              ),
            ),
            amount_in_decimal: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 39, example: null, deprecated: false }), {
                example: null,
                description:
                  'The decimal representation of the amount for the [one-time charge](https://www.chargebee.com/docs/charges.html#one-time-charges ).\nProvide the value in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
              }),
            ),
            description: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 250, example: null, deprecated: false }), {
                example: null,
                description:
                  'The name of this one-time charge as displayed on the invoice line item.\n',
              }),
            ),
            taxable: t.Optional(
              t.ArrayQuery(t.BooleanString({ example: null, default: true, deprecated: false }), {
                example: null,
                description: 'The amount to be charged is taxable or not.\n',
              }),
            ),
            tax_profile_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Tax profile of the charge.\n',
              }),
            ),
            avalara_tax_code: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  "The Avalara tax codes to which items are mapped to should be provided here. Applicable only if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html)\n.\n",
              }),
            ),
            hsn_code: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  "The [HSN code](https://cbic-gst.gov.in/gst-goods-services-rates.html)\nto which the item is mapped for calculating the customer's tax in India. Applicable only when both of the following conditions are true:\n\n* [**India**](https://www.chargebee.com/docs/indian-gst.html#configuring-indian-gst) has been enabled as a **Tax Region**. (An error is returned when this condition is not true.)\n* The [**AvaTax for Sales** integration](https://www.chargebee.com/docs/avalara.html) has been enabled in Chargebee.\n",
              }),
            ),
            taxjar_product_code: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  "The TaxJar product codes to which items are mapped to should be provided here. Applicable only if you use Chargebee's [TaxJar integration](https://www.chargebee.com/docs/taxjar.html)\n.\n",
              }),
            ),
            avalara_sale_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['wholesale', 'retail', 'consumed', 'vendor_use'], {
                  example: null,
                  description:
                    "Indicates the type of sale carried out. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* vendor_use - Transaction is for an item that is subject to vendor use tax\n* retail - Transaction is a sale to an end user\n* consumed - Transaction is for an item that is consumed directly\n* wholesale - Transaction is a sale to another company that will resell your product or service to another consumer\n",
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            avalara_transaction_type: t.Optional(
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
                    "Indicates the type of product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
                },
              ),
            ),
            avalara_service_type: t.Optional(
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
                    "Indicates the type of service for the product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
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
                {
                  example: null,
                  description: 'The time when the service period for the charge starts.\n',
                },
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
                {
                  example: null,
                  description: 'The time when the service period for the charge ends.\n',
                },
              ),
            ),
          },
          { example: null, description: 'Parameters for charges\n', deprecated: false },
        ),
      ),
      notes_to_remove: t.Optional(
        t.Object(
          {
            entity_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(
                  [
                    'customer',
                    'subscription',
                    'coupon',
                    'plan_item_price',
                    'addon_item_price',
                    'charge_item_price',
                  ],
                  {
                    example: null,
                    description:
                      'Type of entity to which the [note](/docs/api/invoices/invoice-object#notes)\nbelongs. To remove the general note, use the `remove_general_note`\nparameter.\n\n* charge_item_price - Indicates that this line item is based on charge Item Price\n* plan_item_price - Indicates that this line item is based on plan Item Price\n* coupon - Entity that represents a coupon.\n* addon_item_price - Indicates that this line item is based on addon Item Price\n* customer - Entity that represents a customer.\n* subscription - Entity that represents a subscription of customer.\n',
                    deprecated: false,
                    default: undefined,
                  },
                ),
                { example: null },
              ),
            ),
            entity_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  'Unique identifier of the [note](/docs/api/invoices/invoice-object#notes)\n.\n',
              }),
            ),
          },
          { example: null, description: 'Parameters for notes_to_remove\n', deprecated: false },
        ),
      ),
      tax_providers_fields: t.Optional(
        t.Object(
          {
            provider_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Name of the tax provider currently supported.\n',
              }),
            ),
            field_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'Field id of the attribute which tax vendor has provided while getting onboarded with us.\n',
              }),
            ),
            field_value: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'The value of the corresponding tax field.\n',
              }),
            ),
          },
          {
            example: null,
            description: 'Parameters for tax_providers_fields\n',
            deprecated: false,
          },
        ),
      ),
      discounts: t.Optional(
        t.Object(
          {
            percentage: t.Optional(
              t.ArrayQuery(
                t.Numeric({
                  format: 'double',
                  minimum: 0.01,
                  maximum: 100,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'The percentage of the original amount that should be deducted from it.\n',
                },
              ),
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
                    'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                },
              ),
            ),
            quantity: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                },
              ),
            ),
            apply_on: t.ArrayQuery(
              t.UnionEnum(['invoice_amount', 'specific_item_price'], {
                example: null,
                description:
                  'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                deprecated: false,
                default: undefined,
              }),
              { example: null },
            ),
            item_price_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
              }),
            ),
          },
          { example: null, description: 'Parameters for discounts\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  createInvoiceForItemsAndOneTimeChargesResponse200: t.Object(
    { invoice: InvoiceSchema },
    { example: null },
  ),
  update_invoice_detailsParams: t.Object({ 'invoice-id': t.String() }),
  update_invoice_detailsHeaders: t.Object({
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
  update_invoice_detailsBody: t.Object(
    {
      vat_number: t.Optional(
        t.String({
          maxLength: 20,
          example: null,
          description:
            'VAT/ Tax registration number of the customer. [Learn more](https://www.chargebee.com/docs/tax.html#capture-tax-registration-number)\n.\n',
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
      po_number: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description: 'Purchase Order Number for this invoice.\n',
          deprecated: false,
        }),
      ),
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description:
            'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
          deprecated: false,
        }),
      ),
      billing_address: t.Optional(
        t.Object(
          {
            first_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The first name of the billing contact.\n',
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The last name of the billing contact.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description: 'The email address.\n',
                deprecated: false,
              }),
            ),
            company: t.Optional(
              t.String({
                maxLength: 250,
                example: null,
                description: 'The company name.\n',
                deprecated: false,
              }),
            ),
            phone: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The phone number.\n',
                deprecated: false,
              }),
            ),
            line1: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 1\n',
                deprecated: false,
              }),
            ),
            line2: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 2\n',
                deprecated: false,
              }),
            ),
            line3: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 3\n',
                deprecated: false,
              }),
            ),
            city: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The name of the city.\n',
                deprecated: false,
              }),
            ),
            state_code: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                deprecated: false,
              }),
            ),
            state: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                deprecated: false,
              }),
            ),
            zip: t.Optional(
              t.String({
                maxLength: 20,
                example: null,
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                deprecated: false,
              }),
            ),
            country: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                deprecated: false,
              }),
            ),
            validation_status: t.Optional(
              t.UnionEnum(['not_validated', 'valid', 'partially_valid', 'invalid'], {
                example: null,
                description:
                  'The address verification status.\n\n* invalid - Address is invalid.\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* not_validated - Address is not yet validated.\n',
                default: 'not_validated',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for billing_address\n', deprecated: false },
        ),
      ),
      shipping_address: t.Optional(
        t.Object(
          {
            first_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The first name of the contact.\n',
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The last name of the contact.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description: 'The email address.\n',
                deprecated: false,
              }),
            ),
            company: t.Optional(
              t.String({
                maxLength: 250,
                example: null,
                description: 'The company name.\n',
                deprecated: false,
              }),
            ),
            phone: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The phone number.\n',
                deprecated: false,
              }),
            ),
            line1: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 1\n',
                deprecated: false,
              }),
            ),
            line2: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 2\n',
                deprecated: false,
              }),
            ),
            line3: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 3\n',
                deprecated: false,
              }),
            ),
            city: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The name of the city.\n',
                deprecated: false,
              }),
            ),
            state_code: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                deprecated: false,
              }),
            ),
            state: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                deprecated: false,
              }),
            ),
            zip: t.Optional(
              t.String({
                maxLength: 20,
                example: null,
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                deprecated: false,
              }),
            ),
            country: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                deprecated: false,
              }),
            ),
            validation_status: t.Optional(
              t.UnionEnum(['not_validated', 'valid', 'partially_valid', 'invalid'], {
                example: null,
                description:
                  'The address verification status.\n\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n',
                default: 'not_validated',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for shipping_address\n', deprecated: false },
        ),
      ),
      statement_descriptor: t.Optional(
        t.Object(
          {
            descriptor: t.Optional(
              t.String({
                maxLength: 65000,
                example: null,
                description:
                  'A description of the transaction that helps your customer easily recognize it.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: '', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  update_invoice_detailsResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  record_an_invoice_paymentParams: t.Object({ 'invoice-id': t.String() }),
  record_an_invoice_paymentHeaders: t.Object({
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
  record_an_invoice_paymentBody: t.Object(
    {
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description: 'Remarks, if any, on the payment.\n',
          deprecated: false,
        }),
      ),
      transaction: t.Optional(
        t.Object(
          {
            amount: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: null,
                description:
                  'The payment transaction amount.  \n**Default value**\n\n* If not specified, the [`amount_due`](/docs/api/invoices/invoice-object#amount_due) on the invoice is considered as the payment amount.\n',
                deprecated: false,
              }),
            ),
            payment_method: t.UnionEnum(['cash', 'check', 'bank_transfer', 'other', 'custom'], {
              example: null,
              description:
                'The payment method of this transaction\n\n* cash - Cash\n* other - Payment Methods other than the above types\n* custom -\n  Custom payment method.  \n  **Prerequisite**\n\n  * [Custom payment methods](https://app.chargebee.com/login?forward=https://app.chargebee.com/request_access/custom-payment-methods&ref=feature) must be enabled in Chargebee Billing.\n* check - Check\n* bank_transfer - Bank Transfer\n',
              deprecated: false,
              default: undefined,
            }),
            reference_number: t.Optional(
              t.String({
                maxLength: 100,
                example: null,
                description:
                  "The reference number for this transaction. e.g check number in case of 'check' payments.\n",
                deprecated: false,
              }),
            ),
            custom_payment_method_id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'A unique identifier for the custom payment method of this transaction.  \n**Prerequisite**\n\n* The `transaction[payment_method]` is `custom`.\n',
                deprecated: false,
              }),
            ),
            id_at_gateway: t.Optional(
              t.String({
                maxLength: 100,
                example: null,
                description: 'The id with which this transaction is referred in gateway.\n',
                deprecated: false,
              }),
            ),
            status: t.Optional(
              t.UnionEnum(['success', 'failure', 'late_failure'], {
                example: null,
                description:
                  "The status of this transaction.\n\n* late_failure -\n  Indicates that a previously successful payment transaction has failed due to a late failure notification from the payment gateway. Common reasons include insufficient funds or a closed bank account.\n  Pass the `transaction[error_code]` and `transaction[error_text]` to identify the reason for failure.\n  The `amount_due` on the invoice or the customer's `excess_payments` balance is not affected when this status is set.\n* failure -\n  Transaction failed. Pass the `transaction[error_code]` and `transaction[error_text]` to identify the reason for failure.\n  The `amount_due` on the invoice or the customer's `excess_payments` balance is not affected when this status is set.\n* success -\n  The transaction was successful.  \n  **Impacts**\n\n  * The `amount_due` on the invoice is decreased by the `transaction[amount]`.\n  * If the `transaction[amount]` is greater than the `amount_due`, the excess amount is added to the customer's [`excess_payments`](/docs/api/customers/customer-object#excess_payments) balance.\n",
                deprecated: false,
                default: undefined,
              }),
            ),
            date: t.Optional(
              t.Integer({
                format: 'unix-time',
                maximum: 9007199254740991,
                example: null,
                description: 'Indicates when this transaction occurred.\n',
                deprecated: false,
              }),
            ),
            error_code: t.Optional(
              t.String({
                maxLength: 100,
                example: null,
                description:
                  'Error code for the transaction failure. This is typically set by the payment gateway when a transaction fails.  \n**Prerequisite**\n\n* The `transaction[status]` is `failure` or `late_failure`.\n',
                deprecated: false,
              }),
            ),
            error_text: t.Optional(
              t.String({
                maxLength: 65000,
                example: null,
                description:
                  'Error message for transaction failure. This is typically set by the payment gateway when a transaction fails.  \n**Prerequisite**\n\n* The `transaction[status]` is `failure` or `late_failure`.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for transaction\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  record_an_invoice_paymentResponse200: t.Object(
    { invoice: InvoiceSchema, transaction: TransactionSchema },
    { example: null },
  ),
  delete_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  delete_an_invoiceHeaders: t.Object({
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
  delete_an_invoiceBody: t.Object(
    {
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description:
            'Reason for deleting the invoice. This comment will be added to the subscription entity if the invoice belongs to a subscription. It is added to the customer entity if the invoice is associated only with a customer.\n',
          deprecated: false,
        }),
      ),
      claim_credits: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Indicates whether to put prorated credits back to the subscription or ignore while deleting the invoice.\n',
          default: false,
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  delete_an_invoiceResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  import_invoiceHeaders: t.Object({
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
  import_invoiceBody: t.Object(
    {
      id: t.String({
        maxLength: 50,
        example: null,
        description:
          'The invoice ID (also known as the invoice number). Must be unique so that it does not conflict with any existing `invoice.id`.\n',
        deprecated: false,
      }),
      currency_code: t.Optional(
        t.String({
          maxLength: 3,
          example: null,
          description: 'The currency code (ISO 4217 format) for the invoice.\n',
          deprecated: false,
        }),
      ),
      customer_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'Identifier of the [customer](/docs/api/customers) resource to which this invoice belongs.\n',
          deprecated: false,
        }),
      ),
      subscription_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'The ID of the [subscription](/docs/api/subscriptions) resource to which this invoice belongs.\n',
          deprecated: false,
        }),
      ),
      po_number: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description: 'Purchase Order Number for this invoice.\n',
          deprecated: false,
        }),
      ),
      price_type: t.Optional(
        t.UnionEnum(['tax_exclusive', 'tax_inclusive'], {
          example: null,
          description:
            'The price type of the invoice.\n\n* tax_inclusive - All amounts in the document are inclusive of tax.\n* tax_exclusive - All amounts in the document are exclusive of tax.\n',
          default: 'tax_exclusive',
          deprecated: false,
        }),
      ),
      tax_override_reason: t.Optional(
        t.UnionEnum(
          [
            'zero_rated',
            'id_exempt',
            'customer_exempt',
            'region_non_taxable',
            'product_exempt',
            'export',
            'high_value_physical_goods',
            'zero_value_item',
            'tax_not_configured_external_provider',
          ],
          {
            example: null,
            description:
              'The reason for exempting the invoice from tax. The reason applies to every line item. Applicable only for exempt invoices.  \n**Constraints**\n\n* Must not be sent when `line_items[tax_exempt_reason]` is sent.\n\n* zero_rated -\n  If the rate of tax is 0% and no Sales/ GST tax is collectable for that line item.\n  Each line is stored with [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) set to `false`.\n* export - The customer is from a non-taxable region or the billing address and shipping address are unavailable.\n* customer_exempt -\n  The customer is [exempted](/docs/api/customers/customer-object#taxability)\n  from tax.\n* tax_not_configured_external_provider - If the tax is not configured for the country in 3rd party tax provider.\n* id_exempt -\n  The customer is from a different country than your business and they have a valid VAT number or, the customer is a business entity. (This reason is only applicable when [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\n  or [UK VAT](https://www.chargebee.com/docs/uk-vat.html)\n  is enabled.)\n* high_value_physical_goods - If physical goods are sold from outside Australia to customers in Australia, and the price of all the physical good line items is greater than AUD 1000, then tax will not be applied\n* product_exempt - If the Plan or Addon is marked as Tax exempt\n* region_non_taxable - If the product sold is not taxable in this region, but it is taxable in other regions, hence this region is not part of the Taxable jurisdiction\n* zero_value_item - If the total invoice value/amount is equal to zero. E.g., If the total order value is $10 and a $10 coupon has been applied against that order, the total order value becomes $0. Hence the invoice value also becomes $0.\n',
            deprecated: false,
            default: undefined,
          },
        ),
      ),
      vat_number: t.Optional(
        t.String({
          maxLength: 20,
          example: null,
          description:
            'VAT number. Required when `tax_override_reason` is `id_exempt`. Also required when `line_items[tax_exempt_reason]` is `reverse_charge`.\n',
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
      date: t.Integer({
        format: 'unix-time',
        maximum: 9007199254740991,
        example: null,
        description: 'Date when invoice raised.\n',
        deprecated: false,
      }),
      total: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: null,
        description: 'Invoice total amount.\n',
        deprecated: false,
      }),
      round_off: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: -99,
          maximum: 99,
          example: null,
          description: '[Round off amount](/docs/api/invoices/invoice-object#round_off_amount).\n',
          deprecated: false,
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'], {
          example: null,
          description:
            'Current status of this invoice.\n\n* not_paid - Indicates the payment is not made and all attempts to collect is failed.\n* voided - Indicates a voided invoice.\n* paid - Indicates a paid invoice.\n* posted - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period.\n* pending -\n  The [invoice](/docs/api/invoices/invoice-object#status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.\n  The [invoice](/docs/api/v2/pcv-1/invoices/invoice-object#status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n* payment_due - Indicates the payment is not yet collected and is being retried as per retry settings.\n',
          deprecated: false,
          default: undefined,
        }),
      ),
      voided_at: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          description: 'Timestamp indicating the date \\& time this invoice got voided.\n',
          deprecated: false,
        }),
      ),
      void_reason_code: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description:
            'Reason code for voiding the invoice. Select from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Invoices \\> Void invoice**.\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n',
          deprecated: false,
        }),
      ),
      is_written_off: t.Optional(
        t.BooleanString({
          example: null,
          description: 'If is_written_off is true then the invoice is written off.\n',
          default: false,
          deprecated: false,
        }),
      ),
      write_off_amount: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: null,
          description:
            'Amount written off against this invoice.\nIf this value is not present then the due amount of the invoice will be written off.\n',
          default: 0,
          deprecated: false,
        }),
      ),
      write_off_date: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          description:
            'The date on which the write_off invoice has occurred.\nThis is a mandatory field if is_written_off is true. The same date reflects on the created credit note.\n',
          deprecated: false,
        }),
      ),
      due_date: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          description: 'The due date of the invoice.\n',
          deprecated: false,
        }),
      ),
      net_term_days: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          description:
            'The number of days from [`invoice.date`](/docs/api/invoices/invoice-object#date) until payment for the invoice is due.\n',
          default: 0,
          deprecated: false,
        }),
      ),
      has_advance_charges: t.Optional(
        t.BooleanString({
          example: null,
          description: 'Boolean indicating any advance charge is present in this invoice.\n',
          default: false,
          deprecated: false,
        }),
      ),
      use_for_proration: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'If the invoice falls within the subscription current term will be used for proration.\n',
          default: false,
          deprecated: false,
        }),
      ),
      paid_at: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          description:
            'Timestamp when the invoice was paid. Applicable only when `status` is `paid`.\n',
          deprecated: false,
        }),
      ),
      credit_note: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'A unique identifier for the credit note.\n\nThis is a mandatory field if is_written_off is true.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for credit_note\n', deprecated: false },
        ),
      ),
      billing_address: t.Optional(
        t.Object(
          {
            first_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The first name of the billing contact.\n',
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The last name of the billing contact.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description: 'The email address.\n',
                deprecated: false,
              }),
            ),
            company: t.Optional(
              t.String({
                maxLength: 250,
                example: null,
                description: 'The company name.\n',
                deprecated: false,
              }),
            ),
            phone: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The phone number.\n',
                deprecated: false,
              }),
            ),
            line1: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 1\n',
                deprecated: false,
              }),
            ),
            line2: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 2\n',
                deprecated: false,
              }),
            ),
            line3: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 3\n',
                deprecated: false,
              }),
            ),
            city: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The name of the city.\n',
                deprecated: false,
              }),
            ),
            state_code: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                deprecated: false,
              }),
            ),
            state: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                deprecated: false,
              }),
            ),
            zip: t.Optional(
              t.String({
                maxLength: 20,
                example: null,
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                deprecated: false,
              }),
            ),
            country: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                deprecated: false,
              }),
            ),
            validation_status: t.Optional(
              t.UnionEnum(['not_validated', 'valid', 'partially_valid', 'invalid'], {
                example: null,
                description:
                  'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                default: 'not_validated',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for billing_address\n', deprecated: false },
        ),
      ),
      shipping_address: t.Optional(
        t.Object(
          {
            first_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The first name of the contact.\n',
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The last name of the contact.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description: 'The email address.\n',
                deprecated: false,
              }),
            ),
            company: t.Optional(
              t.String({
                maxLength: 250,
                example: null,
                description: 'The company name.\n',
                deprecated: false,
              }),
            ),
            phone: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The phone number.\n',
                deprecated: false,
              }),
            ),
            line1: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 1\n',
                deprecated: false,
              }),
            ),
            line2: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 2\n',
                deprecated: false,
              }),
            ),
            line3: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'Address line 3\n',
                deprecated: false,
              }),
            ),
            city: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description: 'The name of the city.\n',
                deprecated: false,
              }),
            ),
            state_code: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                deprecated: false,
              }),
            ),
            state: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                deprecated: false,
              }),
            ),
            zip: t.Optional(
              t.String({
                maxLength: 20,
                example: null,
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                deprecated: false,
              }),
            ),
            country: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                deprecated: false,
              }),
            ),
            validation_status: t.Optional(
              t.UnionEnum(['not_validated', 'valid', 'partially_valid', 'invalid'], {
                example: null,
                description:
                  'The address verification status.\n\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n',
                default: 'not_validated',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for shipping_address\n', deprecated: false },
        ),
      ),
      line_items: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description: 'Uniquely identifies a line_item\n',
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
                  'A unique identifier for the [subscription](/docs/api/subscriptions) resource to which this line item belongs.  \n**Note**\n\n* When multiple different `line_items.subscription_id[]` are specified, this indicates a [consolidated invoice](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/consolidated-invoicing).\n',
              }),
            ),
            description: t.ArrayQuery(
              t.String({ maxLength: 250, example: null, deprecated: false }),
              {
                example: null,
                description:
                  'Description for this line item. Append `- prorated charges` to the description if the line item is prorated. This will prevent it from being considered for [MRR](/docs/api/subscriptions/subscription-object#mrr) calculations.\n',
              },
            ),
            unit_amount: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'Unit amount of the line item.\n' },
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
                    '[Quantity of the recurring item](/docs/api/invoices/invoice-object#line_items_quantity) which is represented by this line item. For `metered` line items, this value is updated from [usages](/docs/api/usages) once when the invoice is generated as `pending` and finally when the invoice is [closed](/docs/api/invoices/close-a-pending-invoice).\n[Quantity of the recurring item](/docs/api/v2/pcv-1/invoices/invoice-object#line_items_quantity) which is represented by this line item.\n',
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
                    'Total amount of this lineitem. Not required if the line_items\\[unit_amount\\] param is passed\n',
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
                    "Specifies the modelled entity this line item is based on.\n\n* plan_item_price - Indicates that this line item corresponds to an `item_price` of `item_type` `plan`.\n* addon_item_price - Indicates that this line item corresponds to an `item_price` of `item_type` `addon`.\n* charge_item_price - Indicates that this line item corresponds to an `item_price` of `item_type` `charge`.\n* adhoc - Indicates that this lineitem is not modelled. i.e created adhoc. So the 'entity_id' attribute will be null in this case\n",
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            entity_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description: 'The ID of the entity that this line item corresponds to.\n',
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
                description: 'First tax name\n',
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
                { example: null, description: 'First tax amount\n' },
              ),
            ),
            tax2_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Second tax name\n',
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
                { example: null, description: 'Second tax amount\n' },
              ),
            ),
            tax3_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Third tax name\n',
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
                { example: null, description: 'Third tax amount\n' },
              ),
            ),
            tax4_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Fourth tax name\n',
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
                { example: null, description: 'Fourth tax amount\n' },
              ),
            ),
            tax5_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Fifth tax name\n',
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
                { example: null, description: 'Fifth tax amount\n' },
              ),
            ),
            tax6_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Sixth tax name\n',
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
                { example: null, description: 'Sixth tax amount\n' },
              ),
            ),
            tax7_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Seventh tax name\n',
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
                { example: null, description: 'Seventh tax amount\n' },
              ),
            ),
            tax8_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Eighth tax name\n',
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
                { example: null, description: 'Eighth tax amount\n' },
              ),
            ),
            tax9_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Ninth tax name\n',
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
                { example: null, description: 'Ninth tax amount\n' },
              ),
            ),
            tax10_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Tenth tax name\n',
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
                { example: null, description: 'Tenth tax amount\n' },
              ),
            ),
            is_partial_tax_applied: t.Optional(
              t.ArrayQuery(t.BooleanString({ example: null, deprecated: false }), {
                example: null,
                description:
                  'Indicates whether tax is applied only to a portion of the line item amount.  \n**Constraints**\n\n* Must not be provided when the line item has no taxes.\n* Must not be sent when `line_items[tax_exempt_reason]` is sent.\n',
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
                    'The portion of the line item amount, in cents, that is taxable.\nChargebee stores this on import so later credit notes tax this amount instead of the full line item amount.  \n**Required if**\n\n* `line_items[is_partial_tax_applied]` is `true`.  \n**Constraints**\n\n* Must not be provided when the line item has no taxes.\n* Must not be sent when `line_items[tax_exempt_reason]` is sent.\n',
                },
              ),
            ),
            tax_exempt_reason: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(
                  [
                    'region_non_taxable',
                    'export',
                    'customer_exempt',
                    'product_exempt',
                    'zero_rated',
                    'reverse_charge',
                    'high_value_physical_goods',
                    'zero_value_item',
                    'tax_not_configured_external_provider',
                  ],
                  {
                    example: null,
                    description:
                      "The reason this line item is exempt from tax. Accepts the same values as [`line_items.tax_exempt_reason`](/docs/api/invoices/invoice-object#line_items_tax_exempt_reason), including `reverse_charge`. Do not send `tax_not_configured`. That value is returned on invoices, and import invoice does not accept it.\n\nOmit line item taxes for this line. Use `tax_override_reason` when every line is exempt for the same reason other than `zero_rated`. For `zero_rated`, pass this parameter on each line to store [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) as `true`. Invoice-level `tax_override_reason` of `zero_rated` stores [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) as `false`. Line item taxes are allowed with `zero_rated` only when every matching `taxes[rate]` and `line_items[tax*_amount]` is `0`.  \n**Constraints**\n\n* Must not be sent when `tax_override_reason` is sent.\n* Must not be sent when `status` is `pending`.\n* Must not be sent with line item taxes (`line_items[tax*_name]` and `line_items[tax*_amount]`), except `zero_rated` when every matching `taxes[rate]` and `line_items[tax*_amount]` is `0`.\n* Must not be sent when `line_items[is_partial_tax_applied]` or `line_items[taxable_amount]` is sent.\n* `reverse_charge` requires `vat_number`.  \n**Impacts**\n\n* When this value is `zero_rated`, the line is stored with tax rate `0`, tax amount `0`, and [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) set to `true`. This matches a normal zero-rate tax calculation.\n* When the invoice is exempted with `tax_override_reason` set to `zero_rated`, [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) is `false`.\n\n* zero_value_item - The total invoice amount is zero. For example, a $10 order with a $10 coupon applied has an invoice total of $0.\n* reverse_charge - The customer is a B2B customer identified by a VAT number. Applicable for EU VAT. Requires `vat_number`.\n* high_value_physical_goods - Physical goods are sold from outside Australia to customers in Australia, and the price of all physical-goods line items is greater than AUD 1000, so tax is not applied.\n* tax_not_configured_external_provider - Tax is not configured for the country in the third-party tax provider.\n* customer_exempt - The customer is marked as tax exempt.\n* region_non_taxable - The product is not taxable in this region, so this region is outside the taxable jurisdiction.\n* product_exempt - The plan or addon is marked as tax exempt.\n* zero_rated -\n  The tax rate is 0% and no sales or GST tax is collectable for this line item.\n  Line item taxes are allowed only when every matching `taxes[rate]` and `line_items[tax*_amount]` is `0`.\n  The line is stored with tax rate `0`, tax amount `0`, and [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) set to `true`.\n* export - You are not registered for tax in the customer's region. This is also the reason when both `billing_address` and `shipping_address` are missing.\n",
                    deprecated: false,
                    default: undefined,
                  },
                ),
                { example: null },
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
            created_at: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'unix-time',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: '' },
              ),
            ),
          },
          { example: null, description: 'Parameters for line_items\n', deprecated: false },
        ),
      ),
      payment_reference_numbers: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description:
                  'If `id`\nis not provided then our system will automatically generate a unique id.\n',
              }),
            ),
            type: t.ArrayQuery(
              t.UnionEnum(['kid', 'ocr', 'frn', 'fik', 'swiss_reference'], {
                example: null,
                description:
                  'This attribute helps `type`\nfield in the API, specifies how to reconcile offline payments, and generate `payment_reference_number`\non invoices based on country-specific rules. Setting the `type`\nfield generates `payment_reference_number`\nfor the respective country and includes them on the invoice for correct reconciliation.\n\n* swiss_reference - Switzerland based number calculated using the recursive MOD 10 algorithm for QR references, or the MOD 97 algorithm for ISO 11649 creditor references, based on the reference type.\n* kid - The KID number (kundeidentifikasjon) in Norway is an abbreviation for "Customer identification". It is used to associate payments with the customer and invoice.\n* fik - Denmark based number calculated using recursive MOD 10 algorithm.\n* frn - The reference number printed on invoices in Finland is utilized by buyers for payment via bank transfer, facilitating the association of payments with invoices.\n* ocr - A OCR-based payment, contains an OCR reference, which is used to identify the vendor and the purchase document in connection with a payment. Swedish reference number can contain customer ID and/or invoice number to identify customer and invoice.\n',
                deprecated: false,
                default: undefined,
              }),
              { example: null },
            ),
            number: t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
              example: null,
              description:
                'If you have already generated a `payment_reference_number`\nin another system, you can provide it in this field. This number will then be made available to you both in PDF format and via the `/api/v2/invoices/payment_reference_numbers`\nAPI.\n',
            }),
          },
          {
            example: null,
            description: 'Parameters for payment_reference_numbers\n',
            deprecated: false,
          },
        ),
      ),
      line_item_tiers: t.Optional(
        t.Object(
          {
            line_item_id: t.ArrayQuery(
              t.String({ maxLength: 40, example: null, deprecated: false }),
              { example: null, description: 'Uniquely identifies a line_item\n' },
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
                  description: 'The upper limit of a range of units for the tier\n',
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
                { example: null, description: 'The number of units purchased in a range.\n' },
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
          { example: null, description: 'Parameters for line_item_tiers\n', deprecated: false },
        ),
      ),
      discounts: t.Optional(
        t.Object(
          {
            line_item_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description: 'The unique id of the line item that this deduction is for.\n',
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
                    'The type of deduction and the amount to which it is applied.\n\n* item_level_coupon -\n  The deduction is due to a coupon applied to line item. The coupon `id`\n  is passed as `entity_id`\n  .\n* item_level_discount -\n  The deduction is due to a [discount](/docs/api/discounts)\n  applied to a line item of the invoice. The discount `id`\n  is available as the `entity_id`.\n* document_level_coupon -\n  The deduction is due to a coupon applied to the invoice `sub_total`.\n  The coupon id is passed as `entity_id`\n  .\n* promotional_credits -\n  The deduction is due to a [promotional credit](/docs/api/promotional_credits)\n  applied to the invoice.\n* document_level_discount -\n  The deduction is due to a [discount](/docs/api/discounts)\n  applied to the invoice `sub_total`.\n  The discount `id`\n  is available as the `entity_id`.\n',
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
                  'When the deduction is due to a `coupon`\n, then this is the `id`\nof the coupon.\n',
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
              { example: null, description: 'The amount deducted.\n' },
            ),
          },
          { example: null, description: 'Parameters for discounts\n', deprecated: false },
        ),
      ),
      taxes: t.Optional(
        t.Object(
          {
            name: t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
              example: null,
              description: 'The name of the tax applied.\n',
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
                  'The rate of tax used to calculate tax amount.  \n**Impacts**\n\n* None. Although required, this parameter is not used by Chargebee.\n',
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
                { example: null, description: 'Total tax amount charged for this invoice\n' },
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
                      'The type of tax jurisdiction\n\n* country - The tax jurisdiction is a country\n* special - Special tax jurisdiction.\n* state - The tax jurisdiction is a state\n* city - The tax jurisdiction is a city\n* other - Jurisdictions other than the ones listed above.\n* unincorporated - Combined tax of state and county.\n* federal - The tax jurisdiction is a federal\n* county - The tax jurisdiction is a county\n',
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
          { example: null, description: 'Parameters for taxes\n', deprecated: false },
        ),
      ),
      payments: t.Optional(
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
              { example: null, description: 'Payment made for this invoice.\n' },
            ),
            payment_method: t.ArrayQuery(
              t.UnionEnum(['cash', 'check', 'bank_transfer', 'other', 'custom'], {
                example: null,
                description:
                  'Mode of payment\n\n* check - Check\n* bank_transfer - Bank Transfer\n* custom - Custom\n* other - Payment Methods other than the above types\n* cash - Cash\n',
                deprecated: false,
                default: undefined,
              }),
              { example: null },
            ),
            date: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'unix-time',
                  maximum: 9007199254740991,
                  example: null,
                  deprecated: false,
                }),
                { example: null, description: 'Payment date\n' },
              ),
            ),
            reference_number: t.Optional(
              t.ArrayQuery(
                t.String({ minLength: 1, maxLength: 100, example: null, deprecated: false }),
                { example: null, description: 'Reference number for this payment\n' },
              ),
            ),
          },
          { example: null, description: 'Parameters for payments\n', deprecated: false },
        ),
      ),
      notes: t.Optional(
        t.Object(
          {
            entity_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(
                  ['coupon', 'plan_item_price', 'addon_item_price', 'charge_item_price'],
                  {
                    example: null,
                    description:
                      'Type of entity to which the note belongs.\n\n* plan_item_price - Indicates that this line item is based on plan Item Price\n* coupon - Entity that represents a coupon.\n* addon_item_price - Indicates that this line item is based on addon Item Price\n* charge_item_price - Indicates that this line item is based on charge Item Price\n',
                    deprecated: false,
                    default: undefined,
                  },
                ),
                { example: null },
              ),
            ),
            entity_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Id of the mentioned entity type.\n',
              }),
            ),
            note: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 65000, example: null, deprecated: false }), {
                example: null,
                description: 'Actual note.\n',
              }),
            ),
          },
          { example: null, description: 'Parameters for notes\n', deprecated: false },
        ),
      ),
      line_item_addresses: t.Optional(
        t.Object(
          {
            line_item_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 40, example: null, deprecated: false }), {
                example: null,
                description: 'Line item reference\n',
              }),
            ),
            first_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 150, example: null, deprecated: false }), {
                example: null,
                description: 'First name of the customer\n',
              }),
            ),
            last_name: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 150, example: null, deprecated: false }), {
                example: null,
                description: 'Last name of the customer\n',
              }),
            ),
            email: t.Optional(
              t.ArrayQuery(
                t.String({ format: 'email', maxLength: 70, example: null, deprecated: false }),
                { example: null, description: 'Email address of the customer\n' },
              ),
            ),
            company: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 250, example: null, deprecated: false }), {
                example: null,
                description: 'Name of the company\n',
              }),
            ),
            phone: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Phone number of the customer\n',
              }),
            ),
            line1: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 150, example: null, deprecated: false }), {
                example: null,
                description: 'Address line 1\n',
              }),
            ),
            line2: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 150, example: null, deprecated: false }), {
                example: null,
                description: 'Address line 2\n',
              }),
            ),
            line3: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 150, example: null, deprecated: false }), {
                example: null,
                description: 'Address line 3\n',
              }),
            ),
            city: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'Name of the city\n',
              }),
            ),
            state_code: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
              }),
            ),
            state: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description: 'State or Province\n',
              }),
            ),
            zip: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 20, example: null, deprecated: false }), {
                example: null,
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://i18napis.appspot.com/address)\n.\n',
              }),
            ),
            country: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  "The billing address of the customer, specified as an [ISO 3166 alpha-2 code](https://www.iso.org/iso-3166-country-codes.html).\nEntering an invalid code will return an error.  \nIf [EU VAT](https://www.chargebee.com/docs/eu-vat.html) (2021 or later) or [Brexit configuration](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) is enabled, 'United Kingdom-Northern Ireland' is a valid option.\n",
              }),
            ),
            validation_status: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['not_validated', 'valid', 'partially_valid', 'invalid'], {
                  example: null,
                  description:
                    'The address verification status.\n\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* valid - Address was validated successfully.\n',
                  default: 'not_validated',
                  deprecated: false,
                }),
                { example: null },
              ),
            ),
          },
          {
            example: null,
            description: 'The list of addresses used for tax calculation on line items.\n',
            deprecated: false,
          },
        ),
      ),
    },
    { example: null },
  ),
  import_invoiceResponse200: t.Object(
    { invoice: InvoiceSchema, credit_note: t.Optional(CreditNoteSchema) },
    { example: null },
  ),
  resume_dunning_for_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  resume_dunning_for_invoiceHeaders: t.Object({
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
  resume_dunning_for_invoiceBody: t.Object(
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
  resume_dunning_for_invoiceResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  record_tax_withheld_for_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  record_tax_withheld_for_an_invoiceHeaders: t.Object({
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
  record_tax_withheld_for_an_invoiceBody: t.Object(
    {
      tax_withheld: t.Optional(
        t.Object(
          {
            amount: t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: null,
              description:
                'The amount withheld by the customer as tax from the invoice. This must not exceed [invoice.amount_due](/docs/api/invoices/invoice-object#amount_due).\nThe unit depends on the [type of currency](/docs/api/getting-started).\n',
              deprecated: false,
            }),
            reference_number: t.Optional(
              t.String({
                maxLength: 100,
                example: null,
                description:
                  'A unique external reference number for the tax withheld. Typically, this is the reference number used by the system you are integrating the API with. Depending on your integration, this could be the reference number issued by the taxation authority to identify the customer or the specific tax transaction.\n',
                deprecated: false,
              }),
            ),
            date: t.Optional(
              t.Integer({
                format: 'unix-time',
                maximum: 9007199254740991,
                example: null,
                description:
                  'Date or time associated with this tax amount withheld. The default value is the time of invoking this operation.\n',
                deprecated: false,
              }),
            ),
            description: t.Optional(
              t.String({
                maxLength: 65000,
                example: null,
                description: 'The description for this tax withheld.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for tax_withheld\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  record_tax_withheld_for_an_invoiceResponse200: t.Object(
    { invoice: InvoiceSchema },
    { example: null },
  ),
  resend_failed_einvoice_in_invoicesParams: t.Object({ 'invoice-id': t.String() }),
  resend_failed_einvoice_in_invoicesHeaders: t.Object({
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
  resend_failed_einvoice_in_invoicesBody: t.Object({}, { example: null }),
  resend_failed_einvoice_in_invoicesResponse200: t.Object(
    { invoice: InvoiceSchema },
    { example: null },
  ),
  remove_tax_withheld_for_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  remove_tax_withheld_for_an_invoiceHeaders: t.Object({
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
  remove_tax_withheld_for_an_invoiceBody: t.Object(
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
  remove_tax_withheld_for_an_invoiceResponse200: t.Object(
    { invoice: InvoiceSchema },
    { example: null },
  ),
  list_payment_reference_numbersQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: null, default: 10 }),
    ),
    offset: t.Optional(t.String({ maxLength: 1000, example: null })),
    id: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: 'old_inv_001', deprecated: false },
      ),
    ),
    payment_reference_number: t.Optional(
      t.ObjectString(
        {
          number: t.Optional(
            t.Object(
              {
                is: t.Optional(t.String({ minLength: 1, example: null })),
                in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
              },
              {
                example: '001234',
                description:
                  'This parameter is used to identify the PRN in the system and retrieve its corresponding payment information.\n**Note**:\nTo retrieve the PRN, the API requires either the invoice ID or the payment reference number to be provided by the user. If both values are missing, an error will be returned by the API.\n',
                deprecated: false,
              },
            ),
          ),
        },
        { example: null, deprecated: false },
      ),
    ),
  }),
  list_payment_reference_numbersHeaders: t.Object({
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
  list_payment_reference_numbersResponse200: t.Object(
    {
      list: t.Array(
        t.Object({ payment_reference_number: PaymentReferenceNumberSchema }, { example: null }),
        { example: null },
      ),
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
  remove_payment_schedule_scheme_from_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  remove_payment_schedule_scheme_from_an_invoiceHeaders: t.Object({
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
  remove_payment_schedule_scheme_from_an_invoiceBody: t.Object(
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
  remove_payment_schedule_scheme_from_an_invoiceResponse200: t.Object(
    { invoice: InvoiceSchema },
    { example: null },
  ),
  collect_payment_for_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  collect_payment_for_an_invoiceHeaders: t.Object({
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
  collect_payment_for_an_invoiceBody: t.Object(
    {
      amount: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: null,
          description:
            'Amount to be collected.  \n**Constraints**\n\n* Must be less than or equal to the `invoice.amount_to_collect` or the `transaction.amount` if `authorization_transaction_id` is passed, whichever is lesser.  \n**Default value**\n\n* When not passed, then `invoice.amount_to_collect` is assumed.\n',
          deprecated: false,
        }),
      ),
      authorization_transaction_id: t.Optional(
        t.String({
          maxLength: 40,
          example: null,
          description:
            "The `id` of the transaction that is used to authorize the payment. (The transaction's [`type`](/docs/api/transactions/transaction-object#type) must be `authorization`.)  \n**Required if**\n\n* `payment_source_id` is not passed.  \n**Prerequisites**\n\n* The `transaction.fraud_flag` must be `safe`.  \n**Constraints**\n\n* Applicable only for card payments via [Stripe](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/stripe).\n",
          deprecated: false,
        }),
      ),
      payment_source_id: t.Optional(
        t.String({
          maxLength: 40,
          example: null,
          description:
            'The `id` of a valid `payment_source` associated with the customer.  \n**Required if**\n\n* `authorization_transaction_id` is not passed.\n',
          deprecated: false,
        }),
      ),
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description:
            'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
          deprecated: false,
        }),
      ),
      payment_initiator: t.Optional(
        t.UnionEnum(['customer', 'merchant'], {
          example: null,
          description:
            'The initiator of this payment request. Sending this information can improve the success rate of the payment at the gateway.\n\n* merchant - The payment was initiated by you (the merchant).\n* customer - The payment was initiated by your customer.\n',
          deprecated: false,
          default: undefined,
        }),
      ),
    },
    { example: null },
  ),
  collect_payment_for_an_invoiceResponse200: t.Object(
    { invoice: InvoiceSchema, transaction: TransactionSchema },
    { example: null },
  ),
  sync_usagesParams: t.Object({ 'invoice-id': t.String() }),
  sync_usagesHeaders: t.Object({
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
  sync_usagesResponse200: t.Object({ invoice: InvoiceSchema }, { example: null }),
  refund_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  refund_an_invoiceHeaders: t.Object({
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
  refund_an_invoiceBody: t.Object(
    {
      refund_amount: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: null,
          description:
            'The amount to be refunded.  \n**Constraints**\n\n* If multiple [transactions](/docs/api/invoices/invoice-object#linked_payments) or [credit note allocations](/docs/api/invoices/invoice-object#applied_credits) are associated with the invoice, the refund can be processed only for one transaction or allocation at a time.\n* Offline refunds, including those for [`linked_taxes_withheld`](/docs/api/invoices/invoice-object#linked_taxes_withheld), cannot be refunded via this operation. Use the [Record refund for an invoice](/docs/api/invoices/record-refund-for-an-invoice) API instead.  \n**Default behavior**\n\n* If not specified, the total refundable amount for this invoice derived from online transactions is implied. The refundable amount is calculated as: (the total amount paid on the invoice via online payments) + (allocations on the invoice from refundable credit notes that were created from online payments) - (any amount already refunded from the invoice).\n',
          deprecated: false,
        }),
      ),
      comment: t.Optional(
        t.String({
          maxLength: 300,
          example: null,
          description: 'Comment, if any, on the refund.\n',
          deprecated: false,
        }),
      ),
      customer_notes: t.Optional(
        t.String({
          maxLength: 2000,
          example: null,
          description:
            'The Customer Notes to be filled in the Credit Notes created to capture this refund detail.\n',
          deprecated: false,
        }),
      ),
      credit_note: t.Optional(
        t.Object(
          {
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
                    'The reason for issuing this Credit Note. The following reason codes are supported now\\[Deprecated; use the [create_reason_code](/docs/api/credit_notes/credit_note-object#create_reason_code)\nparameter instead\\]\n\n* product_unsatisfactory - Product Unsatisfactory\n* other - Can be set when none of the above reason codes are applicable\n* waiver - Waiver\n* order_cancellation - Order Cancellation\n* order_change - Order Change\n* service_unsatisfactory - Service Unsatisfactory\n',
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
                  'Reason code for creating the credit note. Must be one from a list of reason codes set in the Chargebee app in Settings \\> Configure Chargebee \\> Reason Codes \\> Credit Notes \\> Create Credit Note. The codes are case-sensitive\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for credit_note\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  refund_an_invoiceResponse200: t.Object(
    {
      invoice: InvoiceSchema,
      transaction: TransactionSchema,
      credit_note: t.Optional(CreditNoteSchema),
    },
    { example: null },
  ),
  record_refund_for_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  record_refund_for_an_invoiceHeaders: t.Object({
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
  record_refund_for_an_invoiceBody: t.Object(
    {
      comment: t.Optional(
        t.String({
          maxLength: 65000,
          example: null,
          description: 'Remarks, if any, on the refund.\n',
          deprecated: false,
        }),
      ),
      customer_notes: t.Optional(
        t.String({
          maxLength: 2000,
          example: null,
          description:
            'The Customer Notes to be filled in the Credit Notes created to capture this refund detail.\n',
          deprecated: false,
        }),
      ),
      transaction: t.Optional(
        t.Object(
          {
            amount: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: null,
                description:
                  'The amount to be refunded (for online payments) or recorded as refunded (for offline payments). If not specified, the entire refundable amount for this invoice is refunded. The refundable amount is the total amount paid (and not already refunded) for the invoice.\n\n**Note:**\nAny [linked_taxes_withheld](/docs/api/invoices/invoice-object#linked_taxes_withheld)\nassociated with the invoice can also be recorded as refunded via this operation.\n',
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
      credit_note: t.Optional(
        t.Object(
          {
            reason_code: t.Optional(
              t.UnionEnum(
                [
                  'chargeback',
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
                    'The reason for issuing this Credit Note. The following reason codes are supported now\\[Deprecated; use the [create_reason_code](/docs/api/credit_notes/credit_note-object#create_reason_code)\nparameter instead\\]\n\n* product_unsatisfactory - Product Unsatisfactory\n* chargeback - Can be set when you are recording your customer Chargebacks\n* service_unsatisfactory - Service Unsatisfactory\n* other - Can be set when none of the above reason codes are applicable\n* waiver - Waiver\n* order_cancellation - Order Cancellation\n* order_change - Order Change\n',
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
                  'Reason code for creating the credit note. Must be one from a list of reason codes set in the Chargebee app in Settings \\> Configure Chargebee \\> Reason Codes \\> Credit Notes \\> Create Credit Note. The codes are case-sensitive\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for credit_note\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  record_refund_for_an_invoiceResponse200: t.Object(
    {
      invoice: InvoiceSchema,
      transaction: t.Optional(TransactionSchema),
      credit_note: t.Optional(CreditNoteSchema),
    },
    { example: null },
  ),
  retrieve_invoice_as_pdfParams: t.Object({ 'invoice-id': t.String() }),
  retrieve_invoice_as_pdfHeaders: t.Object({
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
  retrieve_invoice_as_pdfBody: t.Object(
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
  retrieve_invoice_as_pdfResponse200: t.Object({ download: DownloadSchema }, { example: null }),
  downloadEInvoiceParams: t.Object({ 'invoice-id': t.String() }),
  downloadEInvoiceHeaders: t.Object({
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
  downloadEInvoiceResponse200: t.Object(
    {
      downloads: t.Array(DownloadSchema, {
        example: null,
        description: 'Resource object representing download\n',
      }),
    },
    { example: null },
  ),
  list_payments_for_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  list_payments_for_an_invoiceQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: null, default: 10 }),
    ),
    offset: t.Optional(t.String({ maxLength: 1000, example: null })),
  }),
  list_payments_for_an_invoiceHeaders: t.Object({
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
  list_payments_for_an_invoiceResponse200: t.Object(
    {
      list: t.Array(t.Object({ transaction: TransactionSchema }, { example: null }), {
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
  list_vouchers_for_an_invoiceParams: t.Object({ 'invoice-id': t.String() }),
  list_vouchers_for_an_invoiceQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: null, default: 10 }),
    ),
    offset: t.Optional(t.String({ maxLength: 1000, example: null })),
    status: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['active', 'consumed', 'expired', 'failure'], {
              example: null,
              description:
                '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['active', 'consumed', 'expired', 'failure'], {
              example: null,
              description:
                '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['active', 'consumed', 'expired', 'failure'], {
              example: null,
              description:
                '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['active', 'consumed', 'expired', 'failure'], {
              example: null,
              description:
                '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
              default: undefined,
            }),
          ),
        },
        { example: 'active, consumed, expired', deprecated: false },
      ),
    ),
    sort_by: t.Optional(
      t.ObjectString(
        {
          asc: t.Optional(
            t.UnionEnum(['date', 'updated_at'], { example: null, default: undefined }),
          ),
          desc: t.Optional(
            t.UnionEnum(['date', 'updated_at'], { example: null, default: undefined }),
          ),
        },
        { example: null },
      ),
    ),
  }),
  list_vouchers_for_an_invoiceHeaders: t.Object({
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
  list_vouchers_for_an_invoiceResponse200: t.Object(
    {
      list: t.Array(t.Object({ payment_voucher: PaymentVoucherSchema }, { example: null }), {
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
} as const

export type InvoicesModel = {
  [k in keyof typeof InvoicesModel]: UnwrapSchema<(typeof InvoicesModel)[k]>
}
