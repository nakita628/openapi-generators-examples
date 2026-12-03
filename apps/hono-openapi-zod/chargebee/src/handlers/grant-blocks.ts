import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  GrantBlockSchema,
} from '../components'

export const grantBlocksHandler = new Hono().get(
  '/grant_blocks',
  describeRoute({
    tags: ['grant_blocks'],
    summary: 'List grant blocks',
    description:
      'Returns a list of grant blocks meeting all the conditions specified in the filter parameters below.\n',
    operationId: 'list_grant_blocks',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({
                  list: z
                    .array(
                      z
                        .object({
                          grant_block: GrantBlockSchema.meta({
                            description: 'Resource object representing grant_block',
                          }),
                        })
                        .meta({ examples: [null] }),
                    )
                    .meta({ examples: [null] }),
                  next_offset: z
                    .string()
                    .max(1000)
                    .meta({
                      description:
                        'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                      examples: [null],
                    })
                    .exactOptional(),
                })
                .meta({ examples: [null] }),
            ),
          },
        },
      },
      '400': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_400Schema) } },
      },
      '401': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_401Schema) } },
      },
      '403': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_403Schema) } },
      },
      '404': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_404Schema) } },
      },
      '405': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_405Schema) } },
      },
      '409': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_409Schema) } },
      },
      '422': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_422Schema) } },
      },
      '429': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_429Schema) } },
      },
      '500': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_500Schema) } },
      },
      '503': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_503Schema) } },
      },
    },
    deprecated: false,
    security: [{ BasicAuth: [] }],
  }),
  validator(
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
      subscription_id: z
        .object({
          is: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null], deprecated: false }),
      unit_id: z
        .object({
          is: z
            .string()
            .min(1)
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
      account_type: z
        .object({
          is: z
            .enum(['provisioned', 'overdraft'])
            .meta({
              description: '* `provisioned` - provisioned\n* `overdraft` - overdraft',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
      effective_from: z
        .object({
          after: z
            .string()
            .regex(/^\d{10}$/)
            .meta({ examples: [null] })
            .exactOptional(),
          before: z
            .string()
            .regex(/^\d{10}$/)
            .meta({ examples: [null] })
            .exactOptional(),
          on: z
            .string()
            .regex(/^\d{10}$/)
            .meta({ examples: [null] })
            .exactOptional(),
          between: z
            .string()
            .regex(/^\[\d{10},\d{10}\]$/)
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
      expires_at: z
        .object({
          after: z
            .string()
            .regex(/^\d{10}$/)
            .meta({ examples: [null] })
            .exactOptional(),
          before: z
            .string()
            .regex(/^\d{10}$/)
            .meta({ examples: [null] })
            .exactOptional(),
          on: z
            .string()
            .regex(/^\d{10}$/)
            .meta({ examples: [null] })
            .exactOptional(),
          between: z
            .string()
            .regex(/^\[\d{10},\d{10}\]$/)
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
      created_at: z
        .object({
          after: z
            .string()
            .regex(/^\d{10}$/)
            .meta({ examples: [null] })
            .exactOptional(),
          before: z
            .string()
            .regex(/^\d{10}$/)
            .meta({ examples: [null] })
            .exactOptional(),
          on: z
            .string()
            .regex(/^\d{10}$/)
            .meta({ examples: [null] })
            .exactOptional(),
          between: z
            .string()
            .regex(/^\[\d{10},\d{10}\]$/)
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
      sort_by: z
        .looseObject({
          asc: z
            .enum(['effective_from', 'expires_at', 'created_at'])
            .meta({ examples: [null] })
            .exactOptional(),
          desc: z
            .enum(['effective_from', 'expires_at', 'created_at'])
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  ),
  validator(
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
