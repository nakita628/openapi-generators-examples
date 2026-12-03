import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.object({
                  csv_tax_rule: v.pipe(
                    CsvTaxRuleSchema,
                    v.description('Resource object representing csv_tax_rule'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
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
    v.partial(
      v.object({
        'chargebee-request-origin-device': v.pipe(
          v.string(),
          v.description('The device from which the customer has made the request'),
          v.metadata({ examples: ['Android'] }),
        ),
        'chargebee-request-origin-user': v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The email address of your customer/user. Use this when the email address has only ASCII characters.',
          ),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        'chargebee-request-origin-user-encoded': v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
          ),
          v.metadata({ examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'] }),
        ),
        'chargebee-request-origin-ip': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
            ),
          ),
          v.description('The IP address of the customer where the request originated'),
          v.metadata({ examples: ['192.168.1.2'] }),
        ),
        'chargebee-event-actions': v.pipe(
          v.literal('all-disabled'),
          v.description('skip all actions to be done on the events'),
        ),
        'chargebee-event-email': v.pipe(
          v.literal('all-disabled'),
          v.description('skip only emails'),
        ),
        'chargebee-event-webhook': v.pipe(
          v.literal('all-disabled'),
          v.description(' skip only webhooks'),
        ),
        'chargebee-business-entity-id': v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
        ),
      }),
    ),
  ),
  validator(
    'form',
    v.pipe(
      v.object({
        tax_profile_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        state: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(50)), '*'),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        zip_code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        zip_code_start: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        zip_code_end: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax1_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax1_rate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(100),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax1_juris_type: v.optional(
          v.pipe(
            v.picklist([
              'country',
              'federal',
              'state',
              'county',
              'city',
              'special',
              'unincorporated',
              'other',
            ]),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax1_juris_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax1_juris_code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax2_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax2_rate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(100),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax2_juris_type: v.optional(
          v.pipe(
            v.picklist([
              'country',
              'federal',
              'state',
              'county',
              'city',
              'special',
              'unincorporated',
              'other',
            ]),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax2_juris_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax2_juris_code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax3_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax3_rate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(100),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax3_juris_type: v.optional(
          v.pipe(
            v.picklist([
              'country',
              'federal',
              'state',
              'county',
              'city',
              'special',
              'unincorporated',
              'other',
            ]),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax3_juris_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax3_juris_code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax4_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax4_rate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(100),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax4_juris_type: v.optional(
          v.pipe(
            v.picklist([
              'country',
              'federal',
              'state',
              'county',
              'city',
              'special',
              'unincorporated',
              'other',
            ]),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax4_juris_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        tax4_juris_code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        service_type: v.optional(
          v.pipe(
            v.picklist(['digital', 'other', 'not_applicable']),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        time_zone: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        valid_from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        valid_till: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        overwrite: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
