import { t, type UnwrapSchema } from 'elysia'
import { DocumentSuggesterOptionsSchema, StandardNameSchema } from '../../components/schemas'

export const ActionDefinesuggesterModel = {
  GET_DefineSuggesterQuery: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
    Suggester: t.ObjectString(
      {
        SuggesterName: StandardNameSchema,
        DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
      },
      {
        description:
          'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
      },
    ),
    Action: t.Literal('DefineSuggester'),
    Version: t.Literal('2013-01-01'),
  }),
  GET_DefineSuggesterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DefineSuggesterQuery: t.Object({
    Action: t.Literal('DefineSuggester'),
    Version: t.Literal('2013-01-01'),
  }),
  POST_DefineSuggesterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDefinesuggesterModel = {
  [k in keyof typeof ActionDefinesuggesterModel]: UnwrapSchema<
    (typeof ActionDefinesuggesterModel)[k]
  >
}
