import { t, type UnwrapSchema } from 'elysia'
import { ExpressionValueSchema, StandardNameSchema } from '../../components/schemas'

export const ActionDefineexpressionModel = {
  GET_DefineExpressionQuery: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
    Expression: t.ObjectString(
      { ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema },
      {
        description:
          'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
      },
    ),
    Action: t.Literal('DefineExpression'),
    Version: t.Literal('2013-01-01'),
  }),
  GET_DefineExpressionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DefineExpressionQuery: t.Object({
    Action: t.Literal('DefineExpression'),
    Version: t.Literal('2013-01-01'),
  }),
  POST_DefineExpressionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDefineexpressionModel = {
  [k in keyof typeof ActionDefineexpressionModel]: UnwrapSchema<
    (typeof ActionDefineexpressionModel)[k]
  >
}
