import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, IntercomVersionSchema, TicketStateListSchema } from '../components'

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

export const ticketStatesHandler = new Hono().get(
  '/ticket_states',
  describeRoute({
    summary: 'List all ticket states',
    tags: ['Ticket States'],
    operationId: 'listTicketStates',
    description:
      'You can get a list of all ticket states for a workspace. The list includes archived ticket states; check `archived` on each one.',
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
                      type: 'ticket_state',
                      id: '8269',
                      category: 'submitted',
                      internal_label: 'Submitted',
                      external_label: 'Submitted',
                      ticket_types: {
                        type: 'list',
                        data: [
                          {
                            type: 'ticket_type',
                            id: '55',
                            name: 'my-ticket-type-3',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                          {
                            type: 'ticket_type',
                            id: '56',
                            name: 'my-ticket-type-4',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                          {
                            type: 'ticket_type',
                            id: '58',
                            name: 'my-ticket-type-6',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                        ],
                      },
                      archived: false,
                    },
                    {
                      type: 'ticket_state',
                      id: '8270',
                      category: 'in_progress',
                      internal_label: 'In progress',
                      external_label: 'In progress',
                      ticket_types: {
                        type: 'list',
                        data: [
                          {
                            type: 'ticket_type',
                            id: '55',
                            name: 'my-ticket-type-3',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                          {
                            type: 'ticket_type',
                            id: '56',
                            name: 'my-ticket-type-4',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                          {
                            type: 'ticket_type',
                            id: '58',
                            name: 'my-ticket-type-6',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                        ],
                      },
                      archived: false,
                    },
                    {
                      type: 'ticket_state',
                      id: '8271',
                      category: 'waiting_on_customer',
                      internal_label: 'Waiting on customer',
                      external_label: 'Waiting on you',
                      ticket_types: {
                        type: 'list',
                        data: [
                          {
                            type: 'ticket_type',
                            id: '55',
                            name: 'my-ticket-type-3',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                          {
                            type: 'ticket_type',
                            id: '56',
                            name: 'my-ticket-type-4',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                          {
                            type: 'ticket_type',
                            id: '58',
                            name: 'my-ticket-type-6',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                        ],
                      },
                      archived: false,
                    },
                    {
                      type: 'ticket_state',
                      id: '8272',
                      category: 'resolved',
                      internal_label: 'Resolved',
                      external_label: 'Resolved',
                      ticket_types: {
                        type: 'list',
                        data: [
                          {
                            type: 'ticket_type',
                            id: '55',
                            name: 'my-ticket-type-3',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                          {
                            type: 'ticket_type',
                            id: '56',
                            name: 'my-ticket-type-4',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                          {
                            type: 'ticket_type',
                            id: '58',
                            name: 'my-ticket-type-6',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                        ],
                      },
                      archived: false,
                    },
                    {
                      type: 'ticket_state',
                      id: '8273',
                      category: 'submitted',
                      internal_label: 'Admin label 1',
                      external_label: 'User label',
                      ticket_types: {
                        type: 'list',
                        data: [
                          {
                            type: 'ticket_type',
                            id: '55',
                            name: 'my-ticket-type-3',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                          {
                            type: 'ticket_type',
                            id: '56',
                            name: 'my-ticket-type-4',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                        ],
                      },
                      archived: false,
                    },
                    {
                      type: 'ticket_state',
                      id: '8274',
                      category: 'submitted',
                      internal_label: 'Admin label 2',
                      external_label: 'User label',
                      ticket_types: {
                        type: 'list',
                        data: [
                          {
                            type: 'ticket_type',
                            id: '58',
                            name: 'my-ticket-type-6',
                            description: 'my ticket type description is awesome.',
                            icon: '🦁',
                            archived: false,
                            is_internal: false,
                            category: 'Back-office',
                          },
                        ],
                      },
                      archived: false,
                    },
                  ],
                },
              },
            },
            schema: resolver(toStandardSchemaV1(TicketStateListSchema)),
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
                  request_id: '5e0bd231-7307-42e6-a6ee-babf05bd163b',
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
