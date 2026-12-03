import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateTicketTypeAttributeRequestSchema,
  CreateTicketTypeRequestSchema,
  ErrorSchema,
  IntercomVersionSchema,
  TicketTypeSchema,
  TicketTypeAttributeSchema,
  TicketTypeListSchema,
  UpdateTicketTypeAttributeRequestSchema,
  UpdateTicketTypeRequestSchema,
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

export const ticketTypesHandler = new Hono()
  .post(
    '/ticket_types/:ticket_type_id/attributes',
    describeRoute({
      summary: 'Create a new attribute for a ticket type',
      tags: ['Ticket Type Attributes'],
      description: 'You can create a new attribute for a ticket type.',
      operationId: 'createTicketTypeAttribute',
      responses: {
        '200': {
          description: 'Ticket Type Attribute created',
          content: {
            'application/json': {
              examples: {
                'Ticket Type Attribute created': {
                  value: {
                    type: 'ticket_type_attribute',
                    id: '157',
                    workspace_id: 'this_is_an_id640_that_should_be_at_least_',
                    name: 'Attribute Title',
                    description: 'Attribute Description',
                    data_type: 'string',
                    input_options: { multiline: false },
                    order: 2,
                    required_to_create: false,
                    required_to_create_for_contacts: false,
                    visible_on_create: true,
                    visible_to_contacts: true,
                    default: false,
                    ticket_type_id: 63,
                    archived: false,
                    created_at: 1734537862,
                    updated_at: 1734537862,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TicketTypeAttributeSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Missing name': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2e5891-1673-417d-a27b-c0ffeecaf367',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Invalid name parameter - Missing name',
                      },
                    ],
                  },
                },
                'Missing data_type': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2e7780-1680-4180-a280-c0ffeecc8c80',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Invalid data_type parameter - Missing data type',
                      },
                    ],
                  },
                },
                'Invalid data_type': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2e966f-168d-4183-a285-c0ffeece2599',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Invalid data_type parameter - Allowed options: string list integer decimal boolean datetime files',
                      },
                    ],
                  },
                },
                'Duplicate name': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2eb55e-169a-4186-a28a-c0ffeecfbeb2',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          "Ticket type attribute name 'Severity' already exists on this ticket type",
                      },
                    ],
                  },
                },
                'List without enough options': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2ed44d-16a7-4189-a28f-c0ffeed157cb',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'options requires a minimum of 2 items for list type attributes',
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
                    request_id: '6c9836ed-8485-4f1d-929d-b9d7e153daed',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ticket_type_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(CreateTicketTypeAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ticket_types/:ticket_type_id/attributes/:attribute_id',
    describeRoute({
      summary: 'Update an existing attribute for a ticket type',
      tags: ['Ticket Type Attributes'],
      description: 'You can update an existing attribute for a ticket type.',
      operationId: 'updateTicketTypeAttribute',
      responses: {
        '200': {
          description: 'Ticket Type Attribute updated',
          content: {
            'application/json': {
              examples: {
                'Ticket Type Attribute updated': {
                  value: {
                    type: 'ticket_type_attribute',
                    id: '162',
                    workspace_id: 'this_is_an_id644_that_should_be_at_least_',
                    name: 'name',
                    description: 'New Attribute Description',
                    data_type: 'string',
                    order: 0,
                    required_to_create: false,
                    required_to_create_for_contacts: false,
                    visible_on_create: false,
                    visible_to_contacts: false,
                    default: false,
                    ticket_type_id: 65,
                    archived: false,
                    created_at: 1734537864,
                    updated_at: 1734537864,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TicketTypeAttributeSchema)),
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
                    request_id: 'cd303186-b33e-4409-8bfc-5814b176d6e1',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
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
        Type.Object({ ticket_type_id: Type.String(), attribute_id: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(UpdateTicketTypeAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ticket_types',
    describeRoute({
      summary: 'List all ticket types',
      tags: ['Ticket Types'],
      operationId: 'listTicketTypes',
      description:
        'You can get a list of all ticket types for a workspace. The list includes archived ticket types and ticket types that Intercom creates itself.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'ticket_type',
                        id: '67',
                        name: 'Bug Report',
                        description: 'Bug Report Template',
                        icon: '🎟️',
                        workspace_id: 'this_is_an_id648_that_should_be_at_least_',
                        archived: false,
                        created_at: 1734537866,
                        updated_at: 1734537866,
                        is_internal: false,
                        ticket_type_attributes: {
                          type: 'list',
                          data: [
                            {
                              type: 'ticket_type_attribute',
                              id: '165',
                              workspace_id: 'this_is_an_id648_that_should_be_at_least_',
                              name: '_default_title_',
                              description: '',
                              data_type: 'string',
                              input_options: { multiline: false },
                              order: 0,
                              required_to_create: false,
                              required_to_create_for_contacts: false,
                              visible_on_create: true,
                              visible_to_contacts: true,
                              default: true,
                              ticket_type_id: 67,
                              archived: false,
                              created_at: 1734537866,
                              updated_at: 1734537866,
                            },
                            {
                              type: 'ticket_type_attribute',
                              id: '167',
                              workspace_id: 'this_is_an_id648_that_should_be_at_least_',
                              name: 'name',
                              description: 'description',
                              data_type: 'string',
                              input_options: null,
                              order: 0,
                              required_to_create: false,
                              required_to_create_for_contacts: false,
                              visible_on_create: false,
                              visible_to_contacts: false,
                              default: false,
                              ticket_type_id: 67,
                              archived: false,
                              created_at: 1734537866,
                              updated_at: 1734537866,
                            },
                            {
                              type: 'ticket_type_attribute',
                              id: '166',
                              workspace_id: 'this_is_an_id648_that_should_be_at_least_',
                              name: '_default_description_',
                              description: '',
                              data_type: 'string',
                              input_options: { multiline: true },
                              order: 1,
                              required_to_create: false,
                              required_to_create_for_contacts: false,
                              visible_on_create: true,
                              visible_to_contacts: true,
                              default: true,
                              ticket_type_id: 67,
                              archived: false,
                              created_at: 1734537866,
                              updated_at: 1734537866,
                            },
                          ],
                        },
                        category: 'Customer',
                        ticket_states: {
                          type: 'list',
                          data: [
                            {
                              type: 'ticket_state',
                              id: '8321',
                              category: 'submitted',
                              internal_label: 'Submitted',
                              external_label: 'Submitted',
                            },
                            {
                              type: 'ticket_state',
                              id: '8322',
                              category: 'in_progress',
                              internal_label: 'In progress',
                              external_label: 'In progress',
                            },
                            {
                              type: 'ticket_state',
                              id: '8323',
                              category: 'waiting_on_customer',
                              internal_label: 'Waiting on customer',
                              external_label: 'Waiting on you',
                            },
                            {
                              type: 'ticket_state',
                              id: '8324',
                              category: 'resolved',
                              internal_label: 'Resolved',
                              external_label: 'Resolved',
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TicketTypeListSchema)),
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
                    request_id: 'a63507c2-3b3b-4a1a-aafa-f08b87eb2c12',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ticket_types',
    describeRoute({
      summary: 'Create a ticket type',
      tags: ['Ticket Types'],
      operationId: 'createTicketType',
      description:
        'You can create a new ticket type.\n> 📘 Creating ticket types.\n>\n> Every ticket type will be created with two default attributes: _default_title_ and _default_description_.\n> For the `icon` propery, use an emoji from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
      responses: {
        '200': {
          description: 'Ticket type created',
          content: {
            'application/json': {
              examples: {
                'Ticket type created': {
                  value: {
                    type: 'ticket_type',
                    id: '70',
                    name: 'Customer Issue',
                    description: 'Customer Report Template',
                    icon: '🎟️',
                    workspace_id: 'this_is_an_id652_that_should_be_at_least_',
                    archived: false,
                    created_at: 1734537869,
                    updated_at: 1734537869,
                    is_internal: false,
                    ticket_type_attributes: {
                      type: 'list',
                      data: [
                        {
                          type: 'ticket_type_attribute',
                          id: '174',
                          workspace_id: 'this_is_an_id652_that_should_be_at_least_',
                          name: '_default_title_',
                          description: '',
                          data_type: 'string',
                          input_options: { multiline: false },
                          order: 0,
                          required_to_create: false,
                          required_to_create_for_contacts: false,
                          visible_on_create: true,
                          visible_to_contacts: true,
                          default: true,
                          ticket_type_id: 70,
                          archived: false,
                          created_at: 1734537869,
                          updated_at: 1734537869,
                        },
                        {
                          type: 'ticket_type_attribute',
                          id: '175',
                          workspace_id: 'this_is_an_id652_that_should_be_at_least_',
                          name: '_default_description_',
                          description: '',
                          data_type: 'string',
                          input_options: { multiline: true },
                          order: 1,
                          required_to_create: false,
                          required_to_create_for_contacts: false,
                          visible_on_create: true,
                          visible_to_contacts: true,
                          default: true,
                          ticket_type_id: 70,
                          archived: false,
                          created_at: 1734537869,
                          updated_at: 1734537869,
                        },
                      ],
                    },
                    category: 'Customer',
                    ticket_states: {
                      type: 'list',
                      data: [
                        {
                          type: 'ticket_state',
                          id: '8337',
                          category: 'submitted',
                          internal_label: 'Submitted',
                          external_label: 'Submitted',
                        },
                        {
                          type: 'ticket_state',
                          id: '8338',
                          category: 'in_progress',
                          internal_label: 'In progress',
                          external_label: 'In progress',
                        },
                        {
                          type: 'ticket_state',
                          id: '8339',
                          category: 'waiting_on_customer',
                          internal_label: 'Waiting on customer',
                          external_label: 'Waiting on you',
                        },
                        {
                          type: 'ticket_state',
                          id: '8340',
                          category: 'resolved',
                          internal_label: 'Resolved',
                          external_label: 'Resolved',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TicketTypeSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Missing name': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2d6119-160b-4165-a253-c0ffeebe2a9f',
                    errors: [
                      { code: 'parameter_not_found', message: 'name is a required parameter' },
                    ],
                  },
                },
                'Missing category': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2d8008-1618-4168-a258-c0ffeebfc3b8',
                    errors: [
                      { code: 'parameter_not_found', message: 'category is a required parameter' },
                    ],
                  },
                },
                'Invalid category': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2d9ef7-1625-416b-a25d-c0ffeec15cd1',
                    errors: [
                      {
                        code: 'ticket_type_category_invalid',
                        message:
                          'Ticket type category: Unknown is invalid. Valid categories are: Tracker, Customer, Back-office',
                      },
                    ],
                  },
                },
                'Duplicate name': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2dbde6-1632-416e-a262-c0ffeec2f5ea',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'A ticket type with Bug already exists',
                      },
                    ],
                  },
                },
                'Customer ticket type cannot be internal': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2ddcd5-163f-4171-a267-c0ffeec48f03',
                    errors: [{ code: 'parameter_invalid', message: 'Requests cannot be internal' }],
                  },
                },
                'Tracker ticket type must be internal': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2dfbc4-164c-4174-a26c-c0ffeec6281c',
                    errors: [{ code: 'parameter_invalid', message: 'Trackers must be internal' }],
                  },
                },
                'Invalid icon': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2e1ab3-1659-4177-a271-c0ffeec7c135',
                    errors: [
                      { code: 'parameter_invalid', message: 'Emoji should be valid and supported' },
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
                    request_id: '36b79d0c-b78f-4e1d-bd6d-bfc3dcc71f53',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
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
    validator('json', toStandardSchemaV1(CreateTicketTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ticket_types/:ticket_type_id',
    describeRoute({
      summary: 'Retrieve a ticket type',
      tags: ['Ticket Types'],
      operationId: 'getTicketType',
      description:
        'You can fetch the details of a single ticket type. Archived ticket types are returned as well.',
      responses: {
        '200': {
          description: 'Ticket type found',
          content: {
            'application/json': {
              examples: {
                'Ticket type found': {
                  value: {
                    type: 'ticket_type',
                    id: '72',
                    name: 'Bug Report',
                    description: 'Bug Report Template',
                    icon: '🎟️',
                    workspace_id: 'this_is_an_id656_that_should_be_at_least_',
                    archived: false,
                    created_at: 1734537870,
                    updated_at: 1734537870,
                    is_internal: false,
                    ticket_type_attributes: {
                      type: 'list',
                      data: [
                        {
                          type: 'ticket_type_attribute',
                          id: '179',
                          workspace_id: 'this_is_an_id656_that_should_be_at_least_',
                          name: '_default_title_',
                          description: '',
                          data_type: 'string',
                          input_options: { multiline: false },
                          order: 0,
                          required_to_create: false,
                          required_to_create_for_contacts: false,
                          visible_on_create: true,
                          visible_to_contacts: true,
                          default: true,
                          ticket_type_id: 72,
                          archived: false,
                          created_at: 1734537871,
                          updated_at: 1734537871,
                        },
                        {
                          type: 'ticket_type_attribute',
                          id: '181',
                          workspace_id: 'this_is_an_id656_that_should_be_at_least_',
                          name: 'name',
                          description: 'description',
                          data_type: 'string',
                          input_options: null,
                          order: 0,
                          required_to_create: false,
                          required_to_create_for_contacts: false,
                          visible_on_create: false,
                          visible_to_contacts: false,
                          default: false,
                          ticket_type_id: 72,
                          archived: false,
                          created_at: 1734537871,
                          updated_at: 1734537871,
                        },
                        {
                          type: 'ticket_type_attribute',
                          id: '180',
                          workspace_id: 'this_is_an_id656_that_should_be_at_least_',
                          name: '_default_description_',
                          description: '',
                          data_type: 'string',
                          input_options: { multiline: true },
                          order: 1,
                          required_to_create: false,
                          required_to_create_for_contacts: false,
                          visible_on_create: true,
                          visible_to_contacts: true,
                          default: true,
                          ticket_type_id: 72,
                          archived: false,
                          created_at: 1734537871,
                          updated_at: 1734537871,
                        },
                      ],
                    },
                    category: 'Customer',
                    ticket_states: {
                      type: 'list',
                      data: [
                        {
                          type: 'ticket_state',
                          id: '8353',
                          category: 'submitted',
                          internal_label: 'Submitted',
                          external_label: 'Submitted',
                        },
                        {
                          type: 'ticket_state',
                          id: '8354',
                          category: 'in_progress',
                          internal_label: 'In progress',
                          external_label: 'In progress',
                        },
                        {
                          type: 'ticket_state',
                          id: '8355',
                          category: 'waiting_on_customer',
                          internal_label: 'Waiting on customer',
                          external_label: 'Waiting on you',
                        },
                        {
                          type: 'ticket_state',
                          id: '8356',
                          category: 'resolved',
                          internal_label: 'Resolved',
                          external_label: 'Resolved',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TicketTypeSchema)),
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
                    request_id: 'c9a2c3da-7536-4eba-bde7-c38c2d9e2942',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Ticket type not found',
          content: {
            'application/json': {
              examples: {
                'Ticket type not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5e2e39a2-1666-417a-a276-c0ffeec95a4e',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ticket_type_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ticket_types/:ticket_type_id',
    describeRoute({
      summary: 'Update a ticket type',
      tags: ['Ticket Types'],
      operationId: 'updateTicketType',
      description:
        '\nYou can update a ticket type.\n\n> 📘 Updating a ticket type.\n>\n> For the `icon` propery, use an emoji from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
      responses: {
        '200': {
          description: 'Ticket type updated',
          content: {
            'application/json': {
              examples: {
                'Ticket type updated': {
                  value: {
                    type: 'ticket_type',
                    id: '74',
                    name: 'Bug Report 2',
                    description: 'Bug Report Template',
                    icon: '🎟️',
                    workspace_id: 'this_is_an_id660_that_should_be_at_least_',
                    archived: false,
                    created_at: 1734537873,
                    updated_at: 1734537874,
                    is_internal: false,
                    ticket_type_attributes: {
                      type: 'list',
                      data: [
                        {
                          type: 'ticket_type_attribute',
                          id: '185',
                          workspace_id: 'this_is_an_id660_that_should_be_at_least_',
                          name: '_default_title_',
                          description: '',
                          data_type: 'string',
                          input_options: { multiline: false },
                          order: 0,
                          required_to_create: false,
                          required_to_create_for_contacts: false,
                          visible_on_create: true,
                          visible_to_contacts: true,
                          default: true,
                          ticket_type_id: 74,
                          archived: false,
                          created_at: 1734537873,
                          updated_at: 1734537873,
                        },
                        {
                          type: 'ticket_type_attribute',
                          id: '187',
                          workspace_id: 'this_is_an_id660_that_should_be_at_least_',
                          name: 'name',
                          description: 'description',
                          data_type: 'string',
                          input_options: null,
                          order: 0,
                          required_to_create: false,
                          required_to_create_for_contacts: false,
                          visible_on_create: false,
                          visible_to_contacts: false,
                          default: false,
                          ticket_type_id: 74,
                          archived: false,
                          created_at: 1734537873,
                          updated_at: 1734537873,
                        },
                        {
                          type: 'ticket_type_attribute',
                          id: '186',
                          workspace_id: 'this_is_an_id660_that_should_be_at_least_',
                          name: '_default_description_',
                          description: '',
                          data_type: 'string',
                          input_options: { multiline: true },
                          order: 1,
                          required_to_create: false,
                          required_to_create_for_contacts: false,
                          visible_on_create: true,
                          visible_to_contacts: true,
                          default: true,
                          ticket_type_id: 74,
                          archived: false,
                          created_at: 1734537873,
                          updated_at: 1734537873,
                        },
                      ],
                    },
                    category: 'Customer',
                    ticket_states: {
                      type: 'list',
                      data: [
                        {
                          type: 'ticket_state',
                          id: '8369',
                          category: 'submitted',
                          internal_label: 'Submitted',
                          external_label: 'Submitted',
                        },
                        {
                          type: 'ticket_state',
                          id: '8370',
                          category: 'in_progress',
                          internal_label: 'In progress',
                          external_label: 'In progress',
                        },
                        {
                          type: 'ticket_state',
                          id: '8371',
                          category: 'waiting_on_customer',
                          internal_label: 'Waiting on customer',
                          external_label: 'Waiting on you',
                        },
                        {
                          type: 'ticket_state',
                          id: '8372',
                          category: 'resolved',
                          internal_label: 'Resolved',
                          external_label: 'Resolved',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TicketTypeSchema)),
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
                    request_id: '2fc2ae95-64ec-4581-80f0-79ecfdc2e759',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ticket_type_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(UpdateTicketTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
