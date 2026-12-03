import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateDataAttributeRequestSchema,
  DataAttributeSchema,
  DataAttributeListSchema,
  ErrorSchema,
  IntercomVersionSchema,
  UpdateDataAttributeRequestSchema,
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

export const dataAttributesHandler = new Hono()
  .get(
    '/data_attributes',
    describeRoute({
      summary: 'List all data attributes',
      tags: ['Data Attributes'],
      operationId: 'lisDataAttributes',
      description:
        'You can fetch a list of all data attributes belonging to a workspace for contacts or companies.\n\n{% admonition type="warning" %}\nConversation attributes are no longer returned by this endpoint. Calling without a `model` parameter no longer includes them, and `model=conversation` returns a `422` error. Use `GET /conversations/attributes` instead.\n{% /admonition %}\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'data_attribute',
                        name: 'name',
                        full_name: 'name',
                        label: 'Company name',
                        description: 'The name of a company',
                        data_type: 'string',
                        api_writable: true,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'company_id',
                        full_name: 'company_id',
                        label: 'Company ID',
                        description: 'A number identifying a company',
                        data_type: 'string',
                        api_writable: false,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'last_request_at',
                        full_name: 'last_request_at',
                        label: 'Company last seen',
                        description: 'The last day anyone from a company visited your site or app',
                        data_type: 'date',
                        api_writable: false,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'remote_created_at',
                        full_name: 'remote_created_at',
                        label: 'Company created at',
                        description: 'The day a company was added to Intercom',
                        data_type: 'date',
                        api_writable: true,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'user_count',
                        full_name: 'user_count',
                        label: 'People',
                        description: 'The number of people in a company',
                        data_type: 'integer',
                        api_writable: false,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'session_count',
                        full_name: 'session_count',
                        label: 'Company web sessions',
                        description:
                          "All visits from anyone in a company to your product's site or app",
                        data_type: 'integer',
                        api_writable: false,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'name',
                        full_name: 'plan.name',
                        label: 'Plan',
                        description:
                          'A specific plan or level within your product that companies have signed up to',
                        data_type: 'string',
                        api_writable: false,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'monthly_spend',
                        full_name: 'monthly_spend',
                        label: 'Monthly Spend',
                        description: 'The monthly revenue you receive from a company',
                        data_type: 'float',
                        api_writable: true,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'size',
                        full_name: 'size',
                        label: 'Company size',
                        description:
                          'The number of people employed in this company, expressed as a single number',
                        data_type: 'integer',
                        api_writable: true,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'industry',
                        full_name: 'industry',
                        label: 'Company industry',
                        description:
                          "The category or domain this company belongs to e.g. 'ecommerce' or 'SaaS'",
                        data_type: 'string',
                        api_writable: true,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'website',
                        full_name: 'website',
                        label: 'Company website',
                        description: "The web address for the company's primary marketing site",
                        data_type: 'string',
                        api_writable: true,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        id: 34,
                        type: 'data_attribute',
                        name: 'The One Ring',
                        full_name: 'custom_attributes.The One Ring',
                        label: 'The One Ring',
                        description:
                          'One ring to rule them all, one ring to find them, One ring to bring them all and in the darkness bind them.',
                        data_type: 'string',
                        api_writable: true,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: true,
                        archived: false,
                        admin_id: '991267784',
                        created_at: 1734537753,
                        updated_at: 1734537753,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'id',
                        full_name: 'id',
                        label: 'ID',
                        description: 'The Intercom defined id representing the company',
                        data_type: 'string',
                        api_writable: false,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'created_at',
                        full_name: 'created_at',
                        label: 'Created at',
                        description: 'The time the company was added to Intercom',
                        data_type: 'date',
                        api_writable: false,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'updated_at',
                        full_name: 'updated_at',
                        label: 'Updated at',
                        description: 'The last time the company was updated',
                        data_type: 'date',
                        api_writable: false,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'id',
                        full_name: 'plan.id',
                        label: 'Plan ID',
                        description: 'The Intercom defined id representing the plan',
                        data_type: 'string',
                        api_writable: false,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                      {
                        type: 'data_attribute',
                        name: 'app_id',
                        full_name: 'app_id',
                        label: 'App ID',
                        description: 'The Intercom defined id representing the app',
                        data_type: 'string',
                        api_writable: false,
                        ui_writable: false,
                        messenger_writable: true,
                        custom: false,
                        archived: false,
                        model: 'company',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataAttributeListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '6d231766-b44b-4e78-bc9e-9c268ff19671',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '2f0c1e7a-5a3d-43a1-9f61-6b2d1c4e8a90',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity - model=conversation is no longer supported',
          content: {
            'application/json': {
              examples: {
                'Deprecated conversation model': {
                  value: {
                    type: 'error.list',
                    request_id: 'b7912266-b12e-4d12-b2ce-9cd44d33f0c0',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'model=conversation is no longer supported. Use GET /conversations/attributes instead',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          model: Type.Optional(Type.Union([Type.Literal('contact'), Type.Literal('company')])),
          include_archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_attributes',
    describeRoute({
      summary: 'Create a data attribute',
      tags: ['Data Attributes'],
      operationId: 'createDataAttribute',
      description:
        'You can create a data attributes for a `contact` or a `company`.\n\nRequires the `write_attributes` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    id: 37,
                    type: 'data_attribute',
                    name: 'Mithril Shirt',
                    full_name: 'custom_attributes.Mithril Shirt',
                    label: 'Mithril Shirt',
                    data_type: 'string',
                    api_writable: true,
                    ui_writable: false,
                    messenger_writable: false,
                    custom: true,
                    archived: false,
                    admin_id: '991267786',
                    created_at: 1734537756,
                    updated_at: 1734537756,
                    model: 'company',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataAttributeSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Same name already exists': {
                  value: {
                    type: 'error.list',
                    request_id: 'da2a7037-11f4-4fcc-8d19-27da3b3a4336',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          "You already have 'The One Ring' in your company data. To save this as new people data, use a different name.",
                      },
                    ],
                  },
                },
                'Invalid name': {
                  value: {
                    type: 'error.list',
                    request_id: '1c45cfd9-ffd1-4e3e-9f7a-2ac99abdf03d',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Your name for this attribute must only contain alphanumeric characters, currency symbols, and hyphens',
                      },
                    ],
                  },
                },
                'Attribute already exists': {
                  value: {
                    type: 'error.list',
                    request_id: '55999605-a170-4894-a3d0-090c4fee8d11',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          "You already have 'The One Ring' in your company data. To save this as new company data, use a different name.",
                      },
                    ],
                  },
                },
                'Invalid Data Type': {
                  value: {
                    type: 'error.list',
                    request_id: 'e0a9ccc7-a540-4ef0-8ffc-28ab86658b04',
                    errors: [{ code: 'parameter_invalid', message: "Data Type isn't an option" }],
                  },
                },
                'Too few options for list': {
                  value: {
                    type: 'error.list',
                    request_id: '6544ccf8-435d-49e1-91ed-e49356f14255',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'The Data Attribute model field must be either contact or company',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'fa71b91c-4a25-4fe6-88a9-884f6950860e',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '8d0a4f23-0b7e-4c2e-9a68-1d5f3c7b2e41',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'Relationship data type': {
                  value: {
                    type: 'error.list',
                    request_id: '3a6b9c14-7e52-4d08-b1f3-c8a0e5d27b36',
                    errors: [{ code: 'parameter_invalid', message: "Data Type isn't an option" }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(CreateDataAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data_attributes/:data_attribute_id',
    describeRoute({
      summary: 'Update a data attribute',
      tags: ['Data Attributes'],
      operationId: 'updateDataAttribute',
      description:
        "\nYou can update a data attribute.\n\n> 🚧 Updating the data type is not possible\n>\n> It is currently a dangerous action to execute changing a data attribute's type via the API. You will need to update the type via the UI instead.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `write_attributes` OAuth scope.\n",
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    id: 44,
                    type: 'data_attribute',
                    name: 'The One Ring',
                    full_name: 'custom_attributes.The One Ring',
                    label: 'The One Ring',
                    description: 'Just a plain old ring',
                    data_type: 'string',
                    options: ['1-10', '11-20'],
                    api_writable: true,
                    ui_writable: false,
                    messenger_writable: true,
                    custom: true,
                    archived: false,
                    admin_id: '991267793',
                    created_at: 1734537762,
                    updated_at: 1734537763,
                    model: 'company',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataAttributeSchema)),
            },
          },
        },
        '400': {
          description: 'Too few options in list',
          content: {
            'application/json': {
              examples: {
                'Too few options in list': {
                  value: {
                    type: 'error.list',
                    request_id: '37cff4c5-5e1a-4958-a2ba-149b09d1915c',
                    errors: [{ code: 'parameter_invalid', message: "Options isn't an array" }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'c60ce63d-1c74-4fe2-8e21-31d1f817a0c2',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '5c71e2d8-9a04-4b36-8e57-f2b6c3a91d4e',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Attribute Not Found',
          content: {
            'application/json': {
              examples: {
                'Attribute Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: 'eee16d31-0b0a-4b5f-b95a-25d37528c80f',
                    errors: [
                      {
                        code: 'field_not_found',
                        message: "We couldn't find that data attribute to update",
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Has Dependant Object',
          content: {
            'application/json': {
              examples: {
                'Has Dependant Object': {
                  value: {
                    type: 'error.list',
                    request_id: 'f04b6b14-1c5b-46e1-9c95-4a914557062c',
                    errors: [
                      {
                        code: 'data_invalid',
                        message:
                          'The Data Attribute you are trying to archive has a dependant object',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          data_attribute_id: Codec(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(UpdateDataAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
