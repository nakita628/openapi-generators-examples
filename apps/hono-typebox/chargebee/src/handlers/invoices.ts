import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const invoicesHandler = new Hono()
  .post(
    '/invoices/:invoice-id/delete_line_items',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          line_items: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 40, examples: [null], deprecated: false }), {
                    description: 'Uniquely identifies a line_item\n',
                    examples: [null],
                  }),
                ),
              },
              {
                description: 'The list of line items which have to be deleted.\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/remove_credit_note',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          credit_note: Type.Optional(
            Type.Object(
              {
                id: Type.String({
                  maxLength: 50,
                  description: 'Credit-note id.\n',
                  examples: [null],
                  deprecated: false,
                }),
              },
              { description: 'Parameters for credit_note\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/remove_payment',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          transaction: Type.Optional(
            Type.Object(
              {
                id: Type.String({
                  maxLength: 40,
                  description: 'Uniquely identifies the transaction.\n',
                  examples: [null],
                  deprecated: false,
                }),
              },
              { description: 'Parameters for transaction\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/stop_dunning',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/apply_payments',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          transactions: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 40, examples: [null], deprecated: false }), {
                    description:
                      'Uniquely identifies the transaction. Excess payments available with the customer will be applied against this invoice if this parameter is not passed.\n',
                    examples: [null],
                  }),
                ),
                amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'Specifies the amount from the transaction to apply as a payment towards the invoice. The amount applied is the smallest of the following values: the amount you specify for this parameter, [transactions.unused_amount](/docs/api/invoices/invoice-object#amount_due)\n, or [invoice.amount_due](/docs/api/invoices/invoice-object#amount_due)\n.\n',
                      examples: [null],
                    },
                  ),
                ),
              },
              { description: 'Parameters for transactions\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/apply_payment_schedule_scheme',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          scheme_id: Type.String({
            description:
              'The identifier of the `payment_schedule_scheme`\n, used to create the payment schedules.\n',
            examples: [null],
            deprecated: false,
          }),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/void',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          void_reason_code: Type.Optional(
            Type.String({
              maxLength: 100,
              description:
                'Reason code for voiding the invoice. Select from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Invoices \\> Void invoice**.\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/add_charge',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          amount: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          description: Type.String({
            maxLength: 250,
            description: 'Detailed description about this lineitem.\n',
            examples: [null],
            deprecated: false,
          }),
          avalara_sale_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('wholesale'),
                Type.Literal('retail'),
                Type.Literal('consumed'),
                Type.Literal('vendor_use'),
              ],
              {
                description:
                  "Indicates the type of sale carried out. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* retail - Transaction is a sale to an end user\n* wholesale - Transaction is a sale to another company that will resell your product or service to another consumer\n* vendor_use - Transaction is for an item that is subject to vendor use tax\n* consumed - Transaction is for an item that is consumed directly\n",
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          avalara_transaction_type: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          avalara_service_type: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          avalara_tax_code: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                "This represents the Avalara tax code to which the one-time charge is mapped. Applicable only if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avatax-for-sales.html)\n.\n",
              examples: [null],
              deprecated: false,
            }),
          ),
          hsn_code: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                "The [HSN code](https://cbic-gst.gov.in/gst-goods-services-rates.html)\nto which the one-time charge is mapped for calculating the customer's tax in India. Applicable when both the conditions are true:\n\n* [**India**](https://www.chargebee.com/docs/indian-gst.html#configuring-indian-gst) has been enabled as a **Tax Region**. (An error is returned when this condition is not true.)\n* The [**AvaTax for Sales** integration](https://www.chargebee.com/docs/avalara.html) has been enabled in Chargebee. .\n",
              examples: [null],
              deprecated: false,
            }),
          ),
          taxjar_product_code: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                "This represents the TaxJar product code to which the one-time charge is mapped. Applicable only if you use Chargebee's [TaxJar integration](https://www.chargebee.com/docs/taxjar.html)\n.\n",
              examples: [null],
              deprecated: false,
            }),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          subscription_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'Identifier of the subscription for which this charge needs to be created. Applicable for consolidated invoice.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          line_item: Type.Optional(
            Type.Object(
              {
                date_from: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                date_to: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Parameters for line_item\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/send_einvoice',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator('form', Type.Object({}, { examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:invoice-id/payment_schedules',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/write_off',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/add_charge_item',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          subscription_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'Identifier of the subscription for which this addon needs to be created. Applicable for consolidated invoice.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          item_price: Type.Optional(
            Type.Object(
              {
                item_price_id: Type.String({
                  maxLength: 100,
                  description: 'A unique ID for your system to identify the item price.\n',
                  examples: [null],
                  deprecated: false,
                }),
                quantity: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                quantity_in_decimal: Type.Optional(
                  Type.String({
                    maxLength: 33,
                    description:
                      'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                unit_price: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 0,
                      () => 'must be >= 0',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                unit_price_in_decimal: Type.Optional(
                  Type.String({
                    maxLength: 39,
                    description:
                      'The decimal representation of the price or per-unit price of the plan. The value is in major units of the currency. Always returned when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                date_from: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                date_to: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Parameters for item_price\n', examples: [null], deprecated: false },
            ),
          ),
          item_tiers: Type.Optional(
            Type.Object(
              {
                starting_unit: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'The lowest value in the quantity tier.\n', examples: [null] },
                  ),
                ),
                ending_unit: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'The highest value in the quantity tier.\n', examples: [null] },
                  ),
                ),
                price: Type.Optional(
                  Type.Array(
                    Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    {
                      description:
                        'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nThe total cost for the item price when the `pricing_model`\nis `stairstep`.\nThe value is in the minor unit of the currency.\n',
                      examples: [null],
                    },
                  ),
                ),
                starting_unit_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 33, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                ending_unit_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 33, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                price_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 39, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/invoices/add-a-charge-item-to-a-pending-invoice)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                pricing_type: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [Type.Literal('per_unit'), Type.Literal('flat_fee'), Type.Literal('package')],
                      {
                        description:
                          'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                ),
                package_size: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                      examples: [null],
                    },
                  ),
                ),
              },
              { description: 'Parameters for item_tiers\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/pause_dunning',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          expected_payment_date: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments) to add to the invoice for this operation. This comment is displayed on the Chargebee Billing UI.\n**Note** : This comment does not appear on any customer-facing [hosted pages](/docs/api/hosted_pages) or documents, such as the [invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf).\n',
              examples: [null],
              deprecated: false,
            }),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String({ maxLength: 1000, examples: [null] })),
        include_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        id: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
              not_in: Type.Optional(
                Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
              ),
            },
            { examples: ['INVOICE_654'], deprecated: false },
          ),
        ),
        subscription_id: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              is_present: Type.Optional(
                Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: [null] }),
              ),
              in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
              not_in: Type.Optional(
                Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
              ),
            },
            { examples: ['3bdjnDnsdQn'], deprecated: false },
          ),
        ),
        customer_id: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
              not_in: Type.Optional(
                Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
              ),
            },
            { examples: ['3bdjnDnsdQn'], deprecated: false },
          ),
        ),
        recurring: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(
                Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: [null] }),
              ),
            },
            { examples: ['true'], deprecated: false },
          ),
        ),
        status: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('paid'),
                    Type.Literal('posted'),
                    Type.Literal('payment_due'),
                    Type.Literal('not_paid'),
                    Type.Literal('voided'),
                    Type.Literal('pending'),
                  ],
                  {
                    description:
                      '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                    examples: [null],
                  },
                ),
              ),
              is_not: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('paid'),
                    Type.Literal('posted'),
                    Type.Literal('payment_due'),
                    Type.Literal('not_paid'),
                    Type.Literal('voided'),
                    Type.Literal('pending'),
                  ],
                  {
                    description:
                      '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                    examples: [null],
                  },
                ),
              ),
              in: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('paid'),
                    Type.Literal('posted'),
                    Type.Literal('payment_due'),
                    Type.Literal('not_paid'),
                    Type.Literal('voided'),
                    Type.Literal('pending'),
                  ],
                  {
                    description:
                      '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                    examples: [null],
                  },
                ),
              ),
              not_in: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('paid'),
                    Type.Literal('posted'),
                    Type.Literal('payment_due'),
                    Type.Literal('not_paid'),
                    Type.Literal('voided'),
                    Type.Literal('pending'),
                  ],
                  {
                    description:
                      '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                    examples: [null],
                  },
                ),
              ),
            },
            { examples: ['paid'], deprecated: false },
          ),
        ),
        price_type: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(
                Type.Union([Type.Literal('tax_exclusive'), Type.Literal('tax_inclusive')], {
                  description:
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  examples: [null],
                }),
              ),
              is_not: Type.Optional(
                Type.Union([Type.Literal('tax_exclusive'), Type.Literal('tax_inclusive')], {
                  description:
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  examples: [null],
                }),
              ),
              in: Type.Optional(
                Type.Union([Type.Literal('tax_exclusive'), Type.Literal('tax_inclusive')], {
                  description:
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  examples: [null],
                }),
              ),
              not_in: Type.Optional(
                Type.Union([Type.Literal('tax_exclusive'), Type.Literal('tax_inclusive')], {
                  description:
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  examples: [null],
                }),
              ),
            },
            { examples: ['tax_exclusive'], deprecated: false },
          ),
        ),
        date: Type.Optional(
          Type.Object(
            {
              after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              between: Type.Optional(
                Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
              ),
            },
            { examples: ['1394532759'], deprecated: false },
          ),
        ),
        paid_at: Type.Optional(
          Type.Object(
            {
              after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              between: Type.Optional(
                Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
              ),
            },
            { examples: ['1394532759'], deprecated: false },
          ),
        ),
        total: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              is_not: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              lt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              lte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              gt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              gte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              between: Type.Optional(
                Type.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', examples: [null] }),
              ),
            },
            { examples: ['1000'], deprecated: false },
          ),
        ),
        amount_paid: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              is_not: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              lt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              lte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              gt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              gte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              between: Type.Optional(
                Type.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', examples: [null] }),
              ),
            },
            { examples: ['800'], deprecated: false },
          ),
        ),
        amount_adjusted: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              is_not: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              lt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              lte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              gt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              gte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              between: Type.Optional(
                Type.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', examples: [null] }),
              ),
            },
            { examples: ['100'], deprecated: false },
          ),
        ),
        credits_applied: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              is_not: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              lt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              lte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              gt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              gte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              between: Type.Optional(
                Type.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', examples: [null] }),
              ),
            },
            { examples: ['100'], deprecated: false },
          ),
        ),
        amount_due: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              is_not: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              lt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              lte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              gt: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              gte: Type.Optional(Type.String({ pattern: '^-?\\d+$', examples: [null] })),
              between: Type.Optional(
                Type.String({ pattern: '^\\[-?\\d+,-?\\d+\\]$', examples: [null] }),
              ),
            },
            { examples: ['200'], deprecated: false },
          ),
        ),
        dunning_status: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('in_progress'),
                    Type.Literal('exhausted'),
                    Type.Literal('stopped'),
                    Type.Literal('success'),
                  ],
                  {
                    description:
                      '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                    examples: [null],
                  },
                ),
              ),
              is_not: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('in_progress'),
                    Type.Literal('exhausted'),
                    Type.Literal('stopped'),
                    Type.Literal('success'),
                  ],
                  {
                    description:
                      '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                    examples: [null],
                  },
                ),
              ),
              in: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('in_progress'),
                    Type.Literal('exhausted'),
                    Type.Literal('stopped'),
                    Type.Literal('success'),
                  ],
                  {
                    description:
                      '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                    examples: [null],
                  },
                ),
              ),
              not_in: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('in_progress'),
                    Type.Literal('exhausted'),
                    Type.Literal('stopped'),
                    Type.Literal('success'),
                  ],
                  {
                    description:
                      '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                    examples: [null],
                  },
                ),
              ),
              is_present: Type.Optional(
                Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: [null] }),
              ),
            },
            { examples: ['in_progress'], deprecated: false },
          ),
        ),
        payment_owner: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
              not_in: Type.Optional(
                Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
              ),
            },
            { examples: ['payment_customer'], deprecated: false },
          ),
        ),
        updated_at: Type.Optional(
          Type.Object(
            {
              after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              between: Type.Optional(
                Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
              ),
            },
            { examples: ['1243545465'], deprecated: false },
          ),
        ),
        channel: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(
                Type.Union(
                  [Type.Literal('web'), Type.Literal('app_store'), Type.Literal('play_store')],
                  {
                    description:
                      '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                    examples: [null],
                  },
                ),
              ),
              is_not: Type.Optional(
                Type.Union(
                  [Type.Literal('web'), Type.Literal('app_store'), Type.Literal('play_store')],
                  {
                    description:
                      '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                    examples: [null],
                  },
                ),
              ),
              in: Type.Optional(
                Type.Union(
                  [Type.Literal('web'), Type.Literal('app_store'), Type.Literal('play_store')],
                  {
                    description:
                      '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                    examples: [null],
                  },
                ),
              ),
              not_in: Type.Optional(
                Type.Union(
                  [Type.Literal('web'), Type.Literal('app_store'), Type.Literal('play_store')],
                  {
                    description:
                      '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                    examples: [null],
                  },
                ),
              ),
            },
            { examples: ['APP STORE'], deprecated: false },
          ),
        ),
        voided_at: Type.Optional(
          Type.Object(
            {
              after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
              between: Type.Optional(
                Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
              ),
            },
            { examples: ['1394532759'], deprecated: false },
          ),
        ),
        void_reason_code: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
              not_in: Type.Optional(
                Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
              ),
            },
            { examples: ['Other'], deprecated: false },
          ),
        ),
        sort_by: Type.Optional(
          Type.Object(
            {
              asc: Type.Optional(
                Type.Union([Type.Literal('date'), Type.Literal('updated_at')], {
                  examples: [null],
                }),
              ),
              desc: Type.Optional(
                Type.Union([Type.Literal('date'), Type.Literal('updated_at')], {
                  examples: [null],
                }),
              ),
            },
            { examples: [null] },
          ),
        ),
        exclude: Type.Optional(
          Type.Object(
            { in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })) },
            { examples: ['line_items'], deprecated: false },
          ),
        ),
        einvoice: Type.Optional(
          Type.Object(
            {
              status: Type.Optional(
                Type.Object(
                  {
                    is: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('scheduled'),
                          Type.Literal('skipped'),
                          Type.Literal('in_progress'),
                          Type.Literal('success'),
                          Type.Literal('failed'),
                          Type.Literal('registered'),
                          Type.Literal('accepted'),
                          Type.Literal('rejected'),
                          Type.Literal('message_acknowledgement'),
                          Type.Literal('in_process'),
                          Type.Literal('under_query'),
                          Type.Literal('conditionally_accepted'),
                          Type.Literal('paid'),
                        ],
                        {
                          description:
                            '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                          examples: [null],
                        },
                      ),
                    ),
                    is_not: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('scheduled'),
                          Type.Literal('skipped'),
                          Type.Literal('in_progress'),
                          Type.Literal('success'),
                          Type.Literal('failed'),
                          Type.Literal('registered'),
                          Type.Literal('accepted'),
                          Type.Literal('rejected'),
                          Type.Literal('message_acknowledgement'),
                          Type.Literal('in_process'),
                          Type.Literal('under_query'),
                          Type.Literal('conditionally_accepted'),
                          Type.Literal('paid'),
                        ],
                        {
                          description:
                            '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                          examples: [null],
                        },
                      ),
                    ),
                    in: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('scheduled'),
                          Type.Literal('skipped'),
                          Type.Literal('in_progress'),
                          Type.Literal('success'),
                          Type.Literal('failed'),
                          Type.Literal('registered'),
                          Type.Literal('accepted'),
                          Type.Literal('rejected'),
                          Type.Literal('message_acknowledgement'),
                          Type.Literal('in_process'),
                          Type.Literal('under_query'),
                          Type.Literal('conditionally_accepted'),
                          Type.Literal('paid'),
                        ],
                        {
                          description:
                            '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                          examples: [null],
                        },
                      ),
                    ),
                    not_in: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('scheduled'),
                          Type.Literal('skipped'),
                          Type.Literal('in_progress'),
                          Type.Literal('success'),
                          Type.Literal('failed'),
                          Type.Literal('registered'),
                          Type.Literal('accepted'),
                          Type.Literal('rejected'),
                          Type.Literal('message_acknowledgement'),
                          Type.Literal('in_process'),
                          Type.Literal('under_query'),
                          Type.Literal('conditionally_accepted'),
                          Type.Literal('paid'),
                        ],
                        {
                          description:
                            '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                          examples: [null],
                        },
                      ),
                    ),
                  },
                  {
                    description:
                      'The status of processing the e-invoice. To obtain detailed information about the current `status`\n, see `message`\n.\n',
                    examples: ['failed'],
                    deprecated: false,
                  },
                ),
              ),
            },
            { examples: [null], deprecated: false },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/void_before_capture',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          void_reason_code: Type.Optional(
            Type.String({
              maxLength: 100,
              description:
                'Reason code for voiding the invoice. Applicable only when `invoice_action` is `void`. Select from the reason codes configured in **Settings \\> Configure Chargebee \\> Reason Codes \\> Invoices \\> Void invoice**. This parameter is required when a void reason code is configured as mandatory. The codes are case-sensitive.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          invoice_action: Type.Optional(
            Type.Union([Type.Literal('void'), Type.Literal('write_off')], {
              description:
                'Determines whether Chargebee voids or writes off the invoice after voiding all eligible outstanding scheduled-capture authorizations. Possible values are `void` and `write_off`. This is not related to [Close a pending invoice](/docs/api/invoices#close_a_pending_invoice).  \n**Default value**\n\n`void`\n\n* void - Voids the invoice after all eligible outstanding scheduled-capture authorizations are voided.\n* write_off - Writes off the invoice after all eligible outstanding scheduled-capture authorizations are voided. `void_reason_code` is not applicable for this value.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/close',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          invoice_note: Type.Optional(
            Type.String({
              maxLength: 2000,
              description:
                'A note for this particular invoice. This, and [all other notes](/docs/api/invoices/invoice-object#notes)\nfor the invoice are displayed on the PDF invoice sent to the customer.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          remove_general_note: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          invoice_date: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          notes_to_remove: Type.Optional(
            Type.Object(
              {
                entity_type: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('customer'),
                        Type.Literal('subscription'),
                        Type.Literal('coupon'),
                        Type.Literal('plan_item_price'),
                        Type.Literal('addon_item_price'),
                        Type.Literal('charge_item_price'),
                      ],
                      {
                        description:
                          'Type of entity to which the [note](/docs/api/invoices/invoice-object#notes)\nbelongs. To remove the general note, use the `remove_general_note`\nparameter.\n\n* customer - Entity that represents a customer.\n* charge_item_price - Indicates that this line item is based on charge Item Price\n* coupon - Entity that represents a coupon.\n* addon_item_price - Indicates that this line item is based on addon Item Price\n* subscription - Entity that represents a subscription of customer.\n* plan_item_price - Indicates that this line item is based on plan Item Price\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                ),
                entity_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                    description:
                      'Unique identifier of the [note](/docs/api/invoices/invoice-object#notes)\n.\n',
                    examples: [null],
                  }),
                ),
              },
              {
                description: 'Parameters for notes_to_remove\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/apply_credits',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          credit_notes: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description:
                      'The ID of the credit note to be applied to the invoice.  \n**Constraints**\n\n* `credit_note.type` must be `refundable`.\n* The `credit_note.customer_id` must always be the same as `invoice.customer_id` even if `invoice.payment_owner` is different.  \n**Default behavior**\n\nWhen the parameter is not passed, [available refundable credits](/docs/api/customers/customer-object#refundable_credits) with the customer are applied to the invoice.\n',
                    examples: [null],
                  }),
                ),
                amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { examples: [null] },
                  ),
                ),
                applied_at: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { examples: [null] },
                  ),
                ),
              },
              { description: 'Parameters for credit_notes\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/send_email',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
        prefer: Type.String({
          description:
            'Must be set to `respond-async`. Instructs Chargebee to process the request asynchronously and return `202 Accepted` immediately.',
          examples: ['respond-async'],
        }),
        'chargebee-request-id': Type.String({
          maxLength: 100,
          description:
            'A client-generated unique identifier (UUID recommended) for this request. Echoed back as `request.id` in the async callback payload, allowing you to correlate each callback to its originating request.',
          examples: ['7c9e2f4a-8b1d-4e6f-9a0c-3d5e7f9b1c2d'],
        }),
        'chargebee-async-callback-url': Type.String({
          format: 'uri',
          description:
            'The callback URL where Chargebee will `POST` the async result. Must be an `https://` URL and may embed basic-auth credentials, e.g. `https://username:password@example.com`.',
          examples: ['https://username:password@example.com'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:invoice-id',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        line_items_limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        line_items_offset: Type.Optional(
          Type.String({ maxLength: 1000, examples: [null], deprecated: false }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/create_for_charge_items_and_charges',
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          customer_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'Unique ID of the customer this invoice should be created for. Either this or `subscription_id` must be provided.  \n**Note**\n\nThe invoice is [linked](/docs/api/getting-started) to the same [business entity](/docs/api/getting-started) as this customer.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          subscription_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'Unique ID of the subscription this invoice should be created for. Either this or `customer_id` must be provided.  \n**Note**\n\nThe invoice is [linked](/docs/api/getting-started) to the same [business entity](/docs/api/getting-started) as this subscription.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          currency_code: Type.Optional(
            Type.String({
              maxLength: 3,
              description: 'The currency code (ISO 4217 format) of the invoice amount.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          invoice_note: Type.Optional(
            Type.String({
              maxLength: 2000,
              description:
                'A note for this particular invoice. This, and [all other notes](/docs/api/invoices/invoice-object#notes)\nfor the invoice are displayed on the PDF invoice sent to the customer.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          remove_general_note: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          po_number: Type.Optional(
            Type.String({
              maxLength: 100,
              description: 'Purchase Order Number for this invoice.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          coupon_ids: Type.Optional(
            Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
              description: 'List of Coupons to be added.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          authorization_transaction_id: Type.Optional(
            Type.String({
              maxLength: 40,
              description: 'Authorization transaction to be captured.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          payment_source_id: Type.Optional(
            Type.String({
              maxLength: 40,
              description: 'Payment source to be used for this payment.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          auto_collection: Type.Optional(
            Type.Union([Type.Literal('on'), Type.Literal('off')], {
              description:
                'If specified, the customer level auto collection will be overridden.  \n**Note**\n\n* When `create_pending_invoice` is `true`, `auto_collection` cannot be passed. When the pending invoice is closed, the [subscription](/docs/api/subscriptions/subscription-object#auto_collection) `auto_collection` setting is used when available; otherwise, the [customer](/docs/api/customers/customer-object#auto_collection) `auto_collection` setting applies.\n\n* on - Whenever an invoice is created, an automatic attempt will be made to charge.\n* off - Whenever an invoice is created as payment due.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          net_term_days: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offline_payment_method: Type.Optional(
            Type.Union(
              [
                Type.Literal('no_preference'),
                Type.Literal('cash'),
                Type.Literal('check'),
                Type.Literal('bank_transfer'),
                Type.Literal('ach_credit'),
                Type.Literal('sepa_credit'),
                Type.Literal('boleto'),
                Type.Literal('us_automated_bank_transfer'),
                Type.Literal('eu_automated_bank_transfer'),
                Type.Literal('uk_automated_bank_transfer'),
                Type.Literal('jp_automated_bank_transfer'),
                Type.Literal('mx_automated_bank_transfer'),
                Type.Literal('custom'),
              ],
              { examples: [null], deprecated: false },
            ),
          ),
          invoice_date: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          create_pending_invoice: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          token_id: Type.Optional(
            Type.String({
              maxLength: 40,
              description: 'Token generated by Chargebee.js representing payment method details.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          replace_primary_payment_source: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          retain_payment_source: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          payment_initiator: Type.Optional(
            Type.Union([Type.Literal('customer'), Type.Literal('merchant')], {
              description:
                'The type of initiator to be used for the payment request triggered by this operation.\n\n* customer - Pass this value to indicate that the request is initiated by the customer\n* merchant - Pass this value to indicate that the request is initiated by the merchant\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          shipping_address: Type.Optional(
            Type.Object(
              {
                first_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'The first name of the contact.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                last_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'The last name of the contact.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    maxLength: 70,
                    description: 'The email address.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                company: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description: 'The company name.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                phone: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The phone number.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line1: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 1\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line2: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 2\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line3: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 3\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                city: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The name of the city.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                state_code: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                state: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                zip: Type.Optional(
                  Type.String({
                    maxLength: 20,
                    description:
                      'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                country: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                validation_status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('not_validated'),
                      Type.Literal('valid'),
                      Type.Literal('partially_valid'),
                      Type.Literal('invalid'),
                    ],
                    {
                      description:
                        'The address verification status.\n\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n',
                      examples: [null],
                      deprecated: false,
                      default: 'not_validated',
                    },
                  ),
                ),
              },
              {
                description: 'Parameters for shipping_address\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          statement_descriptor: Type.Optional(
            Type.Object(
              {
                descriptor: Type.Optional(
                  Type.String({
                    maxLength: 65000,
                    description: 'Payment descriptor text\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              {
                description: 'Parameters for statement_descriptor\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          card: Type.Optional(
            Type.Object(
              {
                gateway_account_id: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The gateway account in which this payment source is stored.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                first_name: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: "Cardholder's first name\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                last_name: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: "Cardholder's last name\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                number: Type.Optional(
                  Type.String({
                    maxLength: 1500,
                    description:
                      'The credit card number without any format. If you are using [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2#getting-braintree.js)\n, you can specify the Braintree encrypted card number here.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                expiry_month: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 12,
                      () => 'must be <= 12',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                expiry_year: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                cvv: Type.Optional(
                  Type.String({
                    maxLength: 520,
                    description:
                      'The card verification value (CVV). If you are using [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2#getting-braintree.js)\n, you can specify the Braintree encrypted CVV here.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                preferred_scheme: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('cartes_bancaires'),
                      Type.Literal('mastercard'),
                      Type.Literal('visa'),
                      Type.Literal('dankort'),
                    ],
                    {
                      description:
                        "The customer's preferred card scheme for co-branded cards.  \n**Note**:\nCurrently, this parameter is supported only for Stripe, Adyen, and Chargebee Payments.\n\n* cartes_bancaires - A Cartes Bancaires card scheme.\n* mastercard - A MasterCard scheme.\n* dankort - A Dankort card scheme. Supported only for Adyen and Chargebee Payments.\n* visa - A Visa card scheme.\n",
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                ),
                billing_addr1: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 1, as available in card billing address.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                billing_addr2: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 2, as available in card billing address.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                billing_city: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'City, as available in card billing address.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                billing_state_code: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `billing_state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                billing_state: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `billing_state_code`\nis provided.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                billing_zip: Type.Optional(
                  Type.String({
                    maxLength: 20,
                    description: 'Postal or Zip code, as available in card billing address.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                billing_country: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                additional_information: Type.Optional(
                  Type.Any({
                    description:
                      "* `checkout_com`: While adding a new payment method using [permanent token](/docs/api/payment_sources/create-using-permanent-token) or passing raw card details to Checkout.com, `document` ID and `country_of_residence` are required to support payments through [dLocal](https://www.checkout.com/docs/previous/payments/payment-methods/cards/dlocal).\n\n  * `payer`: User related information.\n    * `country_of_residence`: This is required since the billing country associated with the user's payment method may not be the same as their country of residence. Hence the user's country of residence needs to be specified. The country code should be a [two-character ISO code](https://docs.checkout.com/resources/codes/country-codes).\n    * `document`: Document ID is the user's [identification number](https://docs.dlocal.com/api-documentation/payins-api-reference/country-reference#documents) based on their country.\n* `bluesnap`: While passing raw card details to BlueSnap, if `fraud_session_id` is added, [additional validation](https://developers.bluesnap.com/docs/fraud-prevention) is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your [BlueSnap fraud session ID](https://developers.bluesnap.com/docs/fraud-prevention#section-implementing-device-data-collector) required to perform anti-fraud validation.\n* `braintree`: While passing raw card details to Braintree, your `fraud_merchant_id` and the user's `device_session_id` can be added to perform [additional validation](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n    * `fraud_merchant_id`: Your [merchant ID](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) for fraud detection.\n* `chargebee_payments`: While passing raw card details to Chargebee Payments, if `fraud_session_id` is added, additional validation is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your Chargebee Payments fraud session ID required to perform anti-fraud validation.\n* `bank_of_america`: While passing raw card details to Bank of America, your user's `device_session_id` can be added to perform additional validation and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n* `ecentric`: This parameter is used to verify and process payment method details in Ecentric. If the `merchant_id` parameter is included, Chargebee will vault it / perform a lookup and verification against this `merchant_id`, overriding the one configured in Chargebee. If tokens and processing occur in the same Merchant GUID, you can just skip this part.\n\n  * `merchant_id`: Merchant GUID where the card is vaulted or need to be vaulted.\n* `ebanx`: While passing raw card details to EBANX, the user's `document` is required for some countries and `device_session_id` can be added to perform [additional validation](https://developer.ebanx.com/docs/payments/guides/features/device-fingerprint#device-fingerprint) and avoid fraudulent transactions.\n\n  * `payer`: User related information.\n    * `document`: Document is the user's identification number based on their country.\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              { description: 'Parameters for card\n', examples: [null], deprecated: false },
            ),
          ),
          bank_account: Type.Optional(
            Type.Object(
              {
                gateway_account_id: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The gateway account in which this payment source is stored.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                iban: Type.Optional(
                  Type.String({
                    minLength: 10,
                    maxLength: 50,
                    description:
                      "Account holder's International Bank Account Number. For the [GoCardless](https://www.chargebee.com/docs/gocardless.html)\nplatform, this can be the [local bank details](https://developer.gocardless.com/api-reference/#appendix-local-bank-details)\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                first_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description:
                      "Account holder's first name as per bank account. If not passed, details from customer details will be considered.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                last_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description:
                      "Account holder's last name as per bank account. If not passed, details from customer details will be considered.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                company: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description:
                      "Account holder's company name as per bank account. If not passed, details from customer details will be considered.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    maxLength: 70,
                    description:
                      "Account holder's email address. If not passed, details from customer details will be considered. All Direct Debit compliant emails will be sent to this email address.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                phone: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'Phone number of the account holder that is linked to the bank account.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                bank_name: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description: "Name of account holder's bank.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                account_number: Type.Optional(
                  Type.String({
                    minLength: 4,
                    maxLength: 17,
                    description: "Account holder's bank account number.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                routing_number: Type.Optional(
                  Type.String({
                    minLength: 3,
                    maxLength: 9,
                    description: 'Bank account routing number.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                bank_code: Type.Optional(
                  Type.String({
                    maxLength: 20,
                    description: 'Indicates the bank code.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                account_type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('checking'),
                      Type.Literal('savings'),
                      Type.Literal('business_checking'),
                      Type.Literal('current'),
                    ],
                    {
                      description:
                        'Represents the account type used to create a payment source. Available for [Authorize.net](https://www.authorize.net/)\nACH and Razorpay NetBanking users only. If not passed, account type is taken as null.\n\n* checking - Checking Account\n* business_checking - Business Checking Account\n* savings - Savings Account\n* current - Current Account\n',
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                ),
                account_holder_type: Type.Optional(
                  Type.Union([Type.Literal('individual'), Type.Literal('company')], {
                    description:
                      'For Stripe ACH users only. Indicates the account holder type.\n\n* individual - Individual Account.\n* company - Company Account.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                echeck_type: Type.Optional(
                  Type.Union([Type.Literal('web'), Type.Literal('ppd'), Type.Literal('ccd')], {
                    description:
                      'For Authorize.net ACH users only. Indicates the type of eCheck.\n\n* ppd - Payment Authorization is prearranged between the customer and the merchant.\n* ccd - Payment Authorization agreement from the corporate customer is required. Applicable for business_checking account_type.\n* web - Payment Authorization obtained from the customer via the internet.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                issuing_country: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      '[two-letter(alpha2)](https://www.iso.org/iso-3166-country-codes.html)\nISO country code. Required when local bank details are provided, and not IBAN.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                swedish_identity_number: Type.Optional(
                  Type.String({
                    minLength: 10,
                    maxLength: 12,
                    description:
                      "For GoCardless Autogiro users only. The civic/company number (personnummer, samordningsnummer, or organisationsnummer) of the customer. Must be supplied if the customer's bank account is denominated in Swedish krona (SEK). This field cannot be changed once it has been set.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                billing_address: Type.Optional(
                  Type.Any({
                    description:
                      'The billing address associated with the bank account. The value is a JSON object with the following keys and their values:- `first_name`:(string, max chars=150) The first name of the contact.\n\n* `last_name`:(string, max chars=150) The last name of the contact.\n* `company_name`:(string, max chars=250) The company name for the address.\n* `line1`:(string, max chars=180) The first line of the address.\n* `line2`:(string, max chars=180) The second line of the address.\n* `country`:(string) The name of the country for the address.\n* `country_code`:(string, max chars=50) The two-letter, [ISO 3166 alpha-2](https://www.iso.org/iso-3166-country-codes.html) country code for the address.\n* `state`:(string, max chars=50) The name of the state or province for the address. When not provided, this is set automatically for US, Canada, India, and UAE.\n* `state_code`:(string, max chars=50) The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code/) without the country prefix. This is supported for USA, Canada, India, and UAE. For instance, for Arizona (USA), set state_code as `AZ` (not `US-AZ`). For Tamil Nadu (India), set as `TN` (not `IN-TN`). For British Columbia (Canada), set as `BC` (not `CA-BC`). For Dubai (UAE), set as `DU` (not `AE-DU`).\n* `city`:(string, max chars=50) The city name for the address.\n* `postal_code`:(string, max chars=20) The postal or ZIP code for the address.\n* `phone`:(string, max chars=50) The contact phone number for the address.\n* `email`:(string, max chars=70) The contact email address for the address.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              { description: 'Parameters for bank_account\n', examples: [null], deprecated: false },
            ),
          ),
          payment_method: Type.Optional(
            Type.Object(
              {
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('card'),
                      Type.Literal('paypal_express_checkout'),
                      Type.Literal('amazon_payments'),
                      Type.Literal('direct_debit'),
                      Type.Literal('generic'),
                      Type.Literal('alipay'),
                      Type.Literal('unionpay'),
                      Type.Literal('apple_pay'),
                      Type.Literal('wechat_pay'),
                      Type.Literal('ideal'),
                      Type.Literal('google_pay'),
                      Type.Literal('sofort'),
                      Type.Literal('bancontact'),
                      Type.Literal('giropay'),
                      Type.Literal('dotpay'),
                      Type.Literal('upi'),
                      Type.Literal('netbanking_emandates'),
                      Type.Literal('venmo'),
                      Type.Literal('pay_to'),
                      Type.Literal('faster_payments'),
                      Type.Literal('sepa_instant_transfer'),
                      Type.Literal('automated_bank_transfer'),
                      Type.Literal('klarna_pay_now'),
                      Type.Literal('online_banking_poland'),
                      Type.Literal('payconiq_by_bancontact'),
                      Type.Literal('electronic_payment_standard'),
                      Type.Literal('kbc_payment_button'),
                      Type.Literal('pay_by_bank'),
                      Type.Literal('trustly'),
                      Type.Literal('stablecoin'),
                      Type.Literal('kakao_pay'),
                      Type.Literal('naver_pay'),
                      Type.Literal('revolut_pay'),
                      Type.Literal('cash_app_pay'),
                      Type.Literal('twint'),
                      Type.Literal('go_pay'),
                      Type.Literal('grab_pay'),
                      Type.Literal('pay_co'),
                      Type.Literal('after_pay'),
                      Type.Literal('swish'),
                      Type.Literal('payme'),
                      Type.Literal('pix'),
                      Type.Literal('klarna'),
                      Type.Literal('alipay_hk'),
                      Type.Literal('paypay'),
                      Type.Literal('gcash'),
                      Type.Literal('south_korean_cards'),
                      Type.Literal('paynow'),
                      Type.Literal('bizum'),
                      Type.Literal('promptpay'),
                      Type.Literal('dana'),
                      Type.Literal('touch_n_go'),
                      Type.Literal('tamara'),
                      Type.Literal('qpay'),
                      Type.Literal('ovo'),
                      Type.Literal('momo'),
                      Type.Literal('mercado_pago'),
                      Type.Literal('nequi'),
                      Type.Literal('nupay'),
                      Type.Literal('picpay'),
                      Type.Literal('thai_qr'),
                      Type.Literal('blik'),
                      Type.Literal('fpx'),
                      Type.Literal('wero'),
                      Type.Literal('p24'),
                      Type.Literal('affirm_pay'),
                      Type.Literal('rakuten_pay'),
                    ],
                    {
                      description:
                        "The type of payment method. For more details refer [Update payment method for a customer](/docs/api/customers/update-payment-method-for-a-customer)\nAPI under Customer resource.\n\n* grab_pay - Payments made via GrabPay\n* go_pay - Payments made via GoPay\n* nequi - Payments made via Nequi.\n* google_pay - Payments made via Google Pay.\n* after_pay - Payments made via Afterpay\n* qpay - Payments made via Qpay.\n* pix - Payments made via Pix\n* pay_by_bank - Pay By Bank\n* sofort - Payments made via Sofort.\n* twint - Payments made via Twint\n* netbanking_emandates - Netbanking (eMandates) Payments.\n* apple_pay - Payments made via Apple Pay.\n* unionpay - Payments made via UnionPay.\n* giropay - Payments made via giropay.\n* direct_debit - Represents bank account for which the direct debit or ACH agreement/mandate is created.\n* rakuten_pay - Payments made via Rakuten Pay.\n* ovo - Payments made via OVO.\n* mercado_pago - Payments made via Mercado Pago.\n* paypay - Payments made via PayPay\n* south_korean_cards - Payments made via South Korean Cards\n* bancontact - Payments made via Bancontact Card.\n* upi - UPI Payments.\n* revolut_pay - Payments made via Revolut Pay.\n* stablecoin - Payments made via Stablecoin.\n* alipay -\n  Payments made via Alipay.  \n  This payment source is deprecated.\n* tamara - Payments made via Tamara.\n* payme - Payments made via PayMe\n* pay_to - Payments made via PayTo\n* pay_co - Payments made via PayCo\n* picpay - Payments made via PicPay.\n* kakao_pay - Payments made via Kakao Pay.\n* fpx - Payments made via FPX.\n* wechat_pay -\n  Payments made via WeChat Pay.  \n  This payment source is deprecated.\n* sepa_instant_transfer - Payments made via Sepa Instant Transfer\n* dotpay - Payments made via Dotpay.\n* p24 - Payments made via Przelewy24 (P24).\n* klarna - Payments made via Klarna.\n* paypal_express_checkout - Payments made via PayPal Express Checkout.\n* ideal - Payments made via iDEAL.\n* affirm_pay - Payments made via Affirm Pay.\n* electronic_payment_standard - Electronic Payment Standard\n* generic - Payments made via Generic Payment Method.\n* klarna_pay_now - Payments made via Klarna Pay Now\n* faster_payments - Payments made via Faster Payments\n* thai_qr - Payments made via Thai QR.\n* swish - Payments made via Swish\n* venmo - Payments made via Venmo\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* naver_pay - Payments made via Naver Pay.\n* wero - Payments made via Wero.\n* touch_n_go - Payments made via Touch 'n Go.\n* momo - Payments made via MoMo.\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* automated_bank_transfer - Represents virtual bank account using which the payment will be done.\n* amazon_payments - Payments made via Amazon Payments.\n* gcash - Payments made via GCash.\n* card - Card based payment including credit cards and debit cards. Details about the card can be obtained from the card resource.\n* online_banking_poland - Payments made via Online Banking Poland\n* nupay - Payments made via NuPay.\n* trustly - Trustly\n* kbc_payment_button - KBC Payment Button\n* alipay_hk - Payments made via Alipay HK.\n* cash_app_pay - Payments made via Cash App Pay.\n",
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                ),
                gateway_account_id: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The gateway account in which this payment source is stored.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                reference_id: Type.Optional(
                  Type.String({
                    maxLength: 200,
                    description:
                      "The reference id. In the case of Amazon and PayPal this will be the *billing agreement id* .\nFor GoCardless direct debit this will be 'mandate id'. In the case of card this will be the identifier provided by the gateway/card vault for the specific payment method resource. **Note:**\nThis is not the one-time temporary token provided by gateways like Stripe.\n\nFor more details refer [Update payment method for a customer](/docs/api/customers/update-payment-method-for-a-customer)\nAPI under Customer resource.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                tmp_token: Type.Optional(
                  Type.String({
                    maxLength: 65000,
                    description:
                      'Single-use tokens created by payment gateways. In Stripe, a single-use token is created for Apple Pay Wallet, card details or direct debit. In Braintree, a nonce is created for Apple Pay Wallet, PayPal, or card details. In Authorize.Net, a nonce is created for card details. In Adyen, an encrypted data is created from the card details.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                issuing_country: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      '[ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, then `XI`\n(the code for **United Kingdom - Northern Ireland**\n) is available as an option.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                additional_information: Type.Optional(
                  Type.Any({
                    description:
                      "* `checkout_com`: While adding a new payment method using [permanent token](/docs/api/payment_sources/create-using-permanent-token) or passing raw card details to Checkout.com, `document` ID and `country_of_residence` are required to support payments through [dLocal](https://www.checkout.com/docs/previous/payments/payment-methods/cards/dlocal).\n\n  * `payer`: User related information.\n    * `country_of_residence`: This is required since the billing country associated with the user's payment method may not be the same as their country of residence. Hence the user's country of residence needs to be specified. The country code should be a [two-character ISO code](https://docs.checkout.com/resources/codes/country-codes).\n    * `document`: Document ID is the user's [identification number](https://docs.dlocal.com/api-documentation/payins-api-reference/country-reference#documents) based on their country.\n* `bluesnap`: While passing raw card details to BlueSnap, if `fraud_session_id` is added, [additional validation](https://developers.bluesnap.com/docs/fraud-prevention) is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your [BlueSnap fraud session ID](https://developers.bluesnap.com/docs/fraud-prevention#section-implementing-device-data-collector) required to perform anti-fraud validation.\n* `braintree`: While passing raw card details to Braintree, your `fraud_merchant_id` and the user's `device_session_id` can be added to perform [additional validation](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n    * `fraud_merchant_id`: Your [merchant ID](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) for fraud detection.\n* `chargebee_payments`: While passing raw card details to Chargebee Payments, if `fraud_session_id` is added, additional validation is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your Chargebee Payments fraud session ID required to perform anti-fraud validation.\n* `bank_of_america`: While passing raw card details to Bank of America, your user's `device_session_id` can be added to perform additional validation and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n* `ecentric`: This parameter is used to verify and process payment method details in Ecentric. If the `merchant_id` parameter is included, Chargebee will vault it / perform a lookup and verification against this `merchant_id`, overriding the one configured in Chargebee. If tokens and processing occur in the same Merchant GUID, you can just skip this part.\n\n  * `merchant_id`: Merchant GUID where the card is vaulted or need to be vaulted.\n* `ebanx`: While passing raw card details to EBANX, the user's `document` is required for some countries and `device_session_id` can be added to perform [additional validation](https://developer.ebanx.com/docs/payments/guides/features/device-fingerprint#device-fingerprint) and avoid fraudulent transactions.\n\n  * `payer`: User related information.\n    * `document`: Document is the user's identification number based on their country.\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              {
                description: 'Parameters for payment_method\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          payment_intent: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description:
                      "Identifier for PaymentIntent generated by Chargebee.js. Applicable only when you are using Chargebee.js for completing the 3DS flow. The PaymentIntent should be in 'authorized' state while passing it here. You need not pass other PaymentIntent parameters if this is passed.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                gateway_account_id: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The gateway account used for performing the 3DS flow.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                gw_token: Type.Optional(
                  Type.String({
                    maxLength: 65000,
                    description:
                      'Identifier for 3DS transaction/verification object at the gateway. Can be passed only after successfully completing the 3DS flow. Refer [3DS implementation in Chargebee](/docs/api/3ds_card_payments)\nto find out the gateway-specific gw_token format. Applicable when you are using gateway APIs directly for completing the 3DS flow.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                payment_method_type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('card'),
                      Type.Literal('ideal'),
                      Type.Literal('sofort'),
                      Type.Literal('bancontact'),
                      Type.Literal('google_pay'),
                      Type.Literal('dotpay'),
                      Type.Literal('giropay'),
                      Type.Literal('apple_pay'),
                      Type.Literal('upi'),
                      Type.Literal('netbanking_emandates'),
                      Type.Literal('paypal_express_checkout'),
                      Type.Literal('direct_debit'),
                      Type.Literal('boleto'),
                      Type.Literal('venmo'),
                      Type.Literal('amazon_payments'),
                      Type.Literal('pay_to'),
                      Type.Literal('faster_payments'),
                      Type.Literal('sepa_instant_transfer'),
                      Type.Literal('klarna_pay_now'),
                      Type.Literal('online_banking_poland'),
                      Type.Literal('payconiq_by_bancontact'),
                      Type.Literal('electronic_payment_standard'),
                      Type.Literal('kbc_payment_button'),
                      Type.Literal('pay_by_bank'),
                      Type.Literal('trustly'),
                      Type.Literal('stablecoin'),
                      Type.Literal('kakao_pay'),
                      Type.Literal('naver_pay'),
                      Type.Literal('revolut_pay'),
                      Type.Literal('cash_app_pay'),
                      Type.Literal('wechat_pay'),
                      Type.Literal('alipay'),
                      Type.Literal('twint'),
                      Type.Literal('go_pay'),
                      Type.Literal('grab_pay'),
                      Type.Literal('pay_co'),
                      Type.Literal('after_pay'),
                      Type.Literal('swish'),
                      Type.Literal('payme'),
                      Type.Literal('pix'),
                      Type.Literal('klarna'),
                      Type.Literal('alipay_hk'),
                      Type.Literal('paypay'),
                      Type.Literal('gcash'),
                      Type.Literal('south_korean_cards'),
                      Type.Literal('paynow'),
                      Type.Literal('bizum'),
                      Type.Literal('promptpay'),
                      Type.Literal('dana'),
                      Type.Literal('touch_n_go'),
                      Type.Literal('tamara'),
                      Type.Literal('qpay'),
                      Type.Literal('ovo'),
                      Type.Literal('momo'),
                      Type.Literal('mercado_pago'),
                      Type.Literal('nequi'),
                      Type.Literal('nupay'),
                      Type.Literal('picpay'),
                      Type.Literal('thai_qr'),
                      Type.Literal('blik'),
                      Type.Literal('fpx'),
                      Type.Literal('wero'),
                      Type.Literal('p24'),
                      Type.Literal('affirm_pay'),
                      Type.Literal('rakuten_pay'),
                    ],
                    {
                      description:
                        "The list of payment method types (For example, card, ideal, sofort, bancontact, etc.) this Payment Intent is allowed to use. If payment method type is empty, Card is taken as the default type for all gateways except Razorpay.\n\n* card - card\n* twint - Payments made via Twint\n* dotpay - dotpay\n* faster_payments -\n* upi - upi\n* kbc_payment_button - KBC Payment Button\n* klarna - Payments made via Klarna.\n* payme - Payments made via PayMe\n* google_pay - google_pay\n* paypal_express_checkout - paypal_express_checkout\n* pix - Pix\n* klarna_pay_now - Klarna Pay Now\n* ideal - ideal\n* picpay - Payments made via PicPay.\n* ovo - Payments made via OVO.\n* boleto - boleto\n* wechat_pay - Payments made via WeChat Pay.\n* after_pay - Payments made via Afterpay\n* grab_pay - Payments made via GrabPay\n* mercado_pago - Payments made via Mercado Pago.\n* direct_debit - direct_debit\n* sepa_instant_transfer -\n* bancontact - bancontact\n* touch_n_go - Payments made via Touch 'n Go.\n* qpay - Payments made via Qpay.\n* momo - Payments made via MoMo.\n* affirm_pay - Payments made via Affirm Pay.\n* kakao_pay - Payments made via Kakao Pay.\n* blik - Payments made via BLIK.\n* dana - Payments made via Dana.\n* south_korean_cards - Payments made via South Korean Cards\n* swish - Payments made via Swish\n* thai_qr - Payments made via Thai QR.\n* go_pay - Payments made via GoPay\n* trustly - Trustly\n* naver_pay - Payments made via Naver Pay.\n* stablecoin - Payments made via Stablecoin.\n* venmo -\n* alipay - Payments made via Alipay.\n* tamara - Payments made via Tamara.\n* pay_to -\n* pay_co - Payments made via PayCo\n* cash_app_pay - Payments made via Cash App Pay.\n* rakuten_pay - Payments made via Rakuten Pay.\n* alipay_hk - Payments made via Alipay HK.\n* netbanking_emandates - netbanking_emandates\n* nequi - Payments made via Nequi.\n* paypay - PayPay\n* payconiq_by_bancontact - Payments made via Payconiq by Bancontact.\n* p24 - Payments made via Przelewy24 (P24).\n* electronic_payment_standard - Electronic Payment Standard\n* wero - Payments made via Wero.\n* pay_by_bank - Pay By Bank\n* apple_pay - apple_pay\n* online_banking_poland - Online Banking Poland\n* gcash - Payments made via GCash.\n* nupay - Payments made via NuPay.\n* giropay - giropay\n* sofort - sofort\n* amazon_payments - amazon_payments\n* fpx - Payments made via FPX.\n* revolut_pay - Payments made via Revolut Pay.\n",
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                ),
                reference_id: Type.Optional(
                  Type.String({
                    maxLength: 65000,
                    description:
                      'Identifier for Braintree permanent token. Applicable when you are using Braintree APIs for completing the 3DS flow.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                additional_information: Type.Optional(
                  Type.Any({
                    description:
                      "* `checkout_com`: While adding a new payment method using [permanent token](/docs/api/payment_sources/create-using-permanent-token) or passing raw card details to Checkout.com, `document` ID and `country_of_residence` are required to support payments through [dLocal](https://www.checkout.com/docs/previous/payments/payment-methods/cards/dlocal).\n\n  * `payer`: User related information.\n    * `country_of_residence`: This is required since the billing country associated with the user's payment method may not be the same as their country of residence. Hence the user's country of residence needs to be specified. The country code should be a [two-character ISO code](https://docs.checkout.com/resources/codes/country-codes).\n    * `document`: Document ID is the user's [identification number](https://docs.dlocal.com/api-documentation/payins-api-reference/country-reference#documents) based on their country.\n* `bluesnap`: While passing raw card details to BlueSnap, if `fraud_session_id` is added, [additional validation](https://developers.bluesnap.com/docs/fraud-prevention) is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your [BlueSnap fraud session ID](https://developers.bluesnap.com/docs/fraud-prevention#section-implementing-device-data-collector) required to perform anti-fraud validation.\n* `braintree`: While passing raw card details to Braintree, your `fraud_merchant_id` and the user's `device_session_id` can be added to perform [additional validation](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n    * `fraud_merchant_id`: Your [merchant ID](https://developers.braintreepayments.com/guides/premium-fraud-management-tools/device-data-collection/javascript/v3#collecting-device-data) for fraud detection.\n* `chargebee_payments`: While passing raw card details to Chargebee Payments, if `fraud_session_id` is added, additional validation is performed to avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `fraud_session_id`: Your Chargebee Payments fraud session ID required to perform anti-fraud validation.\n* `bank_of_america`: While passing raw card details to Bank of America, your user's `device_session_id` can be added to perform additional validation and avoid fraudulent transactions.\n\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device.\n* `ecentric`: This parameter is used to verify and process payment method details in Ecentric. If the `merchant_id` parameter is included, Chargebee will vault it / perform a lookup and verification against this `merchant_id`, overriding the one configured in Chargebee. If tokens and processing occur in the same Merchant GUID, you can just skip this part.\n\n  * `merchant_id`: Merchant GUID where the card is vaulted or need to be vaulted.\n* `ebanx`: While passing raw card details to EBANX, the user's `document` is required for some countries and `device_session_id` can be added to perform [additional validation](https://developer.ebanx.com/docs/payments/guides/features/device-fingerprint#device-fingerprint) and avoid fraudulent transactions.\n\n  * `payer`: User related information.\n    * `document`: Document is the user's identification number based on their country.\n  * `fraud`: Fraud identification related information.\n    * `device_session_id`: Session ID associated with the user's device\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              {
                description: 'Parameters for payment_intent\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          item_prices: Type.Optional(
            Type.Object(
              {
                item_price_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                    description: 'A unique ID for your system to identify the item price.\n',
                    examples: [null],
                  }),
                ),
                quantity: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Item price quantity\n', examples: [null] },
                  ),
                ),
                quantity_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 33, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                unit_price: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The price or per-unit-price of the item price. By default, it is the [value set](/docs/api/item_prices/item_price-object#price)\nfor the `item_price`.\nThis is only applicable when the `pricing_model`\nof the `item_price`\nis `flat_fee`\nor `per_unit`.\nThe value depends on the [type of currency](/docs/api/getting-started)\n.\n',
                      examples: [null],
                    },
                  ),
                ),
                unit_price_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 39, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the price or per-unit price of the plan. The value is in major units of the currency. Always returned when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                date_from: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description: 'The time when the service period for the item starts.\n',
                      examples: [null],
                    },
                  ),
                ),
                date_to: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description: 'The time when the service period for the item ends.\n',
                      examples: [null],
                    },
                  ),
                ),
                description: Type.Optional(
                  Type.Array(Type.String({ maxLength: 250, examples: [null], deprecated: false }), {
                    description:
                      'The line item name to display on the invoice for this charge item.  \n**Default value**\n\n* The invoice name defined for the item in the product catalog.\n',
                    examples: [null],
                  }),
                ),
                entity_description: Type.Optional(
                  Type.Array(
                    Type.String({ maxLength: 2000, examples: [null], deprecated: false }),
                    {
                      description:
                        'Descriptive text displayed below the line item name on the invoice for this charge item.  \n**Default value**\n\n* The [item price description](/docs/api/item_prices/item_price-object#description) from the product catalog.\n',
                      examples: [null],
                    },
                  ),
                ),
              },
              { description: 'Parameters for item_prices\n', examples: [null], deprecated: false },
            ),
          ),
          item_tiers: Type.Optional(
            Type.Object(
              {
                item_price_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                    description: 'The id of the item price to which this tier belongs.\n',
                    examples: [null],
                  }),
                ),
                starting_unit: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'The lowest value in the quantity tier.\n', examples: [null] },
                  ),
                ),
                ending_unit: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'The highest value in the quantity tier.\n', examples: [null] },
                  ),
                ),
                price: Type.Optional(
                  Type.Array(
                    Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    {
                      description:
                        'The per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nThe total cost for the item price when the `pricing_model`\nis `stairstep`.\nThe value is in the minor unit of the currency.\n',
                      examples: [null],
                    },
                  ),
                ),
                starting_unit_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 33, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                ending_unit_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 33, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the pricing_model is `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                price_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 39, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                pricing_type: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [Type.Literal('per_unit'), Type.Literal('flat_fee'), Type.Literal('package')],
                      {
                        description:
                          'Pricing type for the tier.\n\n* package - Indicates that the tier pricing is based on a package of units. Customers are charged for each block or package of units. For example, if the package size is 100 units and the cost per block is $20 consuming 400 units will result in a charge of $80 (4 × $20).\n* flat_fee -\n  Indicates that the tier pricing is a flat fee, applied to the entire tier regardless of the number of units consumed. For the **stairstep**\n  pricing model, `pricing_type`\n  will be set to `flat_fee`\n  by default. For example, if the flat fee for a tier is $100, the customer pays $100 whether they consume 1 unit or the maximum number of units within that tier.\n* per_unit - Indicates that the tier pricing is based on individual units. Customers are charged a fixed price per unit. For example, if the price per unit is $2 and the customer consumes 150 units, they will be charged $300 (150 × $2).\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                ),
                package_size: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'Package size for the tier when pricing type is `package`.\nSpecify the number of units that make up one package. For example, if 1000 API hits are grouped into a single package, set the package size to 1000.\n',
                      examples: [null],
                    },
                  ),
                ),
              },
              { description: 'Parameters for item_tiers\n', examples: [null], deprecated: false },
            ),
          ),
          charges: Type.Optional(
            Type.Object(
              {
                entity_description: Type.Optional(
                  Type.Array(
                    Type.String({ maxLength: 2000, examples: [null], deprecated: false }),
                    {
                      description:
                        'Descriptive text for this one-time charge displayed on the invoice, shown below the line item name.\n',
                      examples: [null],
                    },
                  ),
                ),
                amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The amount to be charged. The unit depends on the [type of currency](/docs/api/getting-started)\n.\n',
                      examples: [null],
                    },
                  ),
                ),
                amount_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 39, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the amount for the [one-time charge](https://www.chargebee.com/docs/charges.html#one-time-charges ).\nProvide the value in major units of the currency. Can be provided only when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                description: Type.Optional(
                  Type.Array(Type.String({ maxLength: 250, examples: [null], deprecated: false }), {
                    description:
                      'The name of this one-time charge as displayed on the invoice line item.\n',
                    examples: [null],
                  }),
                ),
                taxable: Type.Optional(
                  Type.Array(
                    Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'true',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    {
                      description: 'The amount to be charged is taxable or not.\n',
                      examples: [null],
                    },
                  ),
                ),
                tax_profile_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Tax profile of the charge.\n',
                    examples: [null],
                  }),
                ),
                avalara_tax_code: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description:
                      "The Avalara tax codes to which items are mapped to should be provided here. Applicable only if you use Chargebee's [AvaTax for Sales integration](https://www.chargebee.com/docs/avalara.html)\n.\n",
                    examples: [null],
                  }),
                ),
                hsn_code: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description:
                      "The [HSN code](https://cbic-gst.gov.in/gst-goods-services-rates.html)\nto which the item is mapped for calculating the customer's tax in India. Applicable only when both of the following conditions are true:\n\n* [**India**](https://www.chargebee.com/docs/indian-gst.html#configuring-indian-gst) has been enabled as a **Tax Region**. (An error is returned when this condition is not true.)\n* The [**AvaTax for Sales** integration](https://www.chargebee.com/docs/avalara.html) has been enabled in Chargebee.\n",
                    examples: [null],
                  }),
                ),
                taxjar_product_code: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description:
                      "The TaxJar product codes to which items are mapped to should be provided here. Applicable only if you use Chargebee's [TaxJar integration](https://www.chargebee.com/docs/taxjar.html)\n.\n",
                    examples: [null],
                  }),
                ),
                avalara_sale_type: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('wholesale'),
                        Type.Literal('retail'),
                        Type.Literal('consumed'),
                        Type.Literal('vendor_use'),
                      ],
                      {
                        description:
                          "Indicates the type of sale carried out. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* vendor_use - Transaction is for an item that is subject to vendor use tax\n* retail - Transaction is a sale to an end user\n* consumed - Transaction is for an item that is consumed directly\n* wholesale - Transaction is a sale to another company that will resell your product or service to another consumer\n",
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                ),
                avalara_transaction_type: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        "Indicates the type of product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
                      examples: [null],
                    },
                  ),
                ),
                avalara_service_type: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        "Indicates the type of service for the product to be taxed. Values for this field can be taken from Avalara. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n",
                      examples: [null],
                    },
                  ),
                ),
                date_from: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description: 'The time when the service period for the charge starts.\n',
                      examples: [null],
                    },
                  ),
                ),
                date_to: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description: 'The time when the service period for the charge ends.\n',
                      examples: [null],
                    },
                  ),
                ),
              },
              { description: 'Parameters for charges\n', examples: [null], deprecated: false },
            ),
          ),
          notes_to_remove: Type.Optional(
            Type.Object(
              {
                entity_type: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('customer'),
                        Type.Literal('subscription'),
                        Type.Literal('coupon'),
                        Type.Literal('plan_item_price'),
                        Type.Literal('addon_item_price'),
                        Type.Literal('charge_item_price'),
                      ],
                      {
                        description:
                          'Type of entity to which the [note](/docs/api/invoices/invoice-object#notes)\nbelongs. To remove the general note, use the `remove_general_note`\nparameter.\n\n* charge_item_price - Indicates that this line item is based on charge Item Price\n* plan_item_price - Indicates that this line item is based on plan Item Price\n* coupon - Entity that represents a coupon.\n* addon_item_price - Indicates that this line item is based on addon Item Price\n* customer - Entity that represents a customer.\n* subscription - Entity that represents a subscription of customer.\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                ),
                entity_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                    description:
                      'Unique identifier of the [note](/docs/api/invoices/invoice-object#notes)\n.\n',
                    examples: [null],
                  }),
                ),
              },
              {
                description: 'Parameters for notes_to_remove\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          tax_providers_fields: Type.Optional(
            Type.Object(
              {
                provider_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Name of the tax provider currently supported.\n',
                    examples: [null],
                  }),
                ),
                field_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description:
                      'Field id of the attribute which tax vendor has provided while getting onboarded with us.\n',
                    examples: [null],
                  }),
                ),
                field_value: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'The value of the corresponding tax field.\n',
                    examples: [null],
                  }),
                ),
              },
              {
                description: 'Parameters for tax_providers_fields\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          discounts: Type.Optional(
            Type.Object(
              {
                percentage: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                          (value) => Number(value) >= 0.01,
                          () => 'must be >= 0.01',
                        ),
                        (value) => Number(value) <= 100,
                        () => 'must be <= 100',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The percentage of the original amount that should be deducted from it.\n',
                      examples: [null],
                    },
                  ),
                ),
                amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The value of the discount. [The format of this value](/docs/api/currencies)\ndepends on the kind of currency.\n',
                      examples: [null],
                    },
                  ),
                ),
                quantity: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'Specifies the number of free units provided for the item, without affecting the total quantity sold\n',
                      examples: [null],
                    },
                  ),
                ),
                apply_on: Type.Array(
                  Type.Union(
                    [Type.Literal('invoice_amount'), Type.Literal('specific_item_price')],
                    {
                      description:
                        'The amount on the invoice to which the discount is applied.\n\n* invoice_amount -\n  The discount is applied to the invoice `sub_total`\n  .\n* specific_item_price -\n  The discount is applied to the `invoice.line_item.amount`\n  that corresponds to the item price specified by `item_price_id`\n  .\n',
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                  { examples: [null] },
                ),
                item_price_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                    description:
                      'The [id of the item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\nin the subscription to which the discount is to be applied. Relevant only when `apply_on`\n= `specific_item_price`.\n',
                    examples: [null],
                  }),
                ),
              },
              { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/update_details',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          vat_number: Type.Optional(
            Type.String({
              maxLength: 20,
              description:
                'VAT/ Tax registration number of the customer. [Learn more](https://www.chargebee.com/docs/tax.html#capture-tax-registration-number)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          vat_number_prefix: Type.Optional(
            Type.String({
              maxLength: 10,
              description:
                "An overridden value for the first two characters of the [full VAT number](https://en.wikipedia.org/wiki/VAT_identification_number).\nOnly applicable specifically for customers with [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`\n(which is **United Kingdom - Northern Ireland**\n).\n\nWhen you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, you have the option of setting [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`.\nThat's the code for **United Kingdom - Northern Ireland** .\nThe first two characters of the VAT number in such a case is\n`XI`\nby default. However, if the VAT number was registered in UK, the value should be `GB`.\nSet\n`vat_number_prefix`\nto `GB`\nfor such cases.\n",
              examples: [null],
              deprecated: false,
            }),
          ),
          po_number: Type.Optional(
            Type.String({
              maxLength: 100,
              description: 'Purchase Order Number for this invoice.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          billing_address: Type.Optional(
            Type.Object(
              {
                first_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'The first name of the billing contact.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                last_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'The last name of the billing contact.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    maxLength: 70,
                    description: 'The email address.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                company: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description: 'The company name.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                phone: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The phone number.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line1: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 1\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line2: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 2\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line3: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 3\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                city: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The name of the city.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                state_code: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                state: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                zip: Type.Optional(
                  Type.String({
                    maxLength: 20,
                    description:
                      'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                country: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                validation_status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('not_validated'),
                      Type.Literal('valid'),
                      Type.Literal('partially_valid'),
                      Type.Literal('invalid'),
                    ],
                    {
                      description:
                        'The address verification status.\n\n* invalid - Address is invalid.\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* not_validated - Address is not yet validated.\n',
                      examples: [null],
                      deprecated: false,
                      default: 'not_validated',
                    },
                  ),
                ),
              },
              {
                description: 'Parameters for billing_address\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          shipping_address: Type.Optional(
            Type.Object(
              {
                first_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'The first name of the contact.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                last_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'The last name of the contact.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    maxLength: 70,
                    description: 'The email address.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                company: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description: 'The company name.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                phone: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The phone number.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line1: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 1\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line2: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 2\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line3: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 3\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                city: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The name of the city.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                state_code: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                state: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                zip: Type.Optional(
                  Type.String({
                    maxLength: 20,
                    description:
                      'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                country: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                validation_status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('not_validated'),
                      Type.Literal('valid'),
                      Type.Literal('partially_valid'),
                      Type.Literal('invalid'),
                    ],
                    {
                      description:
                        'The address verification status.\n\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n',
                      examples: [null],
                      deprecated: false,
                      default: 'not_validated',
                    },
                  ),
                ),
              },
              {
                description: 'Parameters for shipping_address\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          statement_descriptor: Type.Optional(
            Type.Object(
              {
                descriptor: Type.Optional(
                  Type.String({
                    maxLength: 65000,
                    description:
                      'A description of the transaction that helps your customer easily recognize it.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              { description: '', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/record_payment',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description: 'Remarks, if any, on the payment.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          transaction: Type.Optional(
            Type.Object(
              {
                amount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 0,
                      () => 'must be >= 0',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                payment_method: Type.Union(
                  [
                    Type.Literal('cash'),
                    Type.Literal('check'),
                    Type.Literal('bank_transfer'),
                    Type.Literal('other'),
                    Type.Literal('custom'),
                  ],
                  {
                    description:
                      'The payment method of this transaction\n\n* cash - Cash\n* other - Payment Methods other than the above types\n* custom -\n  Custom payment method.  \n  **Prerequisite**\n\n  * [Custom payment methods](https://app.chargebee.com/login?forward=https://app.chargebee.com/request_access/custom-payment-methods&ref=feature) must be enabled in Chargebee Billing.\n* check - Check\n* bank_transfer - Bank Transfer\n',
                    examples: [null],
                    deprecated: false,
                  },
                ),
                reference_number: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description:
                      "The reference number for this transaction. e.g check number in case of 'check' payments.\n",
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                custom_payment_method_id: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'A unique identifier for the custom payment method of this transaction.  \n**Prerequisite**\n\n* The `transaction[payment_method]` is `custom`.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                id_at_gateway: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description: 'The id with which this transaction is referred in gateway.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('success'),
                      Type.Literal('failure'),
                      Type.Literal('late_failure'),
                    ],
                    {
                      description:
                        "The status of this transaction.\n\n* late_failure -\n  Indicates that a previously successful payment transaction has failed due to a late failure notification from the payment gateway. Common reasons include insufficient funds or a closed bank account.\n  Pass the `transaction[error_code]` and `transaction[error_text]` to identify the reason for failure.\n  The `amount_due` on the invoice or the customer's `excess_payments` balance is not affected when this status is set.\n* failure -\n  Transaction failed. Pass the `transaction[error_code]` and `transaction[error_text]` to identify the reason for failure.\n  The `amount_due` on the invoice or the customer's `excess_payments` balance is not affected when this status is set.\n* success -\n  The transaction was successful.  \n  **Impacts**\n\n  * The `amount_due` on the invoice is decreased by the `transaction[amount]`.\n  * If the `transaction[amount]` is greater than the `amount_due`, the excess amount is added to the customer's [`excess_payments`](/docs/api/customers/customer-object#excess_payments) balance.\n",
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                ),
                date: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                error_code: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description:
                      'Error code for the transaction failure. This is typically set by the payment gateway when a transaction fails.  \n**Prerequisite**\n\n* The `transaction[status]` is `failure` or `late_failure`.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                error_text: Type.Optional(
                  Type.String({
                    maxLength: 65000,
                    description:
                      'Error message for transaction failure. This is typically set by the payment gateway when a transaction fails.  \n**Prerequisite**\n\n* The `transaction[status]` is `failure` or `late_failure`.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              { description: 'Parameters for transaction\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/delete',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'Reason for deleting the invoice. This comment will be added to the subscription entity if the invoice belongs to a subscription. It is added to the customer entity if the invoice is associated only with a customer.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          claim_credits: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/import_invoice',
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          id: Type.String({
            maxLength: 50,
            description:
              'The invoice ID (also known as the invoice number). Must be unique so that it does not conflict with any existing `invoice.id`.\n',
            examples: [null],
            deprecated: false,
          }),
          currency_code: Type.Optional(
            Type.String({
              maxLength: 3,
              description: 'The currency code (ISO 4217 format) for the invoice.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          customer_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'Identifier of the [customer](/docs/api/customers) resource to which this invoice belongs.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          subscription_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The ID of the [subscription](/docs/api/subscriptions) resource to which this invoice belongs.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          po_number: Type.Optional(
            Type.String({
              maxLength: 100,
              description: 'Purchase Order Number for this invoice.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          price_type: Type.Optional(
            Type.Union([Type.Literal('tax_exclusive'), Type.Literal('tax_inclusive')], {
              description:
                'The price type of the invoice.\n\n* tax_inclusive - All amounts in the document are inclusive of tax.\n* tax_exclusive - All amounts in the document are exclusive of tax.\n',
              examples: [null],
              deprecated: false,
              default: 'tax_exclusive',
            }),
          ),
          tax_override_reason: Type.Optional(
            Type.Union(
              [
                Type.Literal('zero_rated'),
                Type.Literal('id_exempt'),
                Type.Literal('customer_exempt'),
                Type.Literal('region_non_taxable'),
                Type.Literal('product_exempt'),
                Type.Literal('export'),
                Type.Literal('high_value_physical_goods'),
                Type.Literal('zero_value_item'),
                Type.Literal('tax_not_configured_external_provider'),
              ],
              {
                description:
                  'The reason for exempting the invoice from tax. The reason applies to every line item. Applicable only for exempt invoices.  \n**Constraints**\n\n* Must not be sent when `line_items[tax_exempt_reason]` is sent.\n\n* zero_rated -\n  If the rate of tax is 0% and no Sales/ GST tax is collectable for that line item.\n  Each line is stored with [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) set to `false`.\n* export - The customer is from a non-taxable region or the billing address and shipping address are unavailable.\n* customer_exempt -\n  The customer is [exempted](/docs/api/customers/customer-object#taxability)\n  from tax.\n* tax_not_configured_external_provider - If the tax is not configured for the country in 3rd party tax provider.\n* id_exempt -\n  The customer is from a different country than your business and they have a valid VAT number or, the customer is a business entity. (This reason is only applicable when [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\n  or [UK VAT](https://www.chargebee.com/docs/uk-vat.html)\n  is enabled.)\n* high_value_physical_goods - If physical goods are sold from outside Australia to customers in Australia, and the price of all the physical good line items is greater than AUD 1000, then tax will not be applied\n* product_exempt - If the Plan or Addon is marked as Tax exempt\n* region_non_taxable - If the product sold is not taxable in this region, but it is taxable in other regions, hence this region is not part of the Taxable jurisdiction\n* zero_value_item - If the total invoice value/amount is equal to zero. E.g., If the total order value is $10 and a $10 coupon has been applied against that order, the total order value becomes $0. Hence the invoice value also becomes $0.\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          vat_number: Type.Optional(
            Type.String({
              maxLength: 20,
              description:
                'VAT number. Required when `tax_override_reason` is `id_exempt`. Also required when `line_items[tax_exempt_reason]` is `reverse_charge`.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          vat_number_prefix: Type.Optional(
            Type.String({
              maxLength: 10,
              description:
                "An overridden value for the first two characters of the [full VAT number](https://en.wikipedia.org/wiki/VAT_identification_number).\nOnly applicable specifically for customers with [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`\n(which is **United Kingdom - Northern Ireland**\n).\n\nWhen you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html)\nin 2021 or have [manually enabled](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee)\nthe Brexit configuration, you have the option of setting [billing_address](/docs/api/customers/customer-object#billing_address)\n\n`country`\nas `XI`.\nThat's the code for **United Kingdom - Northern Ireland** .\nThe first two characters of the VAT number in such a case is\n`XI`\nby default. However, if the VAT number was registered in UK, the value should be `GB`.\nSet\n`vat_number_prefix`\nto `GB`\nfor such cases.\n",
              examples: [null],
              deprecated: false,
            }),
          ),
          date: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          total: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          round_off: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -99,
                  () => 'must be >= -99',
                ),
                (value) => Number(value) <= 99,
                () => 'must be <= 99',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('paid'),
                Type.Literal('posted'),
                Type.Literal('payment_due'),
                Type.Literal('not_paid'),
                Type.Literal('voided'),
                Type.Literal('pending'),
              ],
              {
                description:
                  'Current status of this invoice.\n\n* not_paid - Indicates the payment is not made and all attempts to collect is failed.\n* voided - Indicates a voided invoice.\n* paid - Indicates a paid invoice.\n* posted - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period.\n* pending -\n  The [invoice](/docs/api/invoices/invoice-object#status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.\n  The [invoice](/docs/api/v2/pcv-1/invoices/invoice-object#status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n* payment_due - Indicates the payment is not yet collected and is being retried as per retry settings.\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          voided_at: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          void_reason_code: Type.Optional(
            Type.String({
              maxLength: 100,
              description:
                'Reason code for voiding the invoice. Select from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Invoices \\> Void invoice**.\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          is_written_off: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          write_off_amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          write_off_date: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          due_date: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          net_term_days: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          has_advance_charges: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          use_for_proration: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          paid_at: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          credit_note: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'A unique identifier for the credit note.\n\nThis is a mandatory field if is_written_off is true.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              { description: 'Parameters for credit_note\n', examples: [null], deprecated: false },
            ),
          ),
          billing_address: Type.Optional(
            Type.Object(
              {
                first_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'The first name of the billing contact.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                last_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'The last name of the billing contact.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    maxLength: 70,
                    description: 'The email address.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                company: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description: 'The company name.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                phone: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The phone number.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line1: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 1\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line2: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 2\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line3: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 3\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                city: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The name of the city.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                state_code: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                state: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                zip: Type.Optional(
                  Type.String({
                    maxLength: 20,
                    description:
                      'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                country: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                validation_status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('not_validated'),
                      Type.Literal('valid'),
                      Type.Literal('partially_valid'),
                      Type.Literal('invalid'),
                    ],
                    {
                      description:
                        'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                      examples: [null],
                      deprecated: false,
                      default: 'not_validated',
                    },
                  ),
                ),
              },
              {
                description: 'Parameters for billing_address\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          shipping_address: Type.Optional(
            Type.Object(
              {
                first_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'The first name of the contact.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                last_name: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'The last name of the contact.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    maxLength: 70,
                    description: 'The email address.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                company: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description: 'The company name.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                phone: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The phone number.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line1: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 1\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line2: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 2\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                line3: Type.Optional(
                  Type.String({
                    maxLength: 150,
                    description: 'Address line 3\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                city: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'The name of the city.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                state_code: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                state: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                zip: Type.Optional(
                  Type.String({
                    maxLength: 20,
                    description:
                      'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                country: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description:
                      'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                validation_status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('not_validated'),
                      Type.Literal('valid'),
                      Type.Literal('partially_valid'),
                      Type.Literal('invalid'),
                    ],
                    {
                      description:
                        'The address verification status.\n\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n',
                      examples: [null],
                      deprecated: false,
                      default: 'not_validated',
                    },
                  ),
                ),
              },
              {
                description: 'Parameters for shipping_address\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          line_items: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 40, examples: [null], deprecated: false }), {
                    description: 'Uniquely identifies a line_item\n',
                    examples: [null],
                  }),
                ),
                date_from: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Start date of this line item.\n', examples: [null] },
                  ),
                ),
                date_to: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'End date of this line item.\n', examples: [null] },
                  ),
                ),
                subscription_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description:
                      'A unique identifier for the [subscription](/docs/api/subscriptions) resource to which this line item belongs.  \n**Note**\n\n* When multiple different `line_items.subscription_id[]` are specified, this indicates a [consolidated invoice](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/consolidated-invoicing).\n',
                    examples: [null],
                  }),
                ),
                description: Type.Array(
                  Type.String({ maxLength: 250, examples: [null], deprecated: false }),
                  {
                    description:
                      'Description for this line item. Append `- prorated charges` to the description if the line item is prorated. This will prevent it from being considered for [MRR](/docs/api/subscriptions/subscription-object#mrr) calculations.\n',
                    examples: [null],
                  },
                ),
                unit_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Unit amount of the line item.\n', examples: [null] },
                  ),
                ),
                quantity: Type.Optional(
                  Type.Array(
                    Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    {
                      description:
                        '[Quantity of the recurring item](/docs/api/invoices/invoice-object#line_items_quantity) which is represented by this line item. For `metered` line items, this value is updated from [usages](/docs/api/usages) once when the invoice is generated as `pending` and finally when the invoice is [closed](/docs/api/invoices/close-a-pending-invoice).\n[Quantity of the recurring item](/docs/api/v2/pcv-1/invoices/invoice-object#line_items_quantity) which is represented by this line item.\n',
                      examples: [null],
                    },
                  ),
                ),
                amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'Total amount of this lineitem. Not required if the line_items\\[unit_amount\\] param is passed\n',
                      examples: [null],
                    },
                  ),
                ),
                unit_amount_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 39, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the unit amount of the `line_item`.\nThe value is in major units of the currency. Returned when the `line_item`\nis quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                quantity_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 33, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the quantity of this line_item. Returned when the `line_item`\nis quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                amount_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 39, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the amount for the `line_item`\n, in major units of the currency. Typically equals to `unit_amount_in_decimal`\nx `quantity_in_decimal`.\nReturned when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                entity_type: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('adhoc'),
                        Type.Literal('plan_item_price'),
                        Type.Literal('addon_item_price'),
                        Type.Literal('charge_item_price'),
                      ],
                      {
                        description:
                          "Specifies the modelled entity this line item is based on.\n\n* plan_item_price - Indicates that this line item corresponds to an `item_price` of `item_type` `plan`.\n* addon_item_price - Indicates that this line item corresponds to an `item_price` of `item_type` `addon`.\n* charge_item_price - Indicates that this line item corresponds to an `item_price` of `item_type` `charge`.\n* adhoc - Indicates that this lineitem is not modelled. i.e created adhoc. So the 'entity_id' attribute will be null in this case\n",
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                ),
                entity_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                    description: 'The ID of the entity that this line item corresponds to.\n',
                    examples: [null],
                  }),
                ),
                item_level_discount1_entity_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                    description: 'First item level discount entity id\n',
                    examples: [null],
                  }),
                ),
                item_level_discount1_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'First item level discount amount\n', examples: [null] },
                  ),
                ),
                item_level_discount2_entity_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                    description: 'Second item level discount entity id\n',
                    examples: [null],
                  }),
                ),
                item_level_discount2_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Second item level discount amount\n', examples: [null] },
                  ),
                ),
                tax1_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'First tax name\n',
                    examples: [null],
                  }),
                ),
                tax1_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'First tax amount\n', examples: [null] },
                  ),
                ),
                tax2_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Second tax name\n',
                    examples: [null],
                  }),
                ),
                tax2_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Second tax amount\n', examples: [null] },
                  ),
                ),
                tax3_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Third tax name\n',
                    examples: [null],
                  }),
                ),
                tax3_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Third tax amount\n', examples: [null] },
                  ),
                ),
                tax4_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Fourth tax name\n',
                    examples: [null],
                  }),
                ),
                tax4_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Fourth tax amount\n', examples: [null] },
                  ),
                ),
                tax5_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Fifth tax name\n',
                    examples: [null],
                  }),
                ),
                tax5_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Fifth tax amount\n', examples: [null] },
                  ),
                ),
                tax6_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Sixth tax name\n',
                    examples: [null],
                  }),
                ),
                tax6_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Sixth tax amount\n', examples: [null] },
                  ),
                ),
                tax7_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Seventh tax name\n',
                    examples: [null],
                  }),
                ),
                tax7_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Seventh tax amount\n', examples: [null] },
                  ),
                ),
                tax8_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Eighth tax name\n',
                    examples: [null],
                  }),
                ),
                tax8_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Eighth tax amount\n', examples: [null] },
                  ),
                ),
                tax9_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Ninth tax name\n',
                    examples: [null],
                  }),
                ),
                tax9_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Ninth tax amount\n', examples: [null] },
                  ),
                ),
                tax10_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Tenth tax name\n',
                    examples: [null],
                  }),
                ),
                tax10_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Tenth tax amount\n', examples: [null] },
                  ),
                ),
                is_partial_tax_applied: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    {
                      description:
                        'Indicates whether tax is applied only to a portion of the line item amount.  \n**Constraints**\n\n* Must not be provided when the line item has no taxes.\n* Must not be sent when `line_items[tax_exempt_reason]` is sent.\n',
                      examples: [null],
                    },
                  ),
                ),
                taxable_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The portion of the line item amount, in cents, that is taxable.\nChargebee stores this on import so later credit notes tax this amount instead of the full line item amount.  \n**Required if**\n\n* `line_items[is_partial_tax_applied]` is `true`.  \n**Constraints**\n\n* Must not be provided when the line item has no taxes.\n* Must not be sent when `line_items[tax_exempt_reason]` is sent.\n',
                      examples: [null],
                    },
                  ),
                ),
                tax_exempt_reason: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('region_non_taxable'),
                        Type.Literal('export'),
                        Type.Literal('customer_exempt'),
                        Type.Literal('product_exempt'),
                        Type.Literal('zero_rated'),
                        Type.Literal('reverse_charge'),
                        Type.Literal('high_value_physical_goods'),
                        Type.Literal('zero_value_item'),
                        Type.Literal('tax_not_configured_external_provider'),
                      ],
                      {
                        description:
                          "The reason this line item is exempt from tax. Accepts the same values as [`line_items.tax_exempt_reason`](/docs/api/invoices/invoice-object#line_items_tax_exempt_reason), including `reverse_charge`. Do not send `tax_not_configured`. That value is returned on invoices, and import invoice does not accept it.\n\nOmit line item taxes for this line. Use `tax_override_reason` when every line is exempt for the same reason other than `zero_rated`. For `zero_rated`, pass this parameter on each line to store [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) as `true`. Invoice-level `tax_override_reason` of `zero_rated` stores [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) as `false`. Line item taxes are allowed with `zero_rated` only when every matching `taxes[rate]` and `line_items[tax*_amount]` is `0`.  \n**Constraints**\n\n* Must not be sent when `tax_override_reason` is sent.\n* Must not be sent when `status` is `pending`.\n* Must not be sent with line item taxes (`line_items[tax*_name]` and `line_items[tax*_amount]`), except `zero_rated` when every matching `taxes[rate]` and `line_items[tax*_amount]` is `0`.\n* Must not be sent when `line_items[is_partial_tax_applied]` or `line_items[taxable_amount]` is sent.\n* `reverse_charge` requires `vat_number`.  \n**Impacts**\n\n* When this value is `zero_rated`, the line is stored with tax rate `0`, tax amount `0`, and [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) set to `true`. This matches a normal zero-rate tax calculation.\n* When the invoice is exempted with `tax_override_reason` set to `zero_rated`, [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) is `false`.\n\n* zero_value_item - The total invoice amount is zero. For example, a $10 order with a $10 coupon applied has an invoice total of $0.\n* reverse_charge - The customer is a B2B customer identified by a VAT number. Applicable for EU VAT. Requires `vat_number`.\n* high_value_physical_goods - Physical goods are sold from outside Australia to customers in Australia, and the price of all physical-goods line items is greater than AUD 1000, so tax is not applied.\n* tax_not_configured_external_provider - Tax is not configured for the country in the third-party tax provider.\n* customer_exempt - The customer is marked as tax exempt.\n* region_non_taxable - The product is not taxable in this region, so this region is outside the taxable jurisdiction.\n* product_exempt - The plan or addon is marked as tax exempt.\n* zero_rated -\n  The tax rate is 0% and no sales or GST tax is collectable for this line item.\n  Line item taxes are allowed only when every matching `taxes[rate]` and `line_items[tax*_amount]` is `0`.\n  The line is stored with tax rate `0`, tax amount `0`, and [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) set to `true`.\n* export - You are not registered for tax in the customer's region. This is also the reason when both `billing_address` and `shipping_address` are missing.\n",
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                ),
                proration_mode: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('reset'),
                        Type.Literal('delta'),
                        Type.Literal('service_period_revision'),
                        Type.Literal('adjusted_term'),
                      ],
                      {
                        description: 'Proration mode for the line item.\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                ),
                created_at: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: '', examples: [null] },
                  ),
                ),
              },
              { description: 'Parameters for line_items\n', examples: [null], deprecated: false },
            ),
          ),
          payment_reference_numbers: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 40, examples: [null], deprecated: false }), {
                    description:
                      'If `id`\nis not provided then our system will automatically generate a unique id.\n',
                    examples: [null],
                  }),
                ),
                type: Type.Array(
                  Type.Union(
                    [
                      Type.Literal('kid'),
                      Type.Literal('ocr'),
                      Type.Literal('frn'),
                      Type.Literal('fik'),
                      Type.Literal('swiss_reference'),
                    ],
                    {
                      description:
                        'This attribute helps `type`\nfield in the API, specifies how to reconcile offline payments, and generate `payment_reference_number`\non invoices based on country-specific rules. Setting the `type`\nfield generates `payment_reference_number`\nfor the respective country and includes them on the invoice for correct reconciliation.\n\n* swiss_reference - Switzerland based number calculated using the recursive MOD 10 algorithm for QR references, or the MOD 97 algorithm for ISO 11649 creditor references, based on the reference type.\n* kid - The KID number (kundeidentifikasjon) in Norway is an abbreviation for "Customer identification". It is used to associate payments with the customer and invoice.\n* fik - Denmark based number calculated using recursive MOD 10 algorithm.\n* frn - The reference number printed on invoices in Finland is utilized by buyers for payment via bank transfer, facilitating the association of payments with invoices.\n* ocr - A OCR-based payment, contains an OCR reference, which is used to identify the vendor and the purchase document in connection with a payment. Swedish reference number can contain customer ID and/or invoice number to identify customer and invoice.\n',
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                  { examples: [null] },
                ),
                number: Type.Array(
                  Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                  {
                    description:
                      'If you have already generated a `payment_reference_number`\nin another system, you can provide it in this field. This number will then be made available to you both in PDF format and via the `/api/v2/invoices/payment_reference_numbers`\nAPI.\n',
                    examples: [null],
                  },
                ),
              },
              {
                description: 'Parameters for payment_reference_numbers\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          line_item_tiers: Type.Optional(
            Type.Object(
              {
                line_item_id: Type.Array(
                  Type.String({ maxLength: 40, examples: [null], deprecated: false }),
                  { description: 'Uniquely identifies a line_item\n', examples: [null] },
                ),
                starting_unit: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description: 'The lower limit of a range of units for the tier\n',
                      examples: [null],
                    },
                  ),
                ),
                ending_unit: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description: 'The upper limit of a range of units for the tier\n',
                      examples: [null],
                    },
                  ),
                ),
                quantity_used: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description: 'The number of units purchased in a range.\n',
                      examples: [null],
                    },
                  ),
                ),
                unit_amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'The price of the tier if the charge model is a `stairtstep`\npricing , or the price of each unit in the tier if the charge model is `tiered`\n/`volume`\npricing.\n',
                      examples: [null],
                    },
                  ),
                ),
                starting_unit_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 33, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the lowest value of quantity in this tier. This is zero for the lowest tier. For all other tiers, it is the same as `ending_unit_in_decimal`\nof the next lower tier. Returned only when the `line_items.pricing_model`\nis `tiered`\n, `volume`\nor `stairstep`\nand [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                ending_unit_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 33, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the highest value of quantity in this tier. This attribute is not applicable for the highest tier. For all other tiers, it must be equal to the `starting_unit_in_decimal`\nof the next higher tier. Returned only when the `line_items.pricing_model`\nis `tiered`\n, `volume`\nor stairstep and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                quantity_used_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 33, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the quantity purchased from this tier. Returned when the `line_item`\nis quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
                unit_amount_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 40, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for `line_item`.\nThe value is in major units of the currency. Returned when the `line_item`\nis quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
                    examples: [null],
                  }),
                ),
              },
              {
                description: 'Parameters for line_item_tiers\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
          discounts: Type.Optional(
            Type.Object(
              {
                line_item_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 40, examples: [null], deprecated: false }), {
                    description: 'The unique id of the line item that this deduction is for.\n',
                    examples: [null],
                  }),
                ),
                entity_type: Type.Array(
                  Type.Union(
                    [
                      Type.Literal('item_level_coupon'),
                      Type.Literal('document_level_coupon'),
                      Type.Literal('promotional_credits'),
                      Type.Literal('item_level_discount'),
                      Type.Literal('document_level_discount'),
                    ],
                    {
                      description:
                        'The type of deduction and the amount to which it is applied.\n\n* item_level_coupon -\n  The deduction is due to a coupon applied to line item. The coupon `id`\n  is passed as `entity_id`\n  .\n* item_level_discount -\n  The deduction is due to a [discount](/docs/api/discounts)\n  applied to a line item of the invoice. The discount `id`\n  is available as the `entity_id`.\n* document_level_coupon -\n  The deduction is due to a coupon applied to the invoice `sub_total`.\n  The coupon id is passed as `entity_id`\n  .\n* promotional_credits -\n  The deduction is due to a [promotional credit](/docs/api/promotional_credits)\n  applied to the invoice.\n* document_level_discount -\n  The deduction is due to a [discount](/docs/api/discounts)\n  applied to the invoice `sub_total`.\n  The discount `id`\n  is available as the `entity_id`.\n',
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                  { examples: [null] },
                ),
                entity_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 100, examples: [null], deprecated: false }), {
                    description:
                      'When the deduction is due to a `coupon`\n, then this is the `id`\nof the coupon.\n',
                    examples: [null],
                  }),
                ),
                description: Type.Optional(
                  Type.Array(Type.String({ maxLength: 250, examples: [null], deprecated: false }), {
                    description: 'Description for this deduction.\n',
                    examples: [null],
                  }),
                ),
                amount: Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 0,
                      () => 'must be >= 0',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { description: 'The amount deducted.\n', examples: [null] },
                ),
              },
              { description: 'Parameters for discounts\n', examples: [null], deprecated: false },
            ),
          ),
          taxes: Type.Optional(
            Type.Object(
              {
                name: Type.Array(
                  Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                  { description: 'The name of the tax applied.\n', examples: [null] },
                ),
                rate: Type.Array(
                  Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              default: '0',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                        (value) => Number(value) <= 100,
                        () => 'must be <= 100',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  {
                    description:
                      'The rate of tax used to calculate tax amount.  \n**Impacts**\n\n* None. Although required, this parameter is not used by Chargebee.\n',
                    examples: [null],
                  },
                ),
                amount: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description: 'Total tax amount charged for this invoice\n',
                      examples: [null],
                    },
                  ),
                ),
                description: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Description of tax\n',
                    examples: [null],
                  }),
                ),
                juris_type: Type.Optional(
                  Type.Array(
                    Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('country'),
                          Type.Literal('federal'),
                          Type.Literal('state'),
                          Type.Literal('county'),
                          Type.Literal('city'),
                          Type.Literal('special'),
                          Type.Literal('unincorporated'),
                          Type.Literal('other'),
                        ],
                        {
                          description:
                            'The type of tax jurisdiction\n\n* country - The tax jurisdiction is a country\n* special - Special tax jurisdiction.\n* state - The tax jurisdiction is a state\n* city - The tax jurisdiction is a city\n* other - Jurisdictions other than the ones listed above.\n* unincorporated - Combined tax of state and county.\n* federal - The tax jurisdiction is a federal\n* county - The tax jurisdiction is a county\n',
                          examples: [null],
                          deprecated: false,
                          default: 'other',
                        },
                      ),
                    ),
                    { examples: [null] },
                  ),
                ),
                juris_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 250, examples: [null], deprecated: false }), {
                    description: 'The name of the tax jurisdiction\n',
                    examples: [null],
                  }),
                ),
                juris_code: Type.Optional(
                  Type.Array(Type.String({ maxLength: 250, examples: [null], deprecated: false }), {
                    description: 'The tax jurisdiction code\n',
                    examples: [null],
                  }),
                ),
              },
              { description: 'Parameters for taxes\n', examples: [null], deprecated: false },
            ),
          ),
          payments: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 40, examples: [null], deprecated: false }), {
                    description: '',
                    examples: [null],
                  }),
                ),
                amount: Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { description: 'Payment made for this invoice.\n', examples: [null] },
                ),
                payment_method: Type.Array(
                  Type.Union(
                    [
                      Type.Literal('cash'),
                      Type.Literal('check'),
                      Type.Literal('bank_transfer'),
                      Type.Literal('other'),
                      Type.Literal('custom'),
                    ],
                    {
                      description:
                        'Mode of payment\n\n* check - Check\n* bank_transfer - Bank Transfer\n* custom - Custom\n* other - Payment Methods other than the above types\n* cash - Cash\n',
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                  { examples: [null] },
                ),
                date: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { description: 'Payment date\n', examples: [null] },
                  ),
                ),
                reference_number: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 100,
                      examples: [null],
                      deprecated: false,
                    }),
                    { description: 'Reference number for this payment\n', examples: [null] },
                  ),
                ),
              },
              { description: 'Parameters for payments\n', examples: [null], deprecated: false },
            ),
          ),
          notes: Type.Optional(
            Type.Object(
              {
                entity_type: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('coupon'),
                        Type.Literal('plan_item_price'),
                        Type.Literal('addon_item_price'),
                        Type.Literal('charge_item_price'),
                      ],
                      {
                        description:
                          'Type of entity to which the note belongs.\n\n* plan_item_price - Indicates that this line item is based on plan Item Price\n* coupon - Entity that represents a coupon.\n* addon_item_price - Indicates that this line item is based on addon Item Price\n* charge_item_price - Indicates that this line item is based on charge Item Price\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                ),
                entity_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Id of the mentioned entity type.\n',
                    examples: [null],
                  }),
                ),
                note: Type.Optional(
                  Type.Array(
                    Type.String({ maxLength: 65000, examples: [null], deprecated: false }),
                    { description: 'Actual note.\n', examples: [null] },
                  ),
                ),
              },
              { description: 'Parameters for notes\n', examples: [null], deprecated: false },
            ),
          ),
          line_item_addresses: Type.Optional(
            Type.Object(
              {
                line_item_id: Type.Optional(
                  Type.Array(Type.String({ maxLength: 40, examples: [null], deprecated: false }), {
                    description: 'Line item reference\n',
                    examples: [null],
                  }),
                ),
                first_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 150, examples: [null], deprecated: false }), {
                    description: 'First name of the customer\n',
                    examples: [null],
                  }),
                ),
                last_name: Type.Optional(
                  Type.Array(Type.String({ maxLength: 150, examples: [null], deprecated: false }), {
                    description: 'Last name of the customer\n',
                    examples: [null],
                  }),
                ),
                email: Type.Optional(
                  Type.Array(
                    Type.String({
                      format: 'email',
                      maxLength: 70,
                      examples: [null],
                      deprecated: false,
                    }),
                    { description: 'Email address of the customer\n', examples: [null] },
                  ),
                ),
                company: Type.Optional(
                  Type.Array(Type.String({ maxLength: 250, examples: [null], deprecated: false }), {
                    description: 'Name of the company\n',
                    examples: [null],
                  }),
                ),
                phone: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Phone number of the customer\n',
                    examples: [null],
                  }),
                ),
                line1: Type.Optional(
                  Type.Array(Type.String({ maxLength: 150, examples: [null], deprecated: false }), {
                    description: 'Address line 1\n',
                    examples: [null],
                  }),
                ),
                line2: Type.Optional(
                  Type.Array(Type.String({ maxLength: 150, examples: [null], deprecated: false }), {
                    description: 'Address line 2\n',
                    examples: [null],
                  }),
                ),
                line3: Type.Optional(
                  Type.Array(Type.String({ maxLength: 150, examples: [null], deprecated: false }), {
                    description: 'Address line 3\n',
                    examples: [null],
                  }),
                ),
                city: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'Name of the city\n',
                    examples: [null],
                  }),
                ),
                state_code: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description:
                      'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                    examples: [null],
                  }),
                ),
                state: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description: 'State or Province\n',
                    examples: [null],
                  }),
                ),
                zip: Type.Optional(
                  Type.Array(Type.String({ maxLength: 20, examples: [null], deprecated: false }), {
                    description:
                      'Zip or postal code. The number of characters is validated according to the rules [specified here](https://i18napis.appspot.com/address)\n.\n',
                    examples: [null],
                  }),
                ),
                country: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description:
                      "The billing address of the customer, specified as an [ISO 3166 alpha-2 code](https://www.iso.org/iso-3166-country-codes.html).\nEntering an invalid code will return an error.  \nIf [EU VAT](https://www.chargebee.com/docs/eu-vat.html) (2021 or later) or [Brexit configuration](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) is enabled, 'United Kingdom-Northern Ireland' is a valid option.\n",
                    examples: [null],
                  }),
                ),
                validation_status: Type.Optional(
                  Type.Array(
                    Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('not_validated'),
                          Type.Literal('valid'),
                          Type.Literal('partially_valid'),
                          Type.Literal('invalid'),
                        ],
                        {
                          description:
                            'The address verification status.\n\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* valid - Address was validated successfully.\n',
                          examples: [null],
                          deprecated: false,
                          default: 'not_validated',
                        },
                      ),
                    ),
                    { examples: [null] },
                  ),
                ),
              },
              {
                description: 'The list of addresses used for tax calculation on line items.\n',
                examples: [null],
                deprecated: false,
              },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/resume_dunning',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/record_tax_withheld',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          tax_withheld: Type.Optional(
            Type.Object(
              {
                amount: Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                reference_number: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description:
                      'A unique external reference number for the tax withheld. Typically, this is the reference number used by the system you are integrating the API with. Depending on your integration, this could be the reference number issued by the taxation authority to identify the customer or the specific tax transaction.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                date: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                description: Type.Optional(
                  Type.String({
                    maxLength: 65000,
                    description: 'The description for this tax withheld.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              { description: 'Parameters for tax_withheld\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/resend_einvoice',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator('form', Type.Object({}, { examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/remove_tax_withheld',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          tax_withheld: Type.Optional(
            Type.Object(
              {
                id: Type.String({
                  maxLength: 40,
                  description:
                    'An auto-generated unique identifier for the tax withheld. The value starts with the prefix `tax_wh_`.\nFor example, `tax_wh_16BdDXSlbu4uV1Ee6`\n.\n',
                  examples: [null],
                  deprecated: false,
                }),
              },
              { description: 'Parameters for tax_withheld\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/payment_reference_numbers',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String({ maxLength: 1000, examples: [null] })),
        id: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
            },
            { examples: ['old_inv_001'], deprecated: false },
          ),
        ),
        payment_reference_number: Type.Optional(
          Type.Object(
            {
              number: Type.Optional(
                Type.Object(
                  {
                    is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                    in: Type.Optional(
                      Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] }),
                    ),
                  },
                  {
                    description:
                      'This parameter is used to identify the PRN in the system and retrieve its corresponding payment information.\n**Note**:\nTo retrieve the PRN, the API requires either the invoice ID or the payment reference number to be provided by the user. If both values are missing, an error will be returned by the API.\n',
                    examples: ['001234'],
                    deprecated: false,
                  },
                ),
              ),
            },
            { examples: [null], deprecated: false },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/remove_payment_schedule_scheme',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/collect_payment',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          authorization_transaction_id: Type.Optional(
            Type.String({
              maxLength: 40,
              description:
                "The `id` of the transaction that is used to authorize the payment. (The transaction's [`type`](/docs/api/transactions/transaction-object#type) must be `authorization`.)  \n**Required if**\n\n* `payment_source_id` is not passed.  \n**Prerequisites**\n\n* The `transaction.fraud_flag` must be `safe`.  \n**Constraints**\n\n* Applicable only for card payments via [Stripe](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/stripe).\n",
              examples: [null],
              deprecated: false,
            }),
          ),
          payment_source_id: Type.Optional(
            Type.String({
              maxLength: 40,
              description:
                'The `id` of a valid `payment_source` associated with the customer.  \n**Required if**\n\n* `authorization_transaction_id` is not passed.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'An internal [comment](/docs/api/comments)\nto be added for this operation, to the invoice. This comment is displayed on the Chargebee UI. It is not displayed on any customer-facing [Hosted Page](/docs/api/hosted_pages)\nor any document such as the [Invoice PDF](/docs/api/invoices/retrieve-invoice-as-pdf)\n.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          payment_initiator: Type.Optional(
            Type.Union([Type.Literal('customer'), Type.Literal('merchant')], {
              description:
                'The initiator of this payment request. Sending this information can improve the success rate of the payment at the gateway.\n\n* merchant - The payment was initiated by you (the merchant).\n* customer - The payment was initiated by your customer.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/sync_usages',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/refund',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          refund_amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 300,
              description: 'Comment, if any, on the refund.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          customer_notes: Type.Optional(
            Type.String({
              maxLength: 2000,
              description:
                'The Customer Notes to be filled in the Credit Notes created to capture this refund detail.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          credit_note: Type.Optional(
            Type.Object(
              {
                reason_code: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('product_unsatisfactory'),
                      Type.Literal('service_unsatisfactory'),
                      Type.Literal('order_change'),
                      Type.Literal('order_cancellation'),
                      Type.Literal('waiver'),
                      Type.Literal('other'),
                    ],
                    {
                      description:
                        'The reason for issuing this Credit Note. The following reason codes are supported now\\[Deprecated; use the [create_reason_code](/docs/api/credit_notes/credit_note-object#create_reason_code)\nparameter instead\\]\n\n* product_unsatisfactory - Product Unsatisfactory\n* other - Can be set when none of the above reason codes are applicable\n* waiver - Waiver\n* order_cancellation - Order Cancellation\n* order_change - Order Change\n* service_unsatisfactory - Service Unsatisfactory\n',
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                ),
                create_reason_code: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description:
                      'Reason code for creating the credit note. Must be one from a list of reason codes set in the Chargebee app in Settings \\> Configure Chargebee \\> Reason Codes \\> Credit Notes \\> Create Credit Note. The codes are case-sensitive\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              { description: 'Parameters for credit_note\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/record_refund',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          comment: Type.Optional(
            Type.String({
              maxLength: 65000,
              description: 'Remarks, if any, on the refund.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          customer_notes: Type.Optional(
            Type.String({
              maxLength: 2000,
              description:
                'The Customer Notes to be filled in the Credit Notes created to capture this refund detail.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          transaction: Type.Optional(
            Type.Object(
              {
                amount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 0,
                      () => 'must be >= 0',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                payment_method: Type.Union(
                  [
                    Type.Literal('cash'),
                    Type.Literal('check'),
                    Type.Literal('chargeback'),
                    Type.Literal('bank_transfer'),
                    Type.Literal('other'),
                    Type.Literal('custom'),
                  ],
                  {
                    description:
                      'The payment method of this transaction\n\n* cash - Cash\n* other - Payment Methods other than the above types\n* custom - Custom\n* check - Check\n* bank_transfer - Bank Transfer\n* chargeback -\n  Only applicable for a transaction of [type](/docs/api/transactions/transaction-object#type)\n  = `refund`.\n  This value is set by Chargebee when an automated [chargeback](https://www.chargebee.com/docs/chargeback.html#chargeback-process)\n  occurs. You can also set this explicitly when [recording a refund](/docs/api/transactions/record-an-offline-refund)\n  .\n',
                    examples: [null],
                    deprecated: false,
                  },
                ),
                reference_number: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description:
                      'The reference number for this transaction. For example, the check number when [payment_method](/docs/api/transactions/transaction-object#payment_method)\n= `check`\n.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                custom_payment_method_id: Type.Optional(
                  Type.String({
                    maxLength: 50,
                    description: 'Identifier of the custom payment method of this transaction.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
                date: Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              },
              { description: 'Parameters for transaction\n', examples: [null], deprecated: false },
            ),
          ),
          credit_note: Type.Optional(
            Type.Object(
              {
                reason_code: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('chargeback'),
                      Type.Literal('product_unsatisfactory'),
                      Type.Literal('service_unsatisfactory'),
                      Type.Literal('order_change'),
                      Type.Literal('order_cancellation'),
                      Type.Literal('waiver'),
                      Type.Literal('other'),
                    ],
                    {
                      description:
                        'The reason for issuing this Credit Note. The following reason codes are supported now\\[Deprecated; use the [create_reason_code](/docs/api/credit_notes/credit_note-object#create_reason_code)\nparameter instead\\]\n\n* product_unsatisfactory - Product Unsatisfactory\n* chargeback - Can be set when you are recording your customer Chargebacks\n* service_unsatisfactory - Service Unsatisfactory\n* other - Can be set when none of the above reason codes are applicable\n* waiver - Waiver\n* order_cancellation - Order Cancellation\n* order_change - Order Change\n',
                      examples: [null],
                      deprecated: false,
                    },
                  ),
                ),
                create_reason_code: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description:
                      'Reason code for creating the credit note. Must be one from a list of reason codes set in the Chargebee app in Settings \\> Configure Chargebee \\> Reason Codes \\> Credit Notes \\> Create Credit Note. The codes are case-sensitive\n',
                    examples: [null],
                    deprecated: false,
                  }),
                ),
              },
              { description: 'Parameters for credit_note\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:invoice-id/pdf',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          disposition_type: Type.Optional(
            Type.Union([Type.Literal('attachment'), Type.Literal('inline')], {
              description:
                'Determines the pdf should be rendered as inline or attachment in the browser.\n\n* attachment - PDF is rendered as attachment in the browser\n* inline - PDF is rendered as inline in the browser\n',
              examples: [null],
              deprecated: false,
              default: 'attachment',
            }),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:invoice-id/download_einvoice',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:invoice-id/payments',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String({ maxLength: 1000, examples: [null] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:invoice-id/payment_vouchers',
    tbValidator('param', Type.Object({ 'invoice-id': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String({ maxLength: 1000, examples: [null] })),
        status: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('active'),
                    Type.Literal('consumed'),
                    Type.Literal('expired'),
                    Type.Literal('failure'),
                  ],
                  {
                    description:
                      '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                    examples: [null],
                  },
                ),
              ),
              is_not: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('active'),
                    Type.Literal('consumed'),
                    Type.Literal('expired'),
                    Type.Literal('failure'),
                  ],
                  {
                    description:
                      '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                    examples: [null],
                  },
                ),
              ),
              in: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('active'),
                    Type.Literal('consumed'),
                    Type.Literal('expired'),
                    Type.Literal('failure'),
                  ],
                  {
                    description:
                      '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                    examples: [null],
                  },
                ),
              ),
              not_in: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('active'),
                    Type.Literal('consumed'),
                    Type.Literal('expired'),
                    Type.Literal('failure'),
                  ],
                  {
                    description:
                      '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                    examples: [null],
                  },
                ),
              ),
            },
            { examples: ['active, consumed, expired'], deprecated: false },
          ),
        ),
        sort_by: Type.Optional(
          Type.Object(
            {
              asc: Type.Optional(
                Type.Union([Type.Literal('date'), Type.Literal('updated_at')], {
                  examples: [null],
                }),
              ),
              desc: Type.Optional(
                Type.Union([Type.Literal('date'), Type.Literal('updated_at')], {
                  examples: [null],
                }),
              ),
            },
            { examples: [null] },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
