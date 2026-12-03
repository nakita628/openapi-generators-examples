import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      description: '',
      operationId: 'Get current user',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    user: {
                      addresses: [
                        {
                          address_complement: null,
                          city: null,
                          company_id: null,
                          country: null,
                          id: 29,
                          label: null,
                          latitude: null,
                          longitude: null,
                          postal_code: null,
                          street: null,
                          type_address: 'home',
                        },
                      ],
                      auth_token:
                        'c1cb860b4fa68ff9f3d94791d28a8c89f89f4b4eceded8eec9f1e6fc10ee4e8c',
                      avatar_url:
                        'https://gravatar.com/avatar/45def3303a8c2b379605f3db4f61ebcc.png?s=200&d=http%3A%2F%2Fapp.ecota.co%2Fassets%2Fguest.png',
                      birth_date: '1983-05-12',
                      companies: [
                        { id: 10, name: 'EcoTa.co', type_relation: 'company_manager', user_id: 18 },
                      ],
                      created_at: '2015-05-25T13:37:43+02:00',
                      email: 'maxime.lenne@ecota.co',
                      first_name: 'Lenne',
                      free_km_counter: 0,
                      free_used_km_counter: 0,
                      id: 18,
                      language: 'fr',
                      name: 'Maxime',
                      newsletter: '1',
                      phone: '0629453814',
                      referral_code: 'v8dlb',
                      updated_at: '2015-05-25T15:41:11+02:00',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get current user',
      tags: ['Accounts'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts',
    describeRoute({
      description: '',
      operationId: 'Update User',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    user: {
                      addresses: [
                        {
                          address_complement: null,
                          city: null,
                          company_id: null,
                          country: null,
                          id: 29,
                          label: null,
                          latitude: null,
                          longitude: null,
                          postal_code: null,
                          street: null,
                          type_address: 'home',
                        },
                      ],
                      auth_token:
                        'c1cb860b4fa68ff9f3d94791d28a8c89f89f4b4eceded8eec9f1e6fc10ee4e8c',
                      avatar_url:
                        'https://gravatar.com/avatar/45def3303a8c2b379605f3db4f61ebcc.png?s=200&d=http%3A%2F%2Fapp.ecota.co%2Fassets%2Fguest.png',
                      birth_date: '1983-05-12',
                      companies: [
                        { id: 10, name: 'EcoTa.co', type_relation: 'company_manager', user_id: 18 },
                      ],
                      created_at: '2015-05-25T13:37:43+02:00',
                      email: 'maxime.lenne@ecota.co',
                      first_name: 'Lenne',
                      free_km_counter: 0,
                      free_used_km_counter: 0,
                      id: 18,
                      language: 'fr',
                      name: 'Maxime',
                      newsletter: '1',
                      phone: '0629453814',
                      referral_code: 'v8dlb',
                      updated_at: '2015-05-25T15:41:11+02:00',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update User',
      tags: ['Accounts'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      description: '',
      operationId: 'Create a new account with an application key',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    user: {
                      addresses: [
                        {
                          address_complement: null,
                          city: null,
                          company_id: null,
                          country: null,
                          id: 29,
                          label: null,
                          latitude: null,
                          longitude: null,
                          postal_code: null,
                          street: null,
                          type_address: 'home',
                        },
                      ],
                      auth_token:
                        'c1cb860b4fa68ff9f3d94791d28a8c89f89f4b4eceded8eec9f1e6fc10ee4e8c',
                      avatar_url:
                        'https://gravatar.com/avatar/45def3303a8c2b379605f3db4f61ebcc.png?s=200&d=http%3A%2F%2Fapp.ecota.co%2Fassets%2Fguest.png',
                      birth_date: '1983-05-12',
                      companies: [
                        { id: 10, name: 'EcoTa.co', type_relation: 'company_manager', user_id: 18 },
                      ],
                      created_at: '2015-05-25T13:37:43+02:00',
                      email: 'maxime.lenne@ecota.co',
                      first_name: 'Lenne',
                      free_km_counter: 0,
                      free_used_km_counter: 0,
                      id: 18,
                      language: 'fr',
                      name: 'Maxime',
                      newsletter: '1',
                      phone: '0629453814',
                      referral_code: 'v8dlb',
                      updated_at: '2015-05-25T15:41:11+02:00',
                    },
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: {},
        },
      },
      summary: 'Create a new account with an application key',
      tags: ['Accounts'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/password',
    describeRoute({
      description: '',
      operationId: 'Forget password with email',
      responses: { '201': { description: 'Created', headers: {} } },
      summary: 'Forget password with email',
      tags: ['Accounts'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/payment_methods',
    describeRoute({
      description: '',
      operationId: 'Payment Methods',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    payment_methods: [
                      {
                        at: 'ride_end',
                        by_id: 13,
                        by_type: 'User',
                        credit_card_id: 1,
                        credit_card_label: 'perso',
                        method: 'credit_card',
                        to: 'ecotaco',
                      },
                      {
                        at: 'ride_end',
                        by_id: 7,
                        by_type: 'Company',
                        credit_card_id: 2,
                        credit_card_label: 'Pro entrep',
                        method: 'credit_card',
                        to: 'ecotaco',
                      },
                      {
                        at: 'month_end',
                        by_id: 7,
                        by_type: 'Company',
                        method: 'transfer',
                        to: 'ecotaco',
                      },
                      { at: 'ride_end', by_id: 13, by_type: 'User', method: 'cash', to: 'driver' },
                    ],
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Payment Methods',
      tags: ['Accounts'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/settings',
    describeRoute({
      description: '',
      operationId: 'Settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    user: {
                      addresses: [
                        {
                          address_complement: null,
                          city: null,
                          company_id: null,
                          country: null,
                          id: 29,
                          label: null,
                          latitude: null,
                          longitude: null,
                          postal_code: null,
                          street: null,
                          type_address: 'home',
                        },
                      ],
                      auth_token:
                        'c1cb860b4fa68ff9f3d94791d28a8c89f89f4b4eceded8eec9f1e6fc10ee4e8c',
                      avatar_url:
                        'https://gravatar.com/avatar/45def3303a8c2b379605f3db4f61ebcc.png?s=200&d=http%3A%2F%2Fapp.ecota.co%2Fassets%2Fguest.png',
                      birth_date: '1983-05-12',
                      companies: [
                        { id: 10, name: 'EcoTa.co', type_relation: 'company_manager', user_id: 18 },
                      ],
                      created_at: '2015-05-25T13:37:43+02:00',
                      email: 'maxime.lenne@ecota.co',
                      first_name: 'Lenne',
                      free_km_counter: 0,
                      free_used_km_counter: 0,
                      id: 18,
                      language: 'fr',
                      name: 'Maxime',
                      newsletter: '1',
                      phone: '0629453814',
                      referral_code: 'v8dlb',
                      updated_at: '2015-05-25T15:41:11+02:00',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Settings',
      tags: ['Accounts'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/sign_in',
    describeRoute({
      description: '',
      operationId: 'Login with email, password and application key',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    user: {
                      addresses: [
                        {
                          address_complement: null,
                          city: null,
                          company_id: null,
                          country: null,
                          id: 29,
                          label: null,
                          latitude: null,
                          longitude: null,
                          postal_code: null,
                          street: null,
                          type_address: 'home',
                        },
                      ],
                      auth_token:
                        'c1cb860b4fa68ff9f3d94791d28a8c89f89f4b4eceded8eec9f1e6fc10ee4e8c',
                      avatar_url:
                        'https://gravatar.com/avatar/45def3303a8c2b379605f3db4f61ebcc.png?s=200&d=http%3A%2F%2Fapp.ecota.co%2Fassets%2Fguest.png',
                      birth_date: '1983-05-12',
                      companies: [
                        { id: 10, name: 'EcoTa.co', type_relation: 'company_manager', user_id: 18 },
                      ],
                      created_at: '2015-05-25T13:37:43+02:00',
                      email: 'maxime.lenne@ecota.co',
                      first_name: 'Lenne',
                      free_km_counter: 0,
                      free_used_km_counter: 0,
                      id: 18,
                      language: 'fr',
                      name: 'Maxime',
                      newsletter: '1',
                      phone: '0629453814',
                      referral_code: 'v8dlb',
                      updated_at: '2015-05-25T15:41:11+02:00',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Login with email, password and application key',
      tags: ['Accounts'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/update_password',
    describeRoute({
      description: '',
      operationId: 'Update Password',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    user: {
                      addresses: [
                        {
                          address_complement: null,
                          city: null,
                          company_id: null,
                          country: null,
                          id: 29,
                          label: null,
                          latitude: null,
                          longitude: null,
                          postal_code: null,
                          street: null,
                          type_address: 'home',
                        },
                      ],
                      auth_token:
                        'c1cb860b4fa68ff9f3d94791d28a8c89f89f4b4eceded8eec9f1e6fc10ee4e8c',
                      avatar_url:
                        'https://gravatar.com/avatar/45def3303a8c2b379605f3db4f61ebcc.png?s=200&d=http%3A%2F%2Fapp.ecota.co%2Fassets%2Fguest.png',
                      birth_date: '1983-05-12',
                      companies: [
                        { id: 10, name: 'EcoTa.co', type_relation: 'company_manager', user_id: 18 },
                      ],
                      created_at: '2015-05-25T13:37:43+02:00',
                      email: 'maxime.lenne@ecota.co',
                      first_name: 'Lenne',
                      free_km_counter: 0,
                      free_used_km_counter: 0,
                      id: 18,
                      language: 'fr',
                      name: 'Maxime',
                      newsletter: '1',
                      phone: '0629453814',
                      referral_code: 'v8dlb',
                      updated_at: '2015-05-25T15:41:11+02:00',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update Password',
      tags: ['Accounts'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
