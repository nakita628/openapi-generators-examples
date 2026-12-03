import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const siteMigrationDetailsHandler = new Hono().get(
  '/site_migration_details',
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
      entity_id_at_other_site: Type.Optional(
        Type.Object(
          {
            is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
            is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
            starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
          },
          { examples: [null], deprecated: false },
        ),
      ),
      other_site_name: Type.Optional(
        Type.Object(
          {
            is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
            is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
            starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
          },
          { examples: ['acme-test'], deprecated: false },
        ),
      ),
      entity_id: Type.Optional(
        Type.Object(
          {
            is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
            is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
            starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
          },
          { examples: ['8axqwer7as'], deprecated: false },
        ),
      ),
      entity_type: Type.Optional(
        Type.Object(
          {
            is: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('subscription'),
                  Type.Literal('invoice'),
                  Type.Literal('credit_note'),
                  Type.Literal('transaction'),
                  Type.Literal('order'),
                ],
                {
                  description:
                    '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                  examples: [null],
                },
              ),
            ),
            is_not: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('subscription'),
                  Type.Literal('invoice'),
                  Type.Literal('credit_note'),
                  Type.Literal('transaction'),
                  Type.Literal('order'),
                ],
                {
                  description:
                    '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                  examples: [null],
                },
              ),
            ),
            in: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('subscription'),
                  Type.Literal('invoice'),
                  Type.Literal('credit_note'),
                  Type.Literal('transaction'),
                  Type.Literal('order'),
                ],
                {
                  description:
                    '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                  examples: [null],
                },
              ),
            ),
            not_in: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('subscription'),
                  Type.Literal('invoice'),
                  Type.Literal('credit_note'),
                  Type.Literal('transaction'),
                  Type.Literal('order'),
                ],
                {
                  description:
                    '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                  examples: [null],
                },
              ),
            ),
          },
          { examples: ['customer'], deprecated: false },
        ),
      ),
      status: Type.Optional(
        Type.Object(
          {
            is: Type.Optional(
              Type.Union(
                [Type.Literal('moved_in'), Type.Literal('moved_out'), Type.Literal('moving_out')],
                {
                  description:
                    '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                  examples: [null],
                },
              ),
            ),
            is_not: Type.Optional(
              Type.Union(
                [Type.Literal('moved_in'), Type.Literal('moved_out'), Type.Literal('moving_out')],
                {
                  description:
                    '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                  examples: [null],
                },
              ),
            ),
            in: Type.Optional(
              Type.Union(
                [Type.Literal('moved_in'), Type.Literal('moved_out'), Type.Literal('moving_out')],
                {
                  description:
                    '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                  examples: [null],
                },
              ),
            ),
            not_in: Type.Optional(
              Type.Union(
                [Type.Literal('moved_in'), Type.Literal('moved_out'), Type.Literal('moving_out')],
                {
                  description:
                    '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                  examples: [null],
                },
              ),
            ),
          },
          { examples: ['MOVED_OUT'], deprecated: false },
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
