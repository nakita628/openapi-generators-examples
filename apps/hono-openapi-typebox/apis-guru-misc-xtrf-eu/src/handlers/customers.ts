import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessTokenDTOSchema,
  AddressDTOSchema,
  CategoriesDTOSchema,
  ContactDTOSchema,
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  CustomerDTOSchema,
  CustomerPersonDTOSchema,
  EntityWithNameDTOSchema,
  IndustriesDTOSchema,
  PersonContactDTOSchema,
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

export const customersHandler = new Hono()
  .get(
    '/customers',
    describeRoute({
      description: 'Returns list of simple clients representations',
      operationId: 'getAllNamesWithIds',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/getAllNamesWithIds.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(EntityWithNameDTOSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of simple clients representations',
      tags: ['Clients'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          updatedSince: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers',
    describeRoute({
      description:
        'Creates a new client. All available fields are presented in PUT request.<p>\n  Required fields:\n  <ul>\n    <li>name</li>\n    <li>fullName</li>\n    <li>contact -> emails -> primary</li>\n  </ul>\n</p>\n',
      operationId: 'create_3',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/create.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new client.',
      tags: ['Clients'],
    }),
    validator('json', toStandardSchemaV1(CustomerDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/ids',
    describeRoute({
      description: "Returns clients' internal identifiers.",
      operationId: 'getAllIds_2',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/getIds.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Integer()))),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns clients' internal identifiers.",
      tags: ['Clients'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          updatedSince: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nameEquals: Type.Optional(Type.String()),
          emailEquals: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/persons',
    describeRoute({
      description:
        'Creates a new person. Required fields are presented in the example. Other fields (from PUT) may also be specified here.',
      operationId: 'create_2',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/persons/create.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerPersonDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new person.',
      tags: ['Clients'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/persons/accessToken',
    describeRoute({
      description:
        "Generates a single use sign-in token for the customer person found for given login or e-mail. Returns 'url' and 'token' which allows to sign-in to customer portal as this person. Token is valid for two minutes and can be used only once. To sign-in to customer portal you should post 'token' provided as the 'accessToken' form param to the 'url' using POST method.Detailed description is available in the Customer API <a href=\"/api-doc/customer-api/authentication\">authentication</a>.",
      operationId: 'generateSingleUseSignInToken',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/customers/persons/generateSingleUseSignInToken.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(AccessTokenDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Generates a single use sign-in token.',
      tags: ['Clients'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/persons/ids',
    describeRoute({
      description: "Returns persons' internal identifiers.",
      operationId: 'getAllIds_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/persons/getIds.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Integer()))),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns persons' internal identifiers.",
      tags: ['Clients'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          updatedSince: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/persons/:personId',
    describeRoute({
      description: 'Returns person details.',
      operationId: 'getById_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/persons/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerPersonDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns person details.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          personId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/persons/:personId',
    describeRoute({
      description:
        'Only specified fields will be changed. One may not specify embeddable fields here - use separate API calls for updating them.',
      operationId: 'update_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/persons/update.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerPersonDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates an existing person.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          personId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/persons/:personId',
    describeRoute({
      description: 'Removes a person.',
      operationId: 'delete_3',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a person.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          personId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/persons/:personId/contact',
    describeRoute({
      description: 'Returns contact of a given person.',
      operationId: 'getContact',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/persons/getContact.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(PersonContactDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns contact of a given person.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          personId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/persons/:personId/contact',
    describeRoute({
      description:
        'Updates contact of a given person. Sets that this person uses specific address and contact (not the one from customer).',
      operationId: 'updateContact',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/customers/persons/updateContact.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(PersonContactDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates contact of a given person.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          personId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/persons/:personId/customFields',
    describeRoute({
      description: 'Returns custom fields of a given person.',
      operationId: 'getCustomFields',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/customers/persons/getCustomFields.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given person.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          personId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/persons/:personId/customFields',
    describeRoute({
      description: 'Updates custom fields of a given person.',
      operationId: 'updateCustomFields',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/customers/persons/updateCustomFields.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates custom fields of a given person.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          personId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/priceLists/:priceListId',
    describeRoute({
      description: 'Removes a customer price list.',
      operationId: 'delete_4',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a customer price list.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          priceListId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId',
    describeRoute({
      description: 'Returns client details.',
      operationId: 'getById_2',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns client details.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId',
    describeRoute({
      description:
        'Only specified fields will be changed (id is required). One may not specify embeddable fields here - use separate API calls for updating them.',
      operationId: 'update_2',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/update.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates an existing client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomerDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:customerId',
    describeRoute({
      description: 'Removes a client.',
      operationId: 'delete_5',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/address',
    describeRoute({
      description: 'Returns address of a given client.',
      operationId: 'getAddress',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/address/getAddress.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(AddressDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns address of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/address',
    describeRoute({
      description: 'Updates address of a given client.',
      operationId: 'updateAddress',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/customers/address/updateAddress.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(AddressDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates address of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddressDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/categories',
    describeRoute({
      description: 'Returns categories of a given client.',
      operationId: 'getCategories',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/getCategories.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CategoriesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns categories of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/categories',
    describeRoute({
      description: 'Updates categories of a given client.',
      operationId: 'updateCategories',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/updateCategories.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CategoriesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates categories of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CategoriesDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/contact',
    describeRoute({
      description: 'Returns contact of a given client.',
      operationId: 'getContact_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/getContact.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ContactDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns contact of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/contact',
    describeRoute({
      description: 'Updates contact of a given client.',
      operationId: 'updateContact_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/updateContact.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ContactDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates contact of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContactDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/correspondenceAddress',
    describeRoute({
      description: 'Returns correspondence address of a given client.',
      operationId: 'getCorrespondenceAddress',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/customers/address/getCorrespondenceAddress.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(AddressDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns correspondence address of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/correspondenceAddress',
    describeRoute({
      description: 'Updates correspondence address of a given client.',
      operationId: 'updateCorrespondenceAddress',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/customers/address/updateCorrespondenceAddress.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(AddressDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates correspondence address of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddressDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/customFields',
    describeRoute({
      description: 'Returns custom fields of a given client.',
      operationId: 'getCustomFields_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/getCustomFields.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/customFields',
    describeRoute({
      description: 'Updates custom fields of a given client.',
      operationId: 'updateCustomFields_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/updateCustomFields.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates custom fields of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomFieldsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/customFields/:customFieldKey',
    describeRoute({
      description: 'Returns custom field of a given client.',
      operationId: 'getCustomField',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/getCustomField.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom field of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          customFieldKey: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/customFields/:customFieldKey',
    describeRoute({
      description: 'Updates given custom field of a given client.',
      operationId: 'updateCustomField',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/updateCustomField.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates given custom field of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          customFieldKey: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomFieldDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/industries',
    describeRoute({
      description: 'Returns industries of a given client.',
      operationId: 'getIndustries',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/getIndustries.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(IndustriesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns industries of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/industries',
    describeRoute({
      description: 'Updates industries of a given client.',
      operationId: 'updateIndustries',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/customers/updateIndustries.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(IndustriesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates industries of a given client.',
      tags: ['Clients'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CategoriesDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
