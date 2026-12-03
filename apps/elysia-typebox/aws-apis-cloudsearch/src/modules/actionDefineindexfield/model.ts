import { t, type UnwrapSchema } from 'elysia'
import {
  DateArrayOptionsSchema,
  DateOptionsSchema,
  DoubleArrayOptionsSchema,
  DoubleOptionsSchema,
  DynamicFieldNameSchema,
  IndexFieldTypeSchema,
  IntArrayOptionsSchema,
  IntOptionsSchema,
  LatLonOptionsSchema,
  LiteralArrayOptionsSchema,
  LiteralOptionsSchema,
  TextArrayOptionsSchema,
  TextOptionsSchema,
} from '../../components/schemas'

export const ActionDefineindexfieldModel = {
  GET_DefineIndexFieldQuery: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
    IndexField: t.ObjectString(
      {
        IndexFieldName: t.Intersect([DynamicFieldNameSchema, t.Unknown()]),
        IndexFieldType: IndexFieldTypeSchema,
        IntOptions: t.Optional(IntOptionsSchema),
        DoubleOptions: t.Optional(DoubleOptionsSchema),
        LiteralOptions: t.Optional(LiteralOptionsSchema),
        TextOptions: t.Optional(TextOptionsSchema),
        DateOptions: t.Optional(DateOptionsSchema),
        LatLonOptions: t.Optional(LatLonOptionsSchema),
        IntArrayOptions: t.Optional(IntArrayOptionsSchema),
        DoubleArrayOptions: t.Optional(DoubleArrayOptionsSchema),
        LiteralArrayOptions: t.Optional(LiteralArrayOptionsSchema),
        TextArrayOptions: t.Optional(TextArrayOptionsSchema),
        DateArrayOptions: t.Optional(DateArrayOptionsSchema),
      },
      {
        description:
          'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
      },
    ),
    Action: t.Literal('DefineIndexField'),
    Version: t.Literal('2013-01-01'),
  }),
  GET_DefineIndexFieldHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DefineIndexFieldQuery: t.Object({
    Action: t.Literal('DefineIndexField'),
    Version: t.Literal('2013-01-01'),
  }),
  POST_DefineIndexFieldHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDefineindexfieldModel = {
  [k in keyof typeof ActionDefineindexfieldModel]: UnwrapSchema<
    (typeof ActionDefineindexfieldModel)[k]
  >
}
