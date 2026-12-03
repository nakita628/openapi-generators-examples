import { t, type UnwrapSchema } from 'elysia'

export const AnythingModel = {
  number_enumSupportBody: t.Object({
    enum: t.Optional(
      t.UnionEnum([0, 1, 2], { description: "A regular ol' enum", default: undefined }),
    ),
    'enum *required': t.UnionEnum([0, 1, 2], {
      description: "A regular ol' enum",
      default: undefined,
    }),
    'enum (with default)': t.Optional(
      t.UnionEnum([0, 1, 2], { description: 'This enum has a `default` of `1`.', default: 1 }),
    ),
    'enum (with default) *required': t.UnionEnum([0, 1, 2], {
      description:
        'A required enum with a default (if a field is required it should probably always have a default, eh?)',
      default: 2,
    }),
    'enum (with example)': t.Optional(
      t.UnionEnum([0, 1, 2], {
        example: 1,
        description: 'This enum has a `example` of `1`.',
        default: undefined,
      }),
    ),
    'enum (with example) *required': t.UnionEnum([0, 1, 2], {
      example: 1,
      description: 'This enum has a `example` of `1` and is required.',
      default: undefined,
    }),
    'enum (with empty option)': t.Optional(
      t.UnionEnum(['', 0, 1, 2], {
        description: 'This enum has an empty string (`""`) as one of its available options.',
        default: undefined,
      }),
    ),
    'enum (with duplicate options)': t.Optional(
      t.UnionEnum(['', '', 0, 2, 2], {
        description: 'This enum has multiple duplicate options, they should get deduped in the UI',
        default: undefined,
      }),
    ),
  }),
  boolean_enumSupportBody: t.Object({
    enum: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], { description: "A regular ol' enum" }),
    ),
    'enum *required': t.Union([t.Literal(true), t.Literal(false)], {
      description: "A regular ol' enum",
    }),
    'enum (with default)': t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        description: 'This enum has a `default` of `false`.',
        default: false,
      }),
    ),
    'enum (with default) *required': t.Union([t.Literal(true), t.Literal(false)], {
      description:
        'A required enum with a default (if a field is required it should probably always have a default, eh?)',
      default: true,
    }),
  }),
  string_enumSupportBody: t.Object({
    enum: t.Optional(
      t.UnionEnum(['available', 'pending', 'sold'], {
        description: "A regular ol' enum",
        default: undefined,
      }),
    ),
    'enum *required': t.UnionEnum(['available', 'pending', 'sold'], {
      description: "A regular ol' enum",
      default: undefined,
    }),
    'enum (with default)': t.Optional(
      t.UnionEnum(['available', 'pending', 'sold'], {
        description: 'This enum has a `default` of `available`.',
        default: 'available',
      }),
    ),
    'enum (with default) *required': t.UnionEnum(['available', 'pending', 'sold'], {
      description:
        'A required enum with a default (if a field is required it should probably always have a default, eh?)',
      default: 'available',
    }),
    'enum (with example)': t.Optional(
      t.UnionEnum(['available', 'pending', 'sold'], {
        example: 'pending',
        description: 'This enum has a `example` of `pending`.',
        default: undefined,
      }),
    ),
    'enum (with example) *required': t.UnionEnum(['available', 'pending', 'sold'], {
      example: 'pending',
      description: 'This enum has a `example` of `pending` and is required.',
      default: undefined,
    }),
    'enum (with non-value example)': t.Optional(
      t.UnionEnum(['available', 'pending', 'sold'], {
        example: 'Choose...',
        description:
          "This enum has an example that isn't part of the enum, so the option does not get hidden",
        default: undefined,
      }),
    ),
    'enum (with non-value example) *required': t.UnionEnum(['available', 'pending', 'sold'], {
      example: 'Choose...',
      description:
        "This enum has an example that isn't part of the enum, so the option does not get hidden",
      default: undefined,
    }),
    'enum (with empty option)': t.Optional(
      t.UnionEnum(['', 'available', 'pending', 'sold'], {
        description: 'This enum has an empty string (`""`) as one of its available options.',
        default: undefined,
      }),
    ),
    'enum (with duplicate options)': t.Optional(
      t.UnionEnum(['', '', 'available', 'available'], {
        description: 'This enum has multiple duplicate options, they should get deduped in the UI',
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
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
