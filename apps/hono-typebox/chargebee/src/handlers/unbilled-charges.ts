import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const unbilledChargesHandler = new Hono()
  .post(
    '/unbilled_charges/:unbilled-charge-id/delete',
    tbValidator('param', Type.Object({ 'unbilled-charge-id': Type.String() })),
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
    '/unbilled_charges/invoice_now_estimate',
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
          subscription_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                "Identifier of the subscription for which this estimate needs to be created. Should be given if 'customer_id' is not specified.\n",
              examples: [null],
              deprecated: false,
            }),
          ),
          customer_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                "Identifier of the customer for whom this estimate is created. Is given if 'subscription_id' is not specified. Applicable only if the 'Consolidated Invoicing' is enabled. If 'Consolidated Invoicing' is not enabled, an invoice will be generated for every subscription.\n",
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
    '/unbilled_charges/invoice_unbilled_charges',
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
          subscription_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                "Identifier of the subscription for which this invoice needs to be created. Should be specified if 'customer_id' is not specified.\n",
              examples: [null],
              deprecated: false,
            }),
          ),
          customer_id: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                "Identifier of the customer for whom this invoice needs to be created. Should be specified if 'subscription_id' is not specified. Applicable only if the consolidated invoicing is enabled. .\n",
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
    '/unbilled_charges',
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
        is_voided: Type.Optional(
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
            { examples: ['5hjdk8nOpd0b12'], deprecated: false },
          ),
        ),
        customer_id: Type.Optional(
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
            { examples: ['5hjdk8nOpd0b12'], deprecated: false },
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
    '/unbilled_charges',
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
          subscription_id: Type.String({
            maxLength: 50,
            description:
              'Identifier of the subscription for which this unbilled charges needs to be created.\n',
            examples: [null],
            deprecated: false,
          }),
          currency_code: Type.Optional(
            Type.String({
              maxLength: 3,
              description: 'The currency code (ISO 4217 format) of the unbilled_charge.\n',
              examples: [null],
              deprecated: false,
            }),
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
                      'The decimal representation of the quantity of the item purchased. Can be provided for quantity-based item prices and only when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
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
                        'The price or per-unit-price of the item price. By default, it is the [value set](/docs/api/item_prices/item_price-object#price)\nfor the `item_price`.\nThis is only applicable when the `pricing_model`\nof the `item_price`\nis `flat_fee`\nor `per_unit`.\nThe value depends on the [type of currency](/docs/api/currencies)\n.\n',
                      examples: [null],
                    },
                  ),
                ),
                unit_price_in_decimal: Type.Optional(
                  Type.Array(Type.String({ maxLength: 39, examples: [null], deprecated: false }), {
                    description:
                      'The decimal representation of the price or per-unit price of the plan. The value is in major units of the currency. Always returned when [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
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
                      'The decimal representation of the per-unit price for the tier when the `pricing_model`\nis `tiered`\nor `volume`.\nWhen the `pricing_model`\nis `stairstep`\n, it is the decimal representation of the total price for the item. The value is in major units of the currency. Returned when the plan is quantity-based and [multi-decimal pricing](/docs/api/currencies)\nis enabled.\n',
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
                    description: 'Description for this charge\n',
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
                          "Indicates the type of sale carried out. This is applicable only if you use [Chargebee's AvaTax for Communications](https://www.chargebee.com/docs/avatax-for-communication.html)\nintegration.\n\n* wholesale - Transaction is a sale to another company that will resell your product or service to another consumer\n* retail - Transaction is a sale to an end user\n* consumed - Transaction is for an item that is consumed directly\n* vendor_use - Transaction is for an item that is subject to vendor use tax\n",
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
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
