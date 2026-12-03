import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TLSSecurityPolicySchema } from '../components'

export const actionUpdateDomainEndpointOptionsHandler = new Hono()
  .get(
    '/#Action=UpdateDomainEndpointOptions',
    tbValidator(
      'query',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
        DomainEndpointOptions: Type.Object(
          {
            EnforceHTTPS: Type.Optional(
              Type.Intersect([
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                Type.Any({ description: 'Whether the domain is HTTPS only enabled.' }),
              ]),
            ),
            TLSSecurityPolicy: Type.Optional(
              Type.Intersect([
                TLSSecurityPolicySchema,
                Type.Any({ description: 'The minimum required TLS version' }),
              ]),
            ),
          },
          { description: "The domain's endpoint options." },
        ),
        Action: Type.Literal('UpdateDomainEndpointOptions'),
        Version: Type.Literal('2013-01-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateDomainEndpointOptions',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('UpdateDomainEndpointOptions'),
        Version: Type.Literal('2013-01-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
