import { t, type UnwrapSchema } from 'elysia'
import { CircularSchema, StringEnumSchema } from '../../components/schemas'

export const AnythingModel = {
  string_formatSupportBody: t.Object({
    binary: t.Optional(t.File()),
    'binary (with default)': t.File({ default: 'data:text/plain;name=file1.txt;base64,dGVzdDE=' }),
    blob: t.Optional(
      t.String({
        example: 'This is some example content for this parameter.',
        description: 'Strings with `format: blob` should render a `<textarea>`.',
      }),
    ),
    date: t.Optional(t.Date()),
    'date (with pattern)': t.Optional(
      t.Date({ description: 'This accepts a pattern of matching `(\\d{4})-(\\d{2})-(\\d{2})`' }),
    ),
    'date-time': t.Optional(
      t.Date({
        description:
          "Unsupported due to the varying ways that `date-time` is utilized in API definitions for representing dates, the [lack of wide browser support for the input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/datetime-local#Browser_compatibility), and that it's not [RFC 3339](https://tools.ietf.org/html/rfc3339) compliant.",
      }),
    ),
    html: t.Optional(
      t.String({ description: 'Strings with `format: html` should render a `<textarea>`.' }),
    ),
    json: t.Optional(
      t.String({
        description:
          'This is a special ReadMe data type to render a `<textarea>` to be parsed as JSON',
      }),
    ),
    string: t.Optional(t.String()),
    password: t.Optional(t.String()),
    'password (minLength: 5, maxLength: 20)': t.Optional(
      t.String({
        minLength: 5,
        maxLength: 20,
        description: 'This `format: password` input has a `minLength` and `maxLength` configured.',
      }),
    ),
    url: t.Optional(t.String({ format: 'url' })),
    'unknown-format': t.Optional(t.String()),
  }),
  string_schemaSupportBody: t.Object({
    stock: t.Optional(t.String()),
    'description (markdown)': t.Optional(
      t.String({
        description: 'This is a string with a **markdown** description: [link](ref:action-object)',
      }),
    ),
    title: t.Optional(t.String({ title: 'This string has a `title` property.' })),
    required: t.String({ description: 'This string should be required.' }),
    default: t.Optional(
      t.String({
        description: 'This string has a `default` of `default value`.',
        default: 'default value',
      }),
    ),
    'default (null)': t.Optional(
      t.String({ description: 'This string has a `default` of `null`.', default: null }),
    ),
    'default (required)': t.String({
      description: 'This string has a `default` of `default value` and is required.',
      default: 'default value',
    }),
    nullable: t.Optional(
      t.Union([t.String({ description: 'This string has is `nullable`.' }), t.Null()]),
    ),
    enum: t.Optional(t.UnionEnum(['available', 'pending', 'sold'], { default: undefined })),
    'enum (with default)': t.Optional(
      t.UnionEnum(['available', 'pending', 'sold'], {
        description: 'This enum has a `default` of `available`.',
        default: 'available',
      }),
    ),
    'enum (with default and required)': t.UnionEnum(['available', 'pending', 'sold'], {
      description: 'This enum has a `default` of `available` and is required.',
      default: 'available',
    }),
    'enum (with empty option)': t.Optional(
      t.UnionEnum(['', 'available', 'pending', 'sold'], {
        description: 'This enum has a an empty string (`""`) as one of its available options.',
        default: undefined,
      }),
    ),
    'enum (with empty option and empty default)': t.Optional(
      t.Literal('', {
        description:
          'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
        default: '',
      }),
    ),
  }),
  string_topLevelBody: t.String(),
  string_topLevelJSONBody: t.String(),
  number_formatSupportBody: t.Object({
    'integer (format: int8)': t.Optional(t.Integer({ format: 'int8', maximum: 9007199254740991 })),
    'integer (format: uint8)': t.Optional(
      t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
    ),
    'integer (format: int16)': t.Optional(
      t.Integer({ format: 'int16', maximum: 9007199254740991 }),
    ),
    'integer (format: uint16)': t.Optional(
      t.Integer({ format: 'uint16', maximum: 9007199254740991 }),
    ),
    'integer (format: int32)': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'integer (format: int32, multipleOf: 2)': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        multipleOf: 2,
        description:
          'This `integer` input has `multipleOf: 2` set on itself to control the increment/decrement value set.',
      }),
    ),
    'integer (format: uint32)': t.Optional(
      t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
    ),
    'integer (format: int64)': t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    'integer (format: uint64)': t.Optional(
      t.Integer({ format: 'uint64', maximum: 9007199254740991 }),
    ),
    'number (format: float)': t.Optional(t.Number({ format: 'float' })),
    'number (format: double)': t.Optional(t.Number({ format: 'double' })),
  }),
  number_schemaSupportBody: t.Object({
    'integer (stock)': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'integer (markdown description)': t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This is an `integer` with a **markdown** description: [link](ref:action-object)',
      }),
    ),
    'integer (title)': t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'This integer has a `title` property.' }),
    ),
    'integer (required)': t.Integer({
      maximum: 9007199254740991,
      description: 'This integer should be required.',
    }),
    'integer (default)': t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'This integer has a `default` of `1234`.',
        default: 1234,
      }),
    ),
    'integer (default null)': t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'This integer has a `default` of `null`.',
        default: null,
      }),
    ),
    'integer (default, required)': t.Integer({
      maximum: 9007199254740991,
      description: 'This integer has a `default` of `1234` and is required.',
      default: 1234,
    }),
    'integer (nullable)': t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'This integer is `nullable`.' }),
        t.Null(),
      ]),
    ),
    'integer (minimum / maximum)': t.Optional(
      t.Integer({
        minimum: 100,
        maximum: 999,
        description: 'This integer has a `minimum` of `100` and `maximum` of `999`.',
      }),
    ),
    'number (stock)': t.Optional(t.Number()),
    'number (markdown description)': t.Optional(
      t.Number({
        description:
          'This is a `number` with a **markdown** description: [link](ref:action-object)',
      }),
    ),
    'number (title)': t.Optional(t.Number({ title: 'This number has a `title` property.' })),
    'number (required)': t.Number({ description: 'This number should be required.' }),
    'number (default)': t.Optional(
      t.Number({ description: 'This number has a `default` of `12.34`.', default: 12.34 }),
    ),
    'number (default, required)': t.Number({
      description: 'This number has a `default` of `12.34` and is required.',
      default: 12.34,
    }),
    'number (default null)': t.Optional(
      t.Number({ description: 'This number has a `default` of `null`.', default: null }),
    ),
    'number (nullable)': t.Optional(
      t.Union([t.Number({ description: 'This number is `nullable`..' }), t.Null()]),
    ),
  }),
  number_topLevelBody: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  boolean_schemaSupportBody: t.Object({
    stock: t.Optional(t.Boolean()),
    'description (markdown)': t.Optional(
      t.Boolean({
        description:
          'This is a `boolean` with a **markdown** description: [link](ref:action-object)',
      }),
    ),
    title: t.Optional(t.Boolean({ title: 'This boolean has a `title` property.' })),
    required: t.Boolean({ description: 'This boolean should be required.' }),
    default: t.Optional(
      t.Boolean({ description: 'This boolean has a `default` of `false`.', default: false }),
    ),
    'default (required)': t.Boolean({
      description: 'This boolean has a `default` of `false`.',
      default: false,
    }),
    'inferred from enum': t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        description:
          'Though this is missing a `type` declaration it should be treated as `boolean` because it contains an enum of `true` and `false`.',
      }),
    ),
  }),
  boolean_topLevelBody: t.Boolean(),
  array_schemaSupportBody: t.Object({
    stock: t.Optional(t.Array(t.Unknown())),
    'with markdown description': t.Optional(
      t.Array(t.Unknown(), {
        description:
          'This is an `array` with a **markdown** description: [link](ref:action-object)',
      }),
    ),
    'with title': t.Optional(t.Array(t.Unknown(), { title: 'This array has a `title` property.' })),
    'array<any>': t.Optional(t.Array(t.Unknown())),
    'array<any> (but no `items` property)': t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Techncally this is a malformed schema, but we support it (for legacy reasons) and repair it to have `items: {}` when we generate JSON Schema for the form.\n\nThough its supported, not all OpenAPI validators allow it though so our support may regress at some point in the future.',
      }),
    ),
    'array<string>': t.Optional(t.Array(t.String())),
    'array<string> (with overall `null` default)': t.Optional(
      t.Array(t.String(), { default: null }),
    ),
    'array<string> (loaded via a $ref)': t.Optional(t.Array(StringEnumSchema)),
    'array<integer>': t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ),
    'array<number>': t.Optional(t.Array(t.Number({ format: 'float' }))),
    'array<boolean>': t.Optional(t.Array(t.Boolean())),
    'array<object>': t.Optional(
      t.Array(
        t.Object({
          string: t.Optional(t.String()),
          integer: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          number: t.Optional(t.Number()),
          boolean: t.Optional(t.Boolean()),
        }),
      ),
    ),
    'array<object> (additionalProperties)': t.Optional(t.Array(t.Object({}))),
    'array<array<object>>': t.Optional(
      t.Array(t.Array(t.Object({ string: t.Optional(t.String()) }))),
    ),
  }),
  array_topLevelObjectsBody: t.Array(
    t.Object({
      string: t.Optional(t.String()),
      integer: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      number: t.Optional(t.Number()),
      boolean: t.Optional(t.Boolean()),
      array: t.Optional(t.Array(t.Unknown())),
      object: t.Optional(t.Object({})),
    }),
  ),
  array_topLevelPrimitivesBody: t.Array(t.String()),
  object_schemaSupportBody: t.Object({
    object: t.Optional(
      t.Object({
        string: t.Optional(t.String()),
        integer: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        number: t.Optional(t.Number()),
        object: t.Optional(t.Object({ string: t.Optional(t.String()) })),
        array: t.Optional(t.Array(t.String())),
      }),
    ),
    'object (with `title`)': t.Optional(
      t.Object(
        {
          string: t.Optional(t.String()),
          integer: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          number: t.Optional(t.Number()),
          object: t.Optional(t.Object({ string: t.Optional(t.String()) })),
          array: t.Optional(t.Array(t.String())),
        },
        { title: 'This object has a `title` property.' },
      ),
    ),
    'object (without an explicit `type`)': t.Optional(
      t.Object(
        {
          property1: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          property2: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        },
        {
          description:
            'Though this object is missing an explicit `type: object` property it should still be recognized as an object because it has `properties`.',
        },
      ),
    ),
    'object (additionalProperties)': t.Optional(t.Object({})),
    'object (without `properties`)': t.Optional(
      t.Object(
        {},
        {
          description:
            'Because this object is missing a `properties` declaration we should treat it as if `additionalProperties: true` were present on it so the enduser can still use it with the form.',
        },
      ),
    ),
  }),
  null_schemaSupportBody: t.Object({ stock: t.Optional(t.Null()) }),
  mixed_schemaSupportBody: t.Object({
    'string and number': t.Optional(
      t.Union([
        t.String({ description: 'This can be either a `string` or a `number`.' }),
        t.Number({ description: 'This can be either a `string` or a `number`.' }),
      ]),
    ),
    'string and boolean': t.Optional(
      t.Union([
        t.String({ description: 'This can be either a `string` or a `boolean`.' }),
        t.Boolean({ description: 'This can be either a `string` or a `boolean`.' }),
      ]),
    ),
    'string and null': t.Optional(
      t.Union([t.String({ description: 'This can be either a `string` or `null`.' }), t.Null()]),
    ),
    'boolean and null': t.Optional(
      t.Union([t.Boolean({ description: 'This can be either a `boolean` or `null`.' }), t.Null()]),
    ),
  }),
  circular_handlingBody: t.Object({ circular: t.Optional(CircularSchema) }),
  raw_body_topLevelBody: t.Object({ RAW_BODY: t.Optional(t.String()) }),
  raw_body_topLevelJSONBody: t.Object({ RAW_BODY: t.Optional(t.String()) }),
  quirks_missingTypeBody: t.Object({
    'missing type': t.Optional(t.Unknown()),
    'missing type (on completely empty schema)': t.Optional(t.Unknown()),
    'implicit array': t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          "This array property is missing an explicit `type: array` but since it has an `items` declaration we're implicitly treating it as an array.",
      }),
    ),
    'implicit object': t.Optional(
      t.Object(
        { name: t.Optional(t.String({ default: 'buster' })) },
        {
          description:
            "This object property is missing an explicit `type: object` but since it has an `properties` declaration we're implicitly treating it as an object.",
        },
      ),
    ),
  }),
  quirks_entirelyIncompatibleAllOfBody: t.Integer({ maximum: 9007199254740991 }),
  quirks_incompatibleNestedAllOfBody: t.Object({
    incompatible: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "This property consists of an `allOf` of a `string` and an `integer` schema. Since these two schemas are incompatible and we're unable to merge them per the `allOf` rules, we instead eliminate the `allOf` and render out a `string` instead.\n\nThis is obviously less than ideal but it assures that the user can still interact with the property.",
      }),
    ),
    compatible: t.Optional(
      t.Intersect(
        [t.Object({ name: t.Optional(t.String()) }), t.Object({ name: t.Optional(t.Unknown()) })],
        {
          description:
            'Unlike the `incompatible` property above this `allOf` consists of two objects that **can** be merged.',
        },
      ),
    ),
  }),
  quirks_partiallyUsableIncompatibleAllOfBody: t.Integer({
    maximum: 9007199254740991,
    description: 'I am a description',
  }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
