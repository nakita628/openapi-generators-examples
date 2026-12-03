import { t, type UnwrapSchema } from 'elysia'
import { CsvTaxRuleSchema } from '../../components/schemas'

export const CsvTaxRulesModel = {
  taxes_csv_importHeaders: t.Object({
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
  taxes_csv_importBody: t.Object(
    {
      tax_profile_name: t.Optional(t.String({ maxLength: 100, example: null, deprecated: false })),
      country: t.Optional(t.String({ maxLength: 50, example: null, deprecated: false })),
      state: t.Optional(
        t.String({ maxLength: 50, example: null, default: '*', deprecated: false }),
      ),
      zip_code: t.Optional(t.String({ maxLength: 50, example: null, deprecated: false })),
      zip_code_start: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          deprecated: false,
        }),
      ),
      zip_code_end: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          deprecated: false,
        }),
      ),
      tax1_name: t.Optional(t.String({ maxLength: 100, example: null, deprecated: false })),
      tax1_rate: t.Optional(
        t.Numeric({ format: 'double', minimum: 0, maximum: 100, example: null, deprecated: false }),
      ),
      tax1_juris_type: t.Optional(
        t.UnionEnum(
          ['country', 'federal', 'state', 'county', 'city', 'special', 'unincorporated', 'other'],
          { example: null, deprecated: false, default: undefined },
        ),
      ),
      tax1_juris_name: t.Optional(t.String({ maxLength: 250, example: null, deprecated: false })),
      tax1_juris_code: t.Optional(t.String({ maxLength: 250, example: null, deprecated: false })),
      tax2_name: t.Optional(t.String({ maxLength: 100, example: null, deprecated: false })),
      tax2_rate: t.Optional(
        t.Numeric({ format: 'double', minimum: 0, maximum: 100, example: null, deprecated: false }),
      ),
      tax2_juris_type: t.Optional(
        t.UnionEnum(
          ['country', 'federal', 'state', 'county', 'city', 'special', 'unincorporated', 'other'],
          { example: null, deprecated: false, default: undefined },
        ),
      ),
      tax2_juris_name: t.Optional(t.String({ maxLength: 250, example: null, deprecated: false })),
      tax2_juris_code: t.Optional(t.String({ maxLength: 250, example: null, deprecated: false })),
      tax3_name: t.Optional(t.String({ maxLength: 100, example: null, deprecated: false })),
      tax3_rate: t.Optional(
        t.Numeric({ format: 'double', minimum: 0, maximum: 100, example: null, deprecated: false }),
      ),
      tax3_juris_type: t.Optional(
        t.UnionEnum(
          ['country', 'federal', 'state', 'county', 'city', 'special', 'unincorporated', 'other'],
          { example: null, deprecated: false, default: undefined },
        ),
      ),
      tax3_juris_name: t.Optional(t.String({ maxLength: 250, example: null, deprecated: false })),
      tax3_juris_code: t.Optional(t.String({ maxLength: 250, example: null, deprecated: false })),
      tax4_name: t.Optional(t.String({ maxLength: 100, example: null, deprecated: false })),
      tax4_rate: t.Optional(
        t.Numeric({ format: 'double', minimum: 0, maximum: 100, example: null, deprecated: false }),
      ),
      tax4_juris_type: t.Optional(
        t.UnionEnum(
          ['country', 'federal', 'state', 'county', 'city', 'special', 'unincorporated', 'other'],
          { example: null, deprecated: false, default: undefined },
        ),
      ),
      tax4_juris_name: t.Optional(t.String({ maxLength: 250, example: null, deprecated: false })),
      tax4_juris_code: t.Optional(t.String({ maxLength: 250, example: null, deprecated: false })),
      service_type: t.Optional(
        t.UnionEnum(['digital', 'other', 'not_applicable'], {
          example: null,
          deprecated: false,
          default: undefined,
        }),
      ),
      time_zone: t.Optional(t.String({ maxLength: 4, example: null, deprecated: false })),
      valid_from: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          deprecated: false,
        }),
      ),
      valid_till: t.Optional(
        t.Integer({
          format: 'unix-time',
          maximum: 9007199254740991,
          example: null,
          deprecated: false,
        }),
      ),
      overwrite: t.Optional(t.BooleanString({ example: null, default: false, deprecated: false })),
    },
    { example: null },
  ),
  taxes_csv_importResponse200: t.Object({ csv_tax_rule: CsvTaxRuleSchema }, { example: null }),
} as const

export type CsvTaxRulesModel = {
  [k in keyof typeof CsvTaxRulesModel]: UnwrapSchema<(typeof CsvTaxRulesModel)[k]>
}
