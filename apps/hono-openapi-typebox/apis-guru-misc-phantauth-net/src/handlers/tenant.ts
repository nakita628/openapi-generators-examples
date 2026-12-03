import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const tenantHandler = new Hono().get(
  '/tenant/:tenantname',
  describeRoute({
    description:
      "This endpoint allows you to get the data of a given PhantAuth tenant. To use the PhantAuth services, you don't need this endpoint.\nIt is, therefore, mainly used for debug/diagnostic purposes in tenant customization.\n\nTenantname is the name of the full DNS domain of the tenant you get.\nIn the case of an official and shared tenant (phantauth.net and phantauth.cf DNS domains), the DNS domain can be omitted (e.g. *default* or *faker*).",
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  '@id': 'https://phantauth.net/_faker/tenant/faker',
                  domain: false,
                  factories: ['team', 'user'],
                  factory: 'https://faker.phantauth.net/api{/kind,name}',
                  flags: 'small',
                  issuer: 'https://phantauth.net/_faker',
                  logo: 'https://phantauth-faker.now.sh/faker-logo.svg',
                  name: 'PhantAuth Faker',
                  sub: 'faker',
                  subtenant: false,
                  template: 'https://default.phantauth.net{/resource}',
                  theme:
                    'https://stackpath.bootstrapcdn.com/bootswatch/4.2.1/united/bootstrap.min.css',
                  website: 'https://phantauth.net/_faker',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  '@id': Type.Optional(
                    Type.String({ description: "The URL of the tenant's JSON representation." }),
                  ),
                  about: Type.Optional(
                    Type.String({
                      description:
                        'A detailed description of the tenant. If it takes the value of an URL, the description is downloaded from the given URL, otherwise the value it takes is the description itself. Markdown formatting can be used in the description.',
                    }),
                  ),
                  attribution: Type.Optional(
                    Type.String({
                      description:
                        'The attribution of the external data source or random user generator. Its value can have markdown formatting, that is, the external source can contain highlights and links.',
                    }),
                  ),
                  depot: Type.Optional(
                    Type.String({
                      description:
                        "It defines the place of the CSV file containing the resource data in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter.\n\nThe first line of the CSV file contains the resource property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
                    }),
                  ),
                  depots: Type.Optional(
                    Type.Array(Type.Any(), {
                      description:
                        'A list of resource types supported by the external CSV set in `depot`.',
                    }),
                  ),
                  domain: Type.Optional(
                    Type.Boolean({
                      description:
                        'True in the case of a domain tenant collecting several tenants, otherwise false.',
                    }),
                  ),
                  factories: Type.Optional(
                    Type.Array(Type.Any(), {
                      description:
                        'A list of resource types supported by the external generator set in `factory`.',
                    }),
                  ),
                  factory: Type.Optional(
                    Type.String({
                      description:
                        'The address of the custom random resource generator (user, team) in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter, and the identifier of the object to be generated in the `name` parameter.',
                    }),
                  ),
                  favicon: Type.Optional(
                    Type.String({
                      description:
                        "The URL of the tenant favicon. The image from this address appears as a shortcut icon in the browser when a user visits the tenant's webpages.",
                    }),
                  ),
                  issuer: Type.String({
                    description:
                      'The URL of the tenant OpenID Connect issuer. This value allows you to get, for example, the [OpenID Provider Metadata](https://openid.net/specs/openid-connect-discovery-1_0.html#ProviderMetadata).\nAs a webpage, it contains information on the use if the given tenant.',
                  }),
                  logo: Type.Optional(
                    Type.String({
                      description:
                        "The URL of the tenant logo. The image from this address appears in the address bar of the tenant's webpages and the pages that contain the list of available tenants.",
                    }),
                  ),
                  name: Type.Optional(
                    Type.String({
                      description:
                        "The displayed tenant name. In lack of such name, the DNS name of the tenant is displayed in the address bar of the tenant's webpages.",
                    }),
                  ),
                  script: Type.Optional(
                    Type.String({
                      description:
                        'The URL of a custom JavaScript file can be automatically inserted in the login.html, consent.html, és test.html pages.',
                    }),
                  ),
                  sheet: Type.Optional(
                    Type.String({
                      description:
                        "It is used to give the identifyer of a public Google Sheet document. The first line of the table contains the user property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
                    }),
                  ),
                  sub: Type.String({
                    description:
                      'The fully qualified DNS domain name of the tenant. In the case of official and shared tenants (phantauth.net and phantauth.cf DNS domain), the DNS domain can be omitted (e.g. *default* or *faker*).',
                  }),
                  subtenant: Type.Optional(
                    Type.Boolean({
                      description:
                        'True in the case of a tenant referred to in a domain tenant, otherwise false.',
                    }),
                  ),
                  summary: Type.Optional(
                    Type.String({
                      description:
                        "A one-line description, the watchword of the tenant. It appears on the tenant's startup page and the pages that contain the list of available tenants. It takes the valua of an unformatted text.",
                    }),
                  ),
                  template: Type.Optional(
                    Type.String({
                      description:
                        'It defines the place of the templates of the HTML pages of the tenant in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the page name in a `resource` parameter. By default, it takes the following value: `https://default.phantauth.net{/resource}`.',
                    }),
                  ),
                  theme: Type.Optional(
                    Type.String({
                      description:
                        "The URL of the CSS style sheet used for the tenant's webpages.\nThe default webpage templates were created by the use of the Bootstrap library, therefore, the Bootstrap CSS URL has to be provided when such a webpage is used.",
                    }),
                  ),
                  userinfo: Type.Optional(Type.String()),
                  website: Type.Optional(
                    Type.String({
                      description:
                        "The website address associated with the tenant. If a tenant doesn't have a website, its value is identical with that of the `issuer` property.",
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get a Tenant',
    tags: ['Tenant'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ tenantname: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
