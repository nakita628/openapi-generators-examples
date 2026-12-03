import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema, TLSSecurityPolicySchema } from '../../components/schemas'

export const ActionUpdatedomainendpointoptionsModel = {
  GET_UpdateDomainEndpointOptionsQuery: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
    DomainEndpointOptions: t.ObjectString(
      {
        EnforceHTTPS: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        TLSSecurityPolicy: t.Optional(t.Intersect([TLSSecurityPolicySchema, t.Unknown()])),
      },
      { description: "The domain's endpoint options." },
    ),
    Action: t.Literal('UpdateDomainEndpointOptions'),
    Version: t.Literal('2013-01-01'),
  }),
  GET_UpdateDomainEndpointOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateDomainEndpointOptionsQuery: t.Object({
    Action: t.Literal('UpdateDomainEndpointOptions'),
    Version: t.Literal('2013-01-01'),
  }),
  POST_UpdateDomainEndpointOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatedomainendpointoptionsModel = {
  [k in keyof typeof ActionUpdatedomainendpointoptionsModel]: UnwrapSchema<
    (typeof ActionUpdatedomainendpointoptionsModel)[k]
  >
}
