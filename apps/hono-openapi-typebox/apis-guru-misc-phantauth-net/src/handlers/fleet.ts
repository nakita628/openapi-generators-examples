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

export const fleetHandler = new Hono().get(
  '/fleet/:fleetname',
  describeRoute({
    description:
      'Use this endpoint to generate a random group of clients. The feleet is generated in a deterministic way, on the basis of a fleet name given as a path parameter.\nIn the case of identical fleet names, the endpoint will generate the same fleet object. The properties of the generated fleet object are randomly generated on the basis of the fleet name.\nIn lack of a fleet name, all calls generate a different fleet object to the randomly generated fleet name.',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  '@id': 'https://phantauth.net/fleet/blue.fleet',
                  logo: 'https://www.gravatar.com/avatar/60757eca81bdd6768421ed3b669b651d?s=256&d=identicon',
                  logo_email: 'blue.fleet.6JBLL7Y@mailinator.com',
                  members: [
                    {
                      '@id': 'https://phantauth.net/client/zamit%7Eueyonuvxhz0',
                      client_id: 'zamit~ueyonuvxhz0',
                      client_name: 'Zamit',
                      client_secret: 'o0Ie0Ph4',
                      client_uri: 'https://phantauth.net/client/zamit%7Eueyonuvxhz0/profile',
                      logo_email: 'zamit.6UTF3FA@mailinator.com',
                      logo_uri:
                        'https://www.gravatar.com/avatar/849f9934a6aec97935cb40eadbf06d60?s=256&d=https%3A%2F%2Favatars.phantauth.net%2Ficon%2Fpnelv7bK.png',
                      policy_uri: 'https://phantauth.net/client/zamit%7Eueyonuvxhz0/policy',
                      software_id: 'tzpm4afosVpE65jyw55ZLA',
                      software_version: '8.0.8',
                      tos_uri: 'https://phantauth.net/client/zamit%7Eueyonuvxhz0/tos',
                    },
                    {
                      '@id': 'https://phantauth.net/client/otcom%7Ekzwnwi3dcjc',
                      client_id: 'otcom~kzwnwi3dcjc',
                      client_name: 'Otcom',
                      client_secret: 'W0UFeZTo',
                      client_uri: 'https://phantauth.net/client/otcom%7Ekzwnwi3dcjc/profile',
                      logo_email: 'otcom.DVC7D4Y@mailinator.com',
                      logo_uri:
                        'https://www.gravatar.com/avatar/102ea74126cec525eded6e2511ee4960?s=256&d=https%3A%2F%2Favatars.phantauth.net%2Ficon%2FQBeXrkby.png',
                      policy_uri: 'https://phantauth.net/client/otcom%7Ekzwnwi3dcjc/policy',
                      software_id: 'RqrMOl5ZNZeEoYNkCdg1AA',
                      software_version: '8.0.9',
                      tos_uri: 'https://phantauth.net/client/otcom%7Ekzwnwi3dcjc/tos',
                    },
                    {
                      '@id': 'https://phantauth.net/client/greenlam%7Eo3sbolv1qjc',
                      client_id: 'greenlam~o3sbolv1qjc',
                      client_name: 'Greenlam',
                      client_secret: 'jeXBkxJ4',
                      client_uri: 'https://phantauth.net/client/greenlam%7Eo3sbolv1qjc/profile',
                      logo_email: 'greenlam.2XD4DYQ@mailinator.com',
                      logo_uri:
                        'https://www.gravatar.com/avatar/0d304aa152b8edd056d1e7862364dec2?s=256&d=https%3A%2F%2Favatars.phantauth.net%2Ficon%2FLDdwLJe1.png',
                      policy_uri: 'https://phantauth.net/client/greenlam%7Eo3sbolv1qjc/policy',
                      software_id: '0dQ9wd0fb1v2RPd1de-m6A',
                      software_version: '6.4.2',
                      tos_uri: 'https://phantauth.net/client/greenlam%7Eo3sbolv1qjc/tos',
                    },
                    {
                      '@id': 'https://phantauth.net/client/holdlamis%7E1jvzg8zw3ie',
                      client_id: 'holdlamis~1jvzg8zw3ie',
                      client_name: 'Holdlamis',
                      client_secret: 'N0dEVTVQ',
                      client_uri: 'https://phantauth.net/client/holdlamis%7E1jvzg8zw3ie/profile',
                      logo_email: 'holdlamis.4AP3BGI@mailinator.com',
                      logo_uri:
                        'https://www.gravatar.com/avatar/14d66b1256d484d2ab268cbe58694bb9?s=256&d=https%3A%2F%2Favatars.phantauth.net%2Ficon%2FRb4x6nbB.png',
                      policy_uri: 'https://phantauth.net/client/holdlamis%7E1jvzg8zw3ie/policy',
                      software_id: 'ReiInzn-af_1XjFhBwl2Kw',
                      software_version: '9.0.5',
                      tos_uri: 'https://phantauth.net/client/holdlamis%7E1jvzg8zw3ie/tos',
                    },
                    {
                      '@id': 'https://phantauth.net/client/asoka%7Evu9rsfdq16m',
                      client_id: 'asoka~vu9rsfdq16m',
                      client_name: 'Asoka',
                      client_secret: '92Qz6rSU',
                      client_uri: 'https://phantauth.net/client/asoka%7Evu9rsfdq16m/profile',
                      logo_email: 'asoka.K2ZLAYQ@mailinator.com',
                      logo_uri:
                        'https://www.gravatar.com/avatar/7acc74527505772449417aed086c3b24?s=256&d=https%3A%2F%2Favatars.phantauth.net%2Ficon%2F6dBB3xd7.png',
                      policy_uri: 'https://phantauth.net/client/asoka%7Evu9rsfdq16m/policy',
                      software_id: 's0GXgtm6HqPy0nayXt8g4w',
                      software_version: '3.9.6',
                      tos_uri: 'https://phantauth.net/client/asoka%7Evu9rsfdq16m/tos',
                    },
                  ],
                  name: 'Blue Fleet',
                  profile: 'https://phantauth.net/fleet/blue.fleet/profile',
                  sub: 'blue.fleet',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  '@id': Type.Optional(
                    Type.String({ description: "URL of the Fleet's JSON representation." }),
                  ),
                  logo: Type.Optional(
                    Type.String({
                      description:
                        'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
                    }),
                  ),
                  logo_email: Type.Optional(
                    Type.String({
                      description:
                        'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
                    }),
                  ),
                  members: Type.Optional(
                    Type.Array(Type.Any(), {
                      description: 'The client objects included in a fleet.',
                    }),
                  ),
                  name: Type.Optional(Type.String({ description: 'The displayed fleet name.' })),
                  profile: Type.Optional(
                    Type.String({ description: 'The URL of the Fleet profile.' }),
                  ),
                  sub: Type.String({
                    description:
                      'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
                  }),
                }),
              ),
            ),
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get a Fleet',
    tags: ['Fleet'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ fleetname: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
