import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const grantBlocksHandler = new Hono().get(
  '/grant_blocks',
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
      subscription_id: Type.Object(
        { is: Type.Optional(Type.String({ minLength: 1, examples: [null] })) },
        { examples: [null], deprecated: false },
      ),
      unit_id: Type.Optional(
        Type.Object(
          { is: Type.Optional(Type.String({ minLength: 1, examples: [null] })) },
          { examples: [null], deprecated: false },
        ),
      ),
      account_type: Type.Optional(
        Type.Object(
          {
            is: Type.Optional(
              Type.Union([Type.Literal('provisioned'), Type.Literal('overdraft')], {
                description: '* `provisioned` - provisioned\n* `overdraft` - overdraft',
                examples: [null],
              }),
            ),
          },
          { examples: [null], deprecated: false },
        ),
      ),
      effective_from: Type.Optional(
        Type.Object(
          {
            after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
            before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
            on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
            between: Type.Optional(
              Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
            ),
          },
          { examples: [null], deprecated: false },
        ),
      ),
      expires_at: Type.Optional(
        Type.Object(
          {
            after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
            before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
            on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
            between: Type.Optional(
              Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
            ),
          },
          { examples: [null], deprecated: false },
        ),
      ),
      created_at: Type.Optional(
        Type.Object(
          {
            after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
            before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
            on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
            between: Type.Optional(
              Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
            ),
          },
          { examples: [null], deprecated: false },
        ),
      ),
      sort_by: Type.Optional(
        Type.Object(
          {
            asc: Type.Optional(
              Type.Union(
                [
                  Type.Literal('effective_from'),
                  Type.Literal('expires_at'),
                  Type.Literal('created_at'),
                ],
                { examples: [null] },
              ),
            ),
            desc: Type.Optional(
              Type.Union(
                [
                  Type.Literal('effective_from'),
                  Type.Literal('expires_at'),
                  Type.Literal('created_at'),
                ],
                { examples: [null] },
              ),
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
