import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const siteMigrationDetailsHandler = new Hono().get(
  '/site_migration_details',
  sValidator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      entity_id_at_other_site: z
        .object({
          is: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
          is_not: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
          starts_with: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
      other_site_name: z
        .object({
          is: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
          is_not: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
          starts_with: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: ['acme-test'], deprecated: false })
        .exactOptional(),
      entity_id: z
        .object({
          is: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
          is_not: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
          starts_with: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: ['8axqwer7as'], deprecated: false })
        .exactOptional(),
      entity_type: z
        .object({
          is: z
            .enum(['customer', 'subscription', 'invoice', 'credit_note', 'transaction', 'order'])
            .meta({
              description:
                '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
              examples: [null],
            })
            .exactOptional(),
          is_not: z
            .enum(['customer', 'subscription', 'invoice', 'credit_note', 'transaction', 'order'])
            .meta({
              description:
                '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
              examples: [null],
            })
            .exactOptional(),
          in: z
            .enum(['customer', 'subscription', 'invoice', 'credit_note', 'transaction', 'order'])
            .meta({
              description:
                '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
              examples: [null],
            })
            .exactOptional(),
          not_in: z
            .enum(['customer', 'subscription', 'invoice', 'credit_note', 'transaction', 'order'])
            .meta({
              description:
                '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: ['customer'], deprecated: false })
        .exactOptional(),
      status: z
        .object({
          is: z
            .enum(['moved_in', 'moved_out', 'moving_out'])
            .meta({
              description:
                '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
              examples: [null],
            })
            .exactOptional(),
          is_not: z
            .enum(['moved_in', 'moved_out', 'moving_out'])
            .meta({
              description:
                '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
              examples: [null],
            })
            .exactOptional(),
          in: z
            .enum(['moved_in', 'moved_out', 'moving_out'])
            .meta({
              description:
                '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
              examples: [null],
            })
            .exactOptional(),
          not_in: z
            .enum(['moved_in', 'moved_out', 'moving_out'])
            .meta({
              description:
                '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: ['MOVED_OUT'], deprecated: false })
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'chargebee-request-origin-device': z
        .string()
        .meta({
          description: 'The device from which the customer has made the request',
          examples: ['Android'],
        })
        .exactOptional(),
      'chargebee-request-origin-user': z
        .email()
        .meta({
          description:
            'The email address of your customer/user. Use this when the email address has only ASCII characters.',
          examples: ['user@example.com'],
        })
        .exactOptional(),
      'chargebee-request-origin-user-encoded': z
        .email()
        .meta({
          description:
            'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
          examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
        })
        .exactOptional(),
      'chargebee-request-origin-ip': z
        .string()
        .regex(
          /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
        )
        .meta({
          description: 'The IP address of the customer where the request originated',
          examples: ['192.168.1.2'],
        })
        .exactOptional(),
      'chargebee-business-entity-id': z
        .string()
        .max(50)
        .meta({
          description:
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
