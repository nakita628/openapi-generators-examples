import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSpecificationSchema, StringSchema } from '../components'

export const actionCreateVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=CreateVerifiedAccessTrustProvider',
    tbValidator(
      'query',
      Type.Object({
        TrustProviderType: Type.Union([Type.Literal('user'), Type.Literal('device')]),
        UserTrustProviderType: Type.Optional(
          Type.Union([Type.Literal('iam-identity-center'), Type.Literal('oidc')]),
        ),
        DeviceTrustProviderType: Type.Optional(
          Type.Union([Type.Literal('jamf'), Type.Literal('crowdstrike')]),
        ),
        OidcOptions: Type.Optional(
          Type.Object(
            {
              Issuer: Type.Optional(
                Type.Intersect([StringSchema, Type.Any({ description: 'The OIDC issuer.' })]),
              ),
              AuthorizationEndpoint: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The OIDC authorization endpoint.' }),
                ]),
              ),
              TokenEndpoint: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The OIDC token endpoint.' }),
                ]),
              ),
              UserInfoEndpoint: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The OIDC user info endpoint.' }),
                ]),
              ),
              ClientId: Type.Optional(
                Type.Intersect([StringSchema, Type.Any({ description: 'The client identifier.' })]),
              ),
              ClientSecret: Type.Optional(
                Type.Intersect([StringSchema, Type.Any({ description: 'The client secret.' })]),
              ),
              Scope: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
                  }),
                ]),
              ),
            },
            { description: 'Options for an OIDC-based, user-identity type trust provider.' },
          ),
        ),
        DeviceOptions: Type.Optional(
          Type.Object(
            {
              TenantId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The ID of the tenant application with the device-identity provider.',
                  }),
                ]),
              ),
            },
            { description: 'Options for a device-identity type trust provider.' },
          ),
        ),
        PolicyReferenceName: Type.String(),
        Description: Type.Optional(Type.String()),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        ClientToken: Type.Optional(Type.String()),
        DryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        Action: Type.Literal('CreateVerifiedAccessTrustProvider'),
        Version: Type.Literal('2016-11-15'),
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
    '/#Action=CreateVerifiedAccessTrustProvider',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateVerifiedAccessTrustProvider'),
        Version: Type.Literal('2016-11-15'),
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
