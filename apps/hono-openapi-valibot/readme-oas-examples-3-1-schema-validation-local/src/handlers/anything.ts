import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const anythingHandler = new Hono()
  .get(
    '/anything/numbers',
    describeRoute({
      summary: 'Number validation',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        'id-required': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 10, maximum: 20, multipleOf: 2 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(10),
              v.maxValue(20),
              v.multipleOf(2),
            ),
            '12',
          ),
          v.metadata({ examples: [14], default: 12 }),
        ),
        'id-optional': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 10, maximum: 20, multipleOf: 2 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(10),
              v.maxValue(20),
              v.multipleOf(2),
            ),
            '12',
          ),
          v.metadata({ examples: [14], default: 12 }),
        ),
        'id-exclusive-required': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                exclusiveMinimum: 10,
                exclusiveMaximum: 20,
                multipleOf: 2,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.gtValue(10),
              v.ltValue(20),
              v.multipleOf(2),
            ),
            '12',
          ),
          v.metadata({ examples: [14], default: 12 }),
        ),
        'id-exclusive-required-schema-v4': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                exclusiveMinimum: 10,
                exclusiveMaximum: 20,
                multipleOf: 2,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.gtValue(10),
              v.ltValue(20),
              v.multipleOf(2),
            ),
            '12',
          ),
          v.metadata({ examples: [14], default: 12 }),
        ),
        'id-exclusive-required-schema-v5': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                exclusiveMinimum: 10,
                exclusiveMaximum: 20,
                multipleOf: 2,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.gtValue(10),
              v.ltValue(20),
              v.multipleOf(2),
            ),
            '12',
          ),
          v.metadata({ examples: [14], default: 12 }),
        ),
        'id-exclusive-required-schema-v6': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                exclusiveMinimum: 10,
                exclusiveMaximum: 20,
                multipleOf: 2,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.gtValue(10),
              v.ltValue(20),
              v.multipleOf(2),
            ),
            '12',
          ),
          v.metadata({ examples: [14], default: 12 }),
        ),
        'id-exclusive-required-schema-v7': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                exclusiveMinimum: 10,
                exclusiveMaximum: 20,
                multipleOf: 2,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.gtValue(10),
              v.ltValue(20),
              v.multipleOf(2),
            ),
            '12',
          ),
          v.metadata({ examples: [14], default: 12 }),
        ),
        'id-exclusive-required-schema-v2019': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                exclusiveMinimum: 10,
                exclusiveMaximum: 20,
                multipleOf: 2,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.gtValue(10),
              v.ltValue(20),
              v.multipleOf(2),
            ),
            '12',
          ),
          v.metadata({ examples: [14], default: 12 }),
        ),
        'id-exclusive-required-schema-v2020': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                exclusiveMinimum: 10,
                exclusiveMaximum: 20,
                multipleOf: 2,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.gtValue(10),
              v.ltValue(20),
              v.multipleOf(2),
            ),
            '12',
          ),
          v.metadata({ examples: [14], default: 12 }),
        ),
        'id-exclusive-optional': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                exclusiveMinimum: 10,
                exclusiveMaximum: 20,
                multipleOf: 2,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.gtValue(10),
              v.ltValue(20),
              v.multipleOf(2),
            ),
            '12',
          ),
          v.metadata({ examples: [14], default: 12 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/strings',
    describeRoute({
      summary: 'String validation',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        'name-length-required': v.pipe(
          v.optional(
            v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(20)),
            'this is a default',
          ),
          v.metadata({ examples: ['this is an example'] }),
        ),
        'name-length-optional': v.pipe(
          v.optional(
            v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(20)),
            'this is a default',
          ),
          v.metadata({ examples: ['this is an example'] }),
        ),
        'name-pattern-required': v.pipe(
          v.optional(v.pipe(v.string(), v.regex(/a\w+b/)), 'aDEFAULTb'),
          v.metadata({ examples: ['aEXAMPLEb'] }),
        ),
        'name-pattern-optional': v.pipe(
          v.optional(v.pipe(v.string(), v.regex(/a\w+b/)), 'aDEFAULTb'),
          v.metadata({ examples: ['aEXAMPLEb'] }),
        ),
        'complex-pattern-required': v.pipe(
          v.string(),
          v.regex(
            /^(?:\{[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7}\}|[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/jsonschema-formats',
    describeRoute({
      summary: 'Formats defined by JSON Schema',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        'date-time': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            '1985-04-12T23:20:50.52Z',
          ),
          v.metadata({ examples: ['1996-12-19T16:39:57-08:00'] }),
        ),
        date: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            '1985-04-12',
          ),
          v.metadata({ examples: ['1996-12-19'] }),
        ),
        time: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
              ),
            ),
            '23:20:50.52',
          ),
          v.metadata({ examples: ['16:39:57-08:00'] }),
        ),
        duration: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ),
            'TBD',
          ),
          v.metadata({ examples: ['TBD'] }),
        ),
        email: v.pipe(
          v.optional(v.pipe(v.string(), v.email()), 'default@readme.io'),
          v.metadata({ examples: ['example@readme.io'] }),
        ),
        'idn-email': v.pipe(
          v.optional(v.string(), '用户@例子.广告'),
          v.metadata({ examples: ['अजय@डाटा.भारत'] }),
        ),
        hostname: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ),
            'readme.io',
          ),
          v.metadata({ examples: ['readme.com'] }),
        ),
        'idn-hostname': v.pipe(
          v.optional(v.string(), 'Bücher.example'),
          v.metadata({ examples: ['Bücher.example'] }),
        ),
        ipv4: v.pipe(
          v.optional(v.pipe(v.string(), v.ipv4()), '127.0.0.1'),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
        ipv6: v.pipe(
          v.optional(v.pipe(v.string(), v.ipv6()), '0:0:0:0:0:0:0:1'),
          v.metadata({ examples: ['0:0:0:0:0:0:0:1'] }),
        ),
        uri: v.pipe(
          v.optional(v.pipe(v.string(), v.url()), 'http://www.ietf.org/rfc/rfc2396.txt'),
          v.metadata({ examples: ['mailto:John.Doe@example.com'] }),
        ),
        'uri-reference': v.pipe(
          v.optional(v.string(), '/default'),
          v.metadata({ examples: ['/example'] }),
        ),
        iri: v.pipe(
          v.optional(v.string(), 'https://en.wiktionary.org/wiki/Ῥόδος'),
          v.metadata({ examples: ['https://en.wiktionary.org/wiki/ῥόδον'] }),
        ),
        'iri-reference': v.pipe(
          v.optional(v.string(), '/wiki/Ῥόδος'),
          v.metadata({ examples: ['/wiki/ῥόδον'] }),
        ),
        uuid: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            '123e4567-e89b-12d3-a456-426614174000',
          ),
          v.metadata({ examples: ['123e4567-e89b-12d3-a456-426652340000'] }),
        ),
        'uri-template': v.pipe(
          v.optional(v.string(), 'http://example.com/search{?q,lang}'),
          v.metadata({ examples: ['http://example.com/dictionary/{term:1}/{term}'] }),
        ),
        'json-pointer': v.pipe(
          v.optional(v.string(), '#/foo'),
          v.metadata({ examples: ['#/a~1b'] }),
        ),
        'relative-json-pointer': v.pipe(
          v.optional(v.string(), '1/nested/objects'),
          v.metadata({ examples: ['2/foo/0'] }),
        ),
        regex: v.pipe(
          v.optional(v.string(), '/default/'),
          v.metadata({ examples: ['/[Ee]xample/'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/oas-formats',
    describeRoute({
      summary: 'Formats defined by OAS',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        int32: v.pipe(
          v.optional(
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
            '12345',
          ),
          v.metadata({ examples: ['23456'], default: 12345 }),
        ),
        int64: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '3000000000',
          ),
          v.metadata({ examples: ['4000000000'] }),
        ),
        float: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '1',
          ),
          v.metadata({ examples: ['2.0'], default: 1 }),
        ),
        double: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '3000000000',
          ),
          v.metadata({ examples: ['4000000000.0'], default: 3000000000 }),
        ),
        byte: v.optional(v.string()),
        binary: v.optional(v.file()),
        password: v.optional(v.pipe(v.string(), v.metadata({ examples: ['******'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/booleans',
    describeRoute({
      summary: 'Booleans',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        'tf-required': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
        'tf-optional': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
