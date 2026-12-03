import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddressDTOSchema,
  CompetenciesDTOSchema,
  ContactDTOSchema,
  CustomFieldsDTOSchema,
  InvitationStatisticsDTOSchema,
  PersonContactDTOSchema,
  ProviderDTOSchema,
  ProviderPersonDTOSchema,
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

export const providersHandler = new Hono()
  .get(
    '/providers/ids',
    describeRoute({
      description: "Returns providers' internal identifiers.",
      operationId: 'getAllIds_5',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/providers/getIds.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Integer()))),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns providers' internal identifiers.",
      tags: ['Vendors'],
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
    '/providers/persons/ids',
    describeRoute({
      description: "Returns persons' internal identifiers.",
      operationId: 'getAllIds_4',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/providers/persons/getIds.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Integer()))),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns persons' internal identifiers.",
      tags: ['Vendors'],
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
    '/providers/persons/:personId',
    describeRoute({
      description: 'Returns person details.',
      operationId: 'getById_4',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/providers/persons/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ProviderPersonDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns person details.',
      tags: ['Vendors'],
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
    '/providers/persons/:personId',
    describeRoute({
      description: 'Removes a person.',
      operationId: 'delete_8',
      responses: {
        '204': {
          content: { 'application/vnd.xtrf-v1+json;charset=UTF-8': {} },
          description: 'Success',
        },
      },
      summary: 'Removes a person.',
      tags: ['Vendors'],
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
    '/providers/persons/:personId/contact',
    describeRoute({
      description: 'Returns contact of a given person.',
      operationId: 'getContact_2',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/providers/persons/getContact.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(PersonContactDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns contact of a given person.',
      tags: ['Vendors'],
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
    '/providers/persons/:personId/customFields',
    describeRoute({
      description: 'Returns custom fields of a given person.',
      operationId: 'getCustomFields_2',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/providers/persons/getCustomFields.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given person.',
      tags: ['Vendors'],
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
  .post(
    '/providers/persons/:personId/notification/invitation',
    describeRoute({
      description: 'Sends invitation to Vendor Portal.',
      operationId: 'sendInvitations',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/providers/persons/sendInvitations.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(InvitationStatisticsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Sends invitation to Vendor Portal.',
      tags: ['Vendors'],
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
    '/providers/priceLists/:priceListId',
    describeRoute({
      description: 'Removes a provider price list.',
      operationId: 'delete_9',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a provider price list.',
      tags: ['Vendors'],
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
    '/providers/:providerId',
    describeRoute({
      description: 'Returns provider details.',
      operationId: 'getById_5',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/providers/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ProviderDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns provider details.',
      tags: ['Vendors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          providerId: Codec(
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
  .delete(
    '/providers/:providerId',
    describeRoute({
      description: 'Removes a provider.',
      operationId: 'delete_10',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a provider.',
      tags: ['Vendors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          providerId: Codec(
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
    '/providers/:providerId/address',
    describeRoute({
      description: 'Returns address of a given provider.',
      operationId: 'getAddress_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/providers/address/getAddress.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(AddressDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns address of a given provider.',
      tags: ['Vendors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          providerId: Codec(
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
    '/providers/:providerId/competencies',
    describeRoute({
      description: 'Returns competencies of a given provider.',
      operationId: 'getCompetencies',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/providers/getCompetencies.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CompetenciesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns competencies of a given provider.',
      tags: ['Vendors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          providerId: Codec(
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
    '/providers/:providerId/contact',
    describeRoute({
      description: 'Returns contact of a given provider.',
      operationId: 'getContact_3',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/providers/getContact.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ContactDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns contact of a given provider.',
      tags: ['Vendors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          providerId: Codec(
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
    '/providers/:providerId/correspondenceAddress',
    describeRoute({
      description: 'Returns correspondence address of a given provider.',
      operationId: 'getCorrespondenceAddress_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/providers/address/getCorrespondenceAddress.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(AddressDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns correspondence address of a given provider.',
      tags: ['Vendors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          providerId: Codec(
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
    '/providers/:providerId/customFields',
    describeRoute({
      description: 'Returns custom fields of a given provider.',
      operationId: 'getCustomFields_3',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/providers/getCustomFields.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given provider.',
      tags: ['Vendors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          providerId: Codec(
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
  .post(
    '/providers/:providerId/notification/invitation',
    describeRoute({
      description: 'Sends invitations to Vendor Portal.',
      operationId: 'sendInvitations_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/providers/sendInvitations.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(InvitationStatisticsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Sends invitations to Vendor Portal.',
      tags: ['Vendors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          providerId: Codec(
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
