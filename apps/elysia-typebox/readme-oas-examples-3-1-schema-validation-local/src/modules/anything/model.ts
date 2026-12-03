import { t, type UnwrapSchema } from 'elysia'

export const AnythingModel = {
  getAnythingNumbersQuery: t.Object({
    'id-required': t.Number({ minimum: 10, maximum: 20, multipleOf: 2, example: 14, default: 12 }),
    'id-optional': t.Optional(
      t.Number({ minimum: 10, maximum: 20, multipleOf: 2, example: 14, default: 12 }),
    ),
    'id-exclusive-required': t.Number({
      exclusiveMinimum: 10,
      exclusiveMaximum: 20,
      multipleOf: 2,
      example: 14,
      default: 12,
    }),
    'id-exclusive-required-schema-v4': t.Number({
      exclusiveMinimum: 10,
      exclusiveMaximum: 20,
      multipleOf: 2,
      example: 14,
      default: 12,
    }),
    'id-exclusive-required-schema-v5': t.Number({
      exclusiveMinimum: 10,
      exclusiveMaximum: 20,
      multipleOf: 2,
      example: 14,
      default: 12,
    }),
    'id-exclusive-required-schema-v6': t.Number({
      exclusiveMinimum: 10,
      exclusiveMaximum: 20,
      multipleOf: 2,
      example: 14,
      default: 12,
    }),
    'id-exclusive-required-schema-v7': t.Number({
      exclusiveMinimum: 10,
      exclusiveMaximum: 20,
      multipleOf: 2,
      example: 14,
      default: 12,
    }),
    'id-exclusive-required-schema-v2019': t.Number({
      exclusiveMinimum: 10,
      exclusiveMaximum: 20,
      multipleOf: 2,
      example: 14,
      default: 12,
    }),
    'id-exclusive-required-schema-v2020': t.Number({
      exclusiveMinimum: 10,
      exclusiveMaximum: 20,
      multipleOf: 2,
      example: 14,
      default: 12,
    }),
    'id-exclusive-optional': t.Optional(
      t.Number({
        exclusiveMinimum: 10,
        exclusiveMaximum: 20,
        multipleOf: 2,
        example: 14,
        default: 12,
      }),
    ),
  }),
  getAnythingStringsQuery: t.Object({
    'name-length-required': t.String({
      minLength: 10,
      maxLength: 20,
      example: 'this is an example',
      default: 'this is a default',
    }),
    'name-length-optional': t.Optional(
      t.String({
        minLength: 10,
        maxLength: 20,
        example: 'this is an example',
        default: 'this is a default',
      }),
    ),
    'name-pattern-required': t.String({
      pattern: 'a\\w+b',
      example: 'aEXAMPLEb',
      default: 'aDEFAULTb',
    }),
    'name-pattern-optional': t.Optional(
      t.String({ pattern: 'a\\w+b', example: 'aEXAMPLEb', default: 'aDEFAULTb' }),
    ),
    'complex-pattern-required': t.String({
      pattern:
        '^(?:\\{[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7}\\}|[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7})$',
    }),
  }),
  getAnythingJsonschemaFormatsQuery: t.Object({
    'date-time': t.Date({
      example: '1996-12-19T16:39:57-08:00',
      default: '1985-04-12T23:20:50.52Z',
    }),
    date: t.Optional(t.Date({ example: '1996-12-19', default: '1985-04-12' })),
    time: t.Optional(
      t.String({ format: 'time', example: '16:39:57-08:00', default: '23:20:50.52' }),
    ),
    duration: t.Optional(t.String({ format: 'duration', example: 'TBD', default: 'TBD' })),
    email: t.Optional(
      t.String({ format: 'email', example: 'example@readme.io', default: 'default@readme.io' }),
    ),
    'idn-email': t.Optional(t.String({ example: 'अजय@डाटा.भारत', default: '用户@例子.广告' })),
    hostname: t.Optional(
      t.String({ format: 'hostname', example: 'readme.com', default: 'readme.io' }),
    ),
    'idn-hostname': t.Optional(t.String({ example: 'Bücher.example', default: 'Bücher.example' })),
    ipv4: t.Optional(t.String({ format: 'ipv4', example: '127.0.0.1', default: '127.0.0.1' })),
    ipv6: t.Optional(
      t.String({ format: 'ipv6', example: '0:0:0:0:0:0:0:1', default: '0:0:0:0:0:0:0:1' }),
    ),
    uri: t.Optional(
      t.String({
        format: 'uri',
        example: 'mailto:John.Doe@example.com',
        default: 'http://www.ietf.org/rfc/rfc2396.txt',
      }),
    ),
    'uri-reference': t.Optional(
      t.String({ format: 'uri-reference', example: '/example', default: '/default' }),
    ),
    iri: t.Optional(
      t.String({
        example: 'https://en.wiktionary.org/wiki/ῥόδον',
        default: 'https://en.wiktionary.org/wiki/Ῥόδος',
      }),
    ),
    'iri-reference': t.Optional(t.String({ example: '/wiki/ῥόδον', default: '/wiki/Ῥόδος' })),
    uuid: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4567-e89b-12d3-a456-426652340000',
        default: '123e4567-e89b-12d3-a456-426614174000',
      }),
    ),
    'uri-template': t.Optional(
      t.String({
        format: 'uri-template',
        example: 'http://example.com/dictionary/{term:1}/{term}',
        default: 'http://example.com/search{?q,lang}',
      }),
    ),
    'json-pointer': t.Optional(
      t.String({ format: 'json-pointer', example: '#/a~1b', default: '#/foo' }),
    ),
    'relative-json-pointer': t.Optional(
      t.String({
        format: 'relative-json-pointer',
        example: '2/foo/0',
        default: '1/nested/objects',
      }),
    ),
    regex: t.Optional(t.String({ format: 'regex', example: '/[Ee]xample/', default: '/default/' })),
  }),
  getAnythingOasFormatsQuery: t.Object({
    int32: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: '23456',
      default: '12345',
    }),
    int64: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '4000000000',
        default: '3000000000',
      }),
    ),
    float: t.Optional(t.Number({ format: 'float', example: '2.0', default: '1.0' })),
    double: t.Optional(
      t.Number({ format: 'double', example: '4000000000.0', default: '3000000000.0' }),
    ),
    byte: t.Optional(t.String({ format: 'byte' })),
    binary: t.Optional(t.File()),
    password: t.Optional(t.String({ example: '******' })),
  }),
  getAnythingBooleansQuery: t.Object({
    'tf-required': t.Boolean({ example: false, default: true }),
    'tf-optional': t.Optional(t.Boolean({ example: false, default: true })),
  }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
