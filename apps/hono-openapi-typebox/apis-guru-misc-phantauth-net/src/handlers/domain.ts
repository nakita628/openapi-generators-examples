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

export const domainHandler = new Hono().get(
  '/domain/:domainname',
  describeRoute({
    description:
      "This endpoint allows you to get the data of a given PhantAuth domain. To use the PhantAuth services, you don't need this endpoint.\nIt is, therefore, mainly used for debug/diagnostic purposes in tenant customization.\n\nDomainname is the fully qualified DNS name of the domain you get (e.g. *phantauth.net* or *phantauth.cf*).",
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  '@id': 'https://phantauth.net/domain/phantauth.net',
                  logo: 'https://www.phantauth.net/logo/phantauth-logo.svg',
                  members: [
                    {
                      '@id': 'https://phantauth.net/tenant/default',
                      domain: false,
                      favicon: 'https://default.phantauth.net/logo/phantauth-favicon.png',
                      issuer: 'https://phantauth.net',
                      logo: 'https://default.phantauth.net/logo/phantauth-logo-light.svg',
                      name: 'PhantAuth Default',
                      sub: 'default',
                      subtenant: false,
                      template: 'https://default.phantauth.net{/resource}',
                      website: 'https://phantauth.net',
                    },
                    {
                      '@id': 'https://phantauth.net/_gods/tenant/gods',
                      attribution:
                        'God pictures come from  [Theoi Project](https://www.theoi.com/), a site exploring Greek mythology and the gods in classical literature and art.',
                      depot:
                        'https://docs.google.com/spreadsheets/d/1Xa4mRcLWroJr2vUDhrJXGBcobYmpS8fNZxFpXw-M9DY/gviz/tq?tqx=out:csv',
                      depots: ['user', 'team'],
                      domain: false,
                      favicon: 'https://default.phantauth.net/logo/phantauth-favicon.png',
                      flags: 'medium',
                      issuer: 'https://phantauth.net/_gods',
                      logo: 'https://cdn.staticaly.com/favicons/www.theoi.com',
                      name: 'Greek Gods',
                      sub: 'gods',
                      subtenant: false,
                      template: 'https://default.phantauth.net{/resource}',
                      theme:
                        'https://stackpath.bootstrapcdn.com/bootswatch/4.2.1/sandstone/bootstrap.min.css',
                      website: 'https://phantauth.net/_gods',
                    },
                    {
                      '@id': 'https://phantauth.net/_casual/tenant/casual',
                      domain: false,
                      factories: ['user'],
                      factory:
                        'https://wt-51217f7b3eee6aead0123eeafe3b83e8-0.sandbox.auth0-extend.com/user{?name}',
                      favicon: 'https://default.phantauth.net/logo/phantauth-favicon.png',
                      issuer: 'https://phantauth.net/_casual',
                      logo: 'https://www.phantauth.net/logo/phantauth-logo-gray.svg',
                      name: 'PhantAuth Casual',
                      sub: 'casual',
                      subtenant: false,
                      template: 'https://default.phantauth.net{/resource}',
                      theme:
                        'https://stackpath.bootstrapcdn.com/bootstrap/4.1.3/css/bootstrap.min.css',
                      website: 'https://phantauth.net/_casual',
                    },
                    {
                      '@id': 'https://phantauth.net/_faker/tenant/faker',
                      domain: false,
                      factories: ['team', 'user'],
                      factory: 'https://faker.phantauth.net/api{/kind,name}',
                      favicon: 'https://default.phantauth.net/logo/phantauth-favicon.png',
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
                    {
                      '@id': 'https://phantauth.net/_uinames/tenant/uinames',
                      attribution:
                        'User data generated using [uinames.com API](https://uinames.com).',
                      domain: false,
                      favicon: 'https://default.phantauth.net/logo/phantauth-favicon.png',
                      flags: 'small',
                      issuer: 'https://phantauth.net/_uinames',
                      logo: 'https://uinames.com/assets/img/ios-precomposed.png',
                      name: 'uinames',
                      script: 'https://www.phantauth.net/selfie/uinames.js',
                      sub: 'uinames',
                      subtenant: false,
                      template: 'https://default.phantauth.net{/resource}',
                      theme:
                        'https://stackpath.bootstrapcdn.com/bootswatch/4.2.1/minty/bootstrap.min.css',
                      website: 'https://phantauth.net/_uinames',
                    },
                    {
                      '@id': 'https://phantauth.net/_chance/tenant/chance',
                      domain: false,
                      factories: ['user', 'team'],
                      factory: 'https://chance.phantauth.net/api{/kind,name}',
                      favicon: 'https://default.phantauth.net/logo/phantauth-favicon.png',
                      flags: 'small',
                      issuer: 'https://phantauth.net/_chance',
                      logo: 'https://phantauth-chance.now.sh/chance-logo.png',
                      name: 'PhantAuth Chance',
                      sub: 'chance',
                      subtenant: false,
                      template: 'https://default.phantauth.net{/resource}',
                      theme:
                        'https://stackpath.bootstrapcdn.com/bootswatch/4.2.1/united/bootstrap.min.css',
                      website: 'https://phantauth.net/_chance',
                    },
                    {
                      '@id': 'https://phantauth.net/_sketch/tenant/sketch',
                      domain: false,
                      favicon: 'https://default.phantauth.net/logo/phantauth-favicon.png',
                      flags: 'sketch;small',
                      issuer: 'https://phantauth.net/_sketch',
                      logo: 'https://www.phantauth.net/logo/phantauth-sketch.svg',
                      name: 'PhantAuth Sketch',
                      sub: 'sketch',
                      subtenant: false,
                      template: 'https://default.phantauth.net{/resource}',
                      theme:
                        'https://stackpath.bootstrapcdn.com/bootswatch/4.2.1/sketchy/bootstrap.min.css',
                      website: 'https://phantauth.net/_sketch',
                    },
                    {
                      '@id': 'https://phantauth.net/_randomuser/tenant/randomuser',
                      attribution:
                        'User data generated using [RANDOM USER GENERATOR](https://randomuser.me/).',
                      domain: false,
                      favicon: 'https://default.phantauth.net/logo/phantauth-favicon.png',
                      flags: 'small',
                      issuer: 'https://phantauth.net/_randomuser',
                      logo: 'https://cdn.staticaly.com/favicons/randomuser.me',
                      name: 'RANDOM USER',
                      script: 'https://www.phantauth.net/selfie/randomuser.js',
                      sub: 'randomuser',
                      subtenant: false,
                      template: 'https://default.phantauth.net{/resource}',
                      theme:
                        'https://stackpath.bootstrapcdn.com/bootswatch/4.2.1/sandstone/bootstrap.min.css',
                      website: 'https://phantauth.net/_randomuser',
                    },
                    {
                      '@id': 'https://phantauth.net/_mockaroo/tenant/mockaroo',
                      attribution:
                        "User data generated using [Mockaroo's Mock APIs](https://mockaroo.com/mock_apis).",
                      domain: false,
                      favicon: 'https://default.phantauth.net/logo/phantauth-favicon.png',
                      flags: 'small',
                      issuer: 'https://phantauth.net/_mockaroo',
                      logo: 'https://www.phantauth.net/selfie/kongaroo.svg',
                      name: 'Mockaroo',
                      script: 'https://www.phantauth.net/selfie/mockaroo.js',
                      sub: 'mockaroo',
                      subtenant: false,
                      template: 'https://default.phantauth.net{/resource}',
                      theme:
                        'https://stackpath.bootstrapcdn.com/bootswatch/4.2.1/minty/bootstrap.min.css',
                      website: 'https://phantauth.net/_mockaroo',
                    },
                    {
                      '@id': 'https://mockuser.ga/tenant/mockuser.ga',
                      domain: false,
                      favicon: 'https://www.phantauth.net/brand/mockuser/mockuser-favicon.png',
                      issuer: 'https://mockuser.ga',
                      logo: 'https://www.phantauth.net/brand/mockuser/mockuser-logo-light.svg',
                      name: 'Mock User',
                      sub: 'mockuser.ga',
                      subtenant: false,
                      template: 'https://default.phantauth.net{/resource}',
                      theme: 'https://www.phantauth.net/brand/mockuser/bootstrap-mockuser.min.css',
                      website: 'https://www.mockuser.ga',
                    },
                  ],
                  name: 'PhantAuth Domain',
                  profile: 'https://phantauth.net/domain/phantauth.net/profile',
                  sub: 'phantauth.net',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  '@id': Type.Optional(
                    Type.String({ description: "The URL of the domain's JSON representation." }),
                  ),
                  logo: Type.Optional(
                    Type.String({
                      description:
                        'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
                    }),
                  ),
                  members: Type.Optional(
                    Type.Array(Type.Any(), { description: 'The tenants included in a domain.' }),
                  ),
                  name: Type.Optional(Type.String({ description: 'The displayed domain name.' })),
                  profile: Type.Optional(
                    Type.String({ description: "The URL of the domain's webpage." }),
                  ),
                  sub: Type.Optional(
                    Type.String({
                      description:
                        'The fully qualified DNS name of the domain (e.g. phantauth.net).',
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
    summary: 'Get a Domain',
    tags: ['Domain'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ domainname: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
