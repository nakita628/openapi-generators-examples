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
  CsvTaxRuleSchema,
} from '../components'

export const csvTaxRulesHandler = new Hono().post(
  '/csv_tax_rules',
  describeRoute({
    tags: ['csv_tax_rules'],
    summary: 'Taxes Csv import',
    operationId: 'taxes_csv_import',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({
                  csv_tax_rule: CsvTaxRuleSchema.meta({
                    description: 'Resource object representing csv_tax_rule',
                  }),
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
      'chargebee-event-actions': z
        .literal('all-disabled')
        .meta({ description: 'skip all actions to be done on the events' })
        .exactOptional(),
      'chargebee-event-email': z
        .literal('all-disabled')
        .meta({ description: 'skip only emails' })
        .exactOptional(),
      'chargebee-event-webhook': z
        .literal('all-disabled')
        .meta({ description: ' skip only webhooks' })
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
  validator(
    'form',
    z
      .object({
        tax_profile_name: z
          .string()
          .max(100)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        country: z
          .string()
          .max(50)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        state: z
          .string()
          .max(50)
          .default('*')
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        zip_code: z
          .string()
          .max(50)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        zip_code_start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        zip_code_end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax1_name: z
          .string()
          .max(100)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax1_rate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(100),
          )
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax1_juris_type: z
          .enum([
            'country',
            'federal',
            'state',
            'county',
            'city',
            'special',
            'unincorporated',
            'other',
          ])
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax1_juris_name: z
          .string()
          .max(250)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax1_juris_code: z
          .string()
          .max(250)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax2_name: z
          .string()
          .max(100)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax2_rate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(100),
          )
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax2_juris_type: z
          .enum([
            'country',
            'federal',
            'state',
            'county',
            'city',
            'special',
            'unincorporated',
            'other',
          ])
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax2_juris_name: z
          .string()
          .max(250)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax2_juris_code: z
          .string()
          .max(250)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax3_name: z
          .string()
          .max(100)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax3_rate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(100),
          )
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax3_juris_type: z
          .enum([
            'country',
            'federal',
            'state',
            'county',
            'city',
            'special',
            'unincorporated',
            'other',
          ])
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax3_juris_name: z
          .string()
          .max(250)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax3_juris_code: z
          .string()
          .max(250)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax4_name: z
          .string()
          .max(100)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax4_rate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(100),
          )
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax4_juris_type: z
          .enum([
            'country',
            'federal',
            'state',
            'county',
            'city',
            'special',
            'unincorporated',
            'other',
          ])
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax4_juris_name: z
          .string()
          .max(250)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        tax4_juris_code: z
          .string()
          .max(250)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        service_type: z
          .enum(['digital', 'other', 'not_applicable'])
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        time_zone: z
          .string()
          .max(4)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        valid_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        valid_till: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        overwrite: z
          .stringbool()
          .default(false)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
