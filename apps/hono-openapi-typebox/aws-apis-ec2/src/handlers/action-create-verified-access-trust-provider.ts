import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSpecificationSchema,
  StringSchema,
  CreateVerifiedAccessTrustProviderResultSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionCreateVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=CreateVerifiedAccessTrustProvider',
    describeRoute({
      operationId: 'GET_CreateVerifiedAccessTrustProvider',
      description:
        'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider will be evaluated by Amazon Web Services Verified Access, before allowing or denying the application request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateVerifiedAccessTrustProviderResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'The client identifier.' }),
                  ]),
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateVerifiedAccessTrustProvider',
    describeRoute({
      operationId: 'POST_CreateVerifiedAccessTrustProvider',
      description:
        'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider will be evaluated by Amazon Web Services Verified Access, before allowing or denying the application request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateVerifiedAccessTrustProviderResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateVerifiedAccessTrustProvider'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
