import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringEnumSchema, CircularSchema } from '../components'

export const anythingHandler = new Hono()
  .put(
    '/anything/strings',
    sValidator(
      'json',
      type({
        'binary?': 'File',
        'binary (with default)': 'File',
        'blob?': type('string').describe(
          'Strings with `format: blob` should render a `<textarea>`.',
        ),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date (with pattern)?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        )
          .and(/(\d{4})-(\d{2})-(\d{2})/)
          .describe('This accepts a pattern of matching `(\\d{4})-(\\d{2})-(\\d{2})`'),
        'date-time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Unsupported due to the varying ways that `date-time` is utilized in API definitions for representing dates, the [lack of wide browser support for the input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/datetime-local#Browser_compatibility), and that it's not [RFC 3339](https://tools.ietf.org/html/rfc3339) compliant.",
        ),
        'html?': type('string').describe(
          'Strings with `format: html` should render a `<textarea>`.',
        ),
        'json?': type('string').describe(
          'This is a special ReadMe data type to render a `<textarea>` to be parsed as JSON',
        ),
        'string?': 'string',
        'password?': 'string',
        'password (minLength: 5, maxLength: 20)?': type('string')
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('This `format: password` input has a `minLength` and `maxLength` configured.'),
        'url?': 'string.url',
        'unknown-format?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/strings',
    sValidator(
      'json',
      type({
        'stock?': 'string',
        'description (markdown)?': type('string').describe(
          'This is a string with a **markdown** description: [link](ref:action-object)',
        ),
        'title?': 'string',
        required: type('string').describe('This string should be required.'),
        'default?': type('string').describe('This string has a `default` of `default value`.'),
        'default (null)?': type('string').describe('This string has a `default` of `null`.'),
        'default (required)': type('string').describe(
          'This string has a `default` of `default value` and is required.',
        ),
        'nullable?': type('string | null').describe('This string has is `nullable`.'),
        'enum?': "'available' | 'pending' | 'sold'",
        'enum (with default)?': type("'available' | 'pending' | 'sold'").describe(
          'This enum has a `default` of `available`.',
        ),
        'enum (with default and required)': type("'available' | 'pending' | 'sold'").describe(
          'This enum has a `default` of `available` and is required.',
        ),
        'enum (with empty option)?': type("'' | 'available' | 'pending' | 'sold'").describe(
          'This enum has a an empty string (`""`) as one of its available options.',
        ),
        'enum (with empty option and empty default)?': type("''").describe(
          'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything/strings/top-level-payloads', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .patch('/anything/strings/top-level-payloads', sValidator('json', type('string')), (c) => { throw new Error('Not implemented') })
  .put(
    '/anything/numbers',
    sValidator(
      'json',
      type({
        'integer (format: int8)?': 'number.integer',
        'integer (format: uint8)?': 'number.integer',
        'integer (format: int16)?': 'number.integer',
        'integer (format: uint16)?': 'number.integer',
        'integer (format: int32)?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'integer (format: int32, multipleOf: 2)?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer % 2',
        ).describe(
          'This `integer` input has `multipleOf: 2` set on itself to control the increment/decrement value set.',
        ),
        'integer (format: uint32)?': 'number.integer >= 0 & number.integer <= 4294967295',
        'integer (format: int64)?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'integer (format: uint64)?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          ),
        'number (format: float)?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'number (format: double)?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/numbers',
    sValidator(
      'json',
      type({
        'integer (stock)?': 'number.integer',
        'integer (markdown description)?': type('number.integer').describe(
          'This is an `integer` with a **markdown** description: [link](ref:action-object)',
        ),
        'integer (title)?': 'number.integer',
        'integer (required)': type('number.integer').describe('This integer should be required.'),
        'integer (default)?': type('number.integer').describe(
          'This integer has a `default` of `1234`.',
        ),
        'integer (default null)?': type('number.integer').describe(
          'This integer has a `default` of `null`.',
        ),
        'integer (default, required)': type('number.integer').describe(
          'This integer has a `default` of `1234` and is required.',
        ),
        'integer (nullable)?': type('number.integer | null').describe(
          'This integer is `nullable`.',
        ),
        'integer (minimum / maximum)?': type(
          'number.integer >= 100 & number.integer <= 999',
        ).describe('This integer has a `minimum` of `100` and `maximum` of `999`.'),
        'number (stock)?': 'number',
        'number (markdown description)?': type('number').describe(
          'This is a `number` with a **markdown** description: [link](ref:action-object)',
        ),
        'number (title)?': 'number',
        'number (required)': type('number').describe('This number should be required.'),
        'number (default)?': type('number').describe('This number has a `default` of `12.34`.'),
        'number (default, required)': type('number').describe(
          'This number has a `default` of `12.34` and is required.',
        ),
        'number (default null)?': type('number').describe('This number has a `default` of `null`.'),
        'number (nullable)?': type('number | null').describe('This number is `nullable`..'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/numbers',
    sValidator(
      'json',
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/booleans',
    sValidator(
      'json',
      type({
        'stock?': 'boolean',
        'description (markdown)?': type('boolean').describe(
          'This is a `boolean` with a **markdown** description: [link](ref:action-object)',
        ),
        'title?': 'boolean',
        required: type('boolean').describe('This boolean should be required.'),
        'default?': type('boolean').describe('This boolean has a `default` of `false`.'),
        'default (required)': type('boolean').describe('This boolean has a `default` of `false`.'),
        'inferred from enum?': type('true | false').describe(
          'Though this is missing a `type` declaration it should be treated as `boolean` because it contains an enum of `true` and `false`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/anything/booleans', sValidator('json', type('boolean')), (c) => { throw new Error('Not implemented') })
  .post(
    '/anything/arrays',
    sValidator(
      'json',
      type({
        'stock?': 'unknown[]',
        'with markdown description?': type('unknown[]').describe(
          'This is an `array` with a **markdown** description: [link](ref:action-object)',
        ),
        'with title?': 'unknown[]',
        'array<any>?': 'unknown[]',
        'array<any> (but no `items` property)?': type('unknown[]').describe(
          'Techncally this is a malformed schema, but we support it (for legacy reasons) and repair it to have `items: {}` when we generate JSON Schema for the form.\n\nThough its supported, not all OpenAPI validators allow it though so our support may regress at some point in the future.',
        ),
        'array<string>?': 'string[]',
        'array<string> (with overall `null` default)?': 'string[]',
        'array<string> (loaded via a $ref)?': type(StringEnumSchema).array(),
        'array<integer>?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'array<number>?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ).array(),
        'array<boolean>?': 'boolean[]',
        'array<object>?': type(
          type({
            'string?': 'string',
            'integer?': 'number.integer',
            'number?': 'number',
            'boolean?': 'boolean',
          }),
        ).array(),
        'array<object> (additionalProperties)?': 'unknown[]',
        'array<array<object>>?': type(type(type({ 'string?': 'string' })).array()).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/arrays/top-level-payloads',
    sValidator(
      'json',
      type(
        type({
          'string?': 'string',
          'integer?': 'number.integer',
          'number?': 'number',
          'boolean?': 'boolean',
          'array?': 'unknown[]',
          'object?': 'unknown',
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/anything/arrays/top-level-payloads', sValidator('json', type('string[]')), (c) => { throw new Error('Not implemented') })
  .post(
    '/anything/objects',
    sValidator(
      'json',
      type({
        'object?': type({
          'string?': 'string',
          'integer?': 'number.integer',
          'number?': 'number',
          'object?': type({ 'string?': 'string' }),
          'array?': 'string[]',
        }),
        'object (with `title`)?': type({
          'string?': 'string',
          'integer?': 'number.integer',
          'number?': 'number',
          'object?': type({ 'string?': 'string' }),
          'array?': 'string[]',
        }),
        'object (without an explicit `type`)?': type({
          'property1?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'property2?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }).describe(
          'Though this object is missing an explicit `type: object` property it should still be recognized as an object because it has `properties`.',
        ),
        'object (additionalProperties)?': 'unknown',
        'object (without `properties`)?': type({}).describe(
          'Because this object is missing a `properties` declaration we should treat it as if `additionalProperties: true` were present on it so the enduser can still use it with the form.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything/null', sValidator('json', type({ 'stock?': 'null' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/anything/mixed',
    sValidator(
      'json',
      type({
        'string and number?': type('string | number').describe(
          'This can be either a `string` or a `number`.',
        ),
        'string and boolean?': type('string | boolean').describe(
          'This can be either a `string` or a `boolean`.',
        ),
        'string and null?': type('string | null').describe(
          'This can be either a `string` or `null`.',
        ),
        'boolean and null?': type('boolean | null').describe(
          'This can be either a `boolean` or `null`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything/circular', sValidator('json', type({ 'circular?': CircularSchema })), (c) => { throw new Error('Not implemented') })
  .patch('/anything/circular', sValidator('json', CircularSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/anything/raw_body/top-level-payloads',
    sValidator('json', type({ 'RAW_BODY?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/raw_body/top-level-payloads',
    sValidator('json', type({ 'RAW_BODY?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/quirks',
    sValidator(
      'json',
      type({
        'missing type?': type('unknown').describe(
          'Though this request body property is missing a `type` declaration we should stil render a `string` input box so that the user can interact with it.',
        ),
        'missing type (on completely empty schema)?': 'unknown',
        'implicit array?': type('unknown').describe(
          "This array property is missing an explicit `type: array` but since it has an `items` declaration we're implicitly treating it as an array.",
        ),
        'implicit object?': type({ 'name?': 'string' }).describe(
          "This object property is missing an explicit `type: object` but since it has an `properties` declaration we're implicitly treating it as an object.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/quirks/polymorphism',
    sValidator('json', type('string & number.integer')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/quirks/polymorphism',
    sValidator(
      'json',
      type({
        'incompatible?': type('string & number.integer').describe(
          "This property consists of an `allOf` of a `string` and an `integer` schema. Since these two schemas are incompatible and we're unable to merge them per the `allOf` rules, we instead eliminate the `allOf` and render out a `string` instead.\n\nThis is obviously less than ideal but it assures that the user can still interact with the property.",
        ),
        'compatible?': type(type({ 'name?': 'string' }))
          .and(type({ 'name?': 'unknown' }))
          .describe(
            'Unlike the `incompatible` property above this `allOf` consists of two objects that **can** be merged.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/quirks/polymorphism',
    sValidator('json', type('string & number.integer').describe('I am a description')),
    (c) => { throw new Error('Not implemented') },
  )
