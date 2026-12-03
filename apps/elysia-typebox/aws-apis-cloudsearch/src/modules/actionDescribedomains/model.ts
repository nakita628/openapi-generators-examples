import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribedomainsModel = {
  GET_DescribeDomainsQuery: t.Object({
    DomainNames: t.Optional(
      t.Array(
        t.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
        { description: 'A list of domain names.' },
      ),
    ),
    Action: t.Literal('DescribeDomains'),
    Version: t.Literal('2013-01-01'),
  }),
  GET_DescribeDomainsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDomainsQuery: t.Object({
    Action: t.Literal('DescribeDomains'),
    Version: t.Literal('2013-01-01'),
  }),
  POST_DescribeDomainsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedomainsModel = {
  [k in keyof typeof ActionDescribedomainsModel]: UnwrapSchema<
    (typeof ActionDescribedomainsModel)[k]
  >
}
