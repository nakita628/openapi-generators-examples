import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.array(EntityWithNameDTOSchema)),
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
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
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
              schema: resolver(CustomerDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new client.',
      tags: ['Clients'],
    }),
    validator('json', CustomerDTOSchema),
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
              schema: resolver(
                v.array(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
              ),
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
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          nameEquals: v.string(),
          emailEquals: v.string(),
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
              schema: resolver(CustomerPersonDTOSchema),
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
              schema: resolver(AccessTokenDTOSchema),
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
              schema: resolver(
                v.array(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
              ),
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
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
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
              schema: resolver(CustomerPersonDTOSchema),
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
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(CustomerPersonDTOSchema),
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
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(PersonContactDTOSchema),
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
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(PersonContactDTOSchema),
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
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(CustomFieldsDTOSchema),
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
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(CustomFieldsDTOSchema),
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
      v.object({
        personId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
      v.object({
        priceListId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(CustomerDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ embed: v.string() }))),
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
              schema: resolver(CustomerDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', CustomerDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(AddressDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(AddressDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', AddressDTOSchema),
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
              schema: resolver(CategoriesDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(CategoriesDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', CategoriesDTOSchema),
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
              schema: resolver(ContactDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(ContactDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', ContactDTOSchema),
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
              schema: resolver(AddressDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(AddressDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', AddressDTOSchema),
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
              schema: resolver(CustomFieldsDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(CustomFieldsDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', CustomFieldsDTOSchema),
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
              schema: resolver(CustomFieldDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFieldKey: v.string(),
      }),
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
              schema: resolver(CustomFieldDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        customFieldKey: v.string(),
      }),
    ),
    validator('json', CustomFieldDTOSchema),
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
              schema: resolver(IndustriesDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(IndustriesDTOSchema),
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
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', CategoriesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
