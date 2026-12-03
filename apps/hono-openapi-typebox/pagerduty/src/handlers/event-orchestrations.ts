import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
  OrchestrationSchema,
  OrchestrationCacheVariableTriggerEventCountSchema,
  OrchestrationCacheVariableRecentValueSchema,
  OrchestrationCacheVariableExternalDataSchema,
  OrchestrationIntegrationSchema,
  OrchestrationGlobalSchema,
  OrchestrationRouterSchema,
  OrchestrationUnroutedSchema,
  ServiceOrchestrationSchema,
  OrchestrationWarningIneligibleSchema,
  OrchestrationWarningInvalidDataSchema,
  FeatureEnablementSchema,
  ArgumentErrorResponse,
  ConflictResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotAllowedResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  OrchestrationCacheVariableListResponseResponse,
  OrchestrationCacheVariableGetResponseResponse,
  OrchestrationCacheVariableGetDataResponseResponse,
  OrchestrationCacheVariablePostResponseResponse,
  OrchestrationCacheVariablePutResponseResponse,
  OrchestrationPathRouterTypeResponseResponse,
  OrchestrationPathServiceTypeResponseResponse,
  OrchestrationPathServiceActiveResponseResponse,
  OrchestrationPathUnroutedTypeResponseResponse,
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

export const eventOrchestrationsHandler = new Hono()
  .get(
    '/event_orchestrations',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'listEventOrchestrations',
      description:
        "List all Global Event Orchestrations on an Account.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      summary: 'List Event Orchestrations',
      responses: {
        '200': {
          description: 'A paginated array of Event Orchestration objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({
                      orchestrations: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(
                              Type.String({
                                description: 'ID of the Orchestration.',
                                readOnly: true,
                              }),
                            ),
                            self: Type.Optional(
                              Type.String({
                                description: 'The API show URL at which the object is accessible',
                                readOnly: true,
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({ description: 'Name of the Orchestration.' }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: "A description of this Orchestration's purpose.",
                              }),
                            ),
                            team: Type.Optional(
                              Type.Object(
                                {
                                  id: Type.Optional(Type.String()),
                                  type: Type.Optional(
                                    Type.String({
                                      description:
                                        'A string that determines the schema of the object',
                                      readOnly: true,
                                    }),
                                  ),
                                  self: Type.Optional(
                                    Type.String({
                                      description:
                                        'The API show URL at which the object is accessible',
                                      readOnly: true,
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
                                },
                              ),
                            ),
                            routes: Type.Optional(
                              Type.Integer({
                                description:
                                  'Number of different Service Orchestration being routed to',
                                readOnly: true,
                              }),
                            ),
                            created_at: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'The date the Orchestration was created at.',
                                readOnly: true,
                              }),
                            ),
                            created_by: Type.Optional(
                              Type.Object(
                                {
                                  id: Type.Optional(Type.String({ readOnly: true })),
                                  type: Type.Optional(
                                    Type.String({
                                      description:
                                        'A string that determines the schema of the object',
                                      readOnly: true,
                                    }),
                                  ),
                                  self: Type.Optional(
                                    Type.String({
                                      description:
                                        'The API show URL at which the object is accessible',
                                      readOnly: true,
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'Reference to the user that has created the Orchestration.',
                                  readOnly: true,
                                },
                              ),
                            ),
                            updated_at: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'The date the Orchestration was last updated.',
                                readOnly: true,
                              }),
                            ),
                            updated_by: Type.Optional(
                              Type.Object(
                                {
                                  id: Type.Optional(Type.String({ readOnly: true })),
                                  type: Type.Optional(
                                    Type.String({
                                      description:
                                        'A string that determines the schema of the object',
                                      readOnly: true,
                                    }),
                                  ),
                                  self: Type.Optional(
                                    Type.String({
                                      description:
                                        'The API show URL at which the object is accessible',
                                      readOnly: true,
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'Reference to the user that has updated the Orchestration last.',
                                  readOnly: true,
                                },
                              ),
                            ),
                            version: Type.Optional(
                              Type.String({
                                description: 'Version of the Orchestration.',
                                readOnly: true,
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    orchestrations: [
                      {
                        id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
                        self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
                        name: 'Shopping Cart Orchestration',
                        description: 'Send shopping cart alerts to the right services',
                        team: {
                          id: 'PQYP5MN',
                          type: 'team_reference',
                          self: 'https://api.pagerduty.com/teams/PQYP5MN',
                        },
                        routes: 0,
                        created_at: '2021-11-18T16:42:01Z',
                        created_by: {
                          id: 'P8B9WR8',
                          self: 'https://api.pagerduty.com/users/P8B9WR8',
                          type: 'user_reference',
                        },
                        updated_at: '2021-11-18T16:42:01Z',
                        updated_by: {
                          id: 'P8B9WR8',
                          self: 'https://api.pagerduty.com/users/P8B9WR8',
                          type: 'user_reference',
                        },
                        version: '9co0z4b152oICsoV91_PW2.ww8ip_xap',
                      },
                    ],
                    limit: 25,
                    offset: 0,
                    more: false,
                    total: 1,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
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
          offset: Type.Optional(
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
          sort_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('name:asc'),
                Type.Literal('name:desc'),
                Type.Literal('routes:asc'),
                Type.Literal('routes:desc'),
                Type.Literal('created_at:asc'),
                Type.Literal('created_at:desc'),
              ],
              { default: 'name:asc' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations',
    describeRoute({
      tags: ['Event Orchestrations'],
      description:
        "Create a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      summary: 'Create an Orchestration',
      operationId: 'postOrchestration',
      responses: {
        '201': {
          description: 'The Orchestration that was created.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ orchestration: Type.Optional(OrchestrationSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    orchestration: {
                      id: '3aae9a17-8585-4d8c-93d3-99742801cd95',
                      self: 'https://api.pagerduty.com/event_orchestrations/3aae9a17-8585-4d8c-93d3-99742801cd95',
                      name: 'New Orchestration',
                      description: 'This is a newly created orchestration',
                      team: {
                        id: 'PXD0WR8',
                        self: 'https://api.pagerduty.com/teams/PXD0WR8',
                        type: 'team_reference',
                      },
                      integrations: [
                        {
                          id: '461cd942-d7cc-43ef-ac7d-86ba2d58fc45',
                          label: 'New Orchestration Default Integration',
                          parameters: {
                            routing_key: 'R022XIJR9M266DX570EVE6EXP1AFBN6D',
                            type: 'global',
                          },
                        },
                      ],
                      routes: 0,
                      created_at: '2021-12-02T14:21:42Z',
                      created_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      updated_at: '2021-12-02T14:21:42Z',
                      updated_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      version: 'oBgzJsGDOz99G.FKZ0c1C6hw35twk_Ib',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ orchestration: OrchestrationSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'getOrchestration',
      description:
        "Get a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      summary: 'Get an Orchestration',
      responses: {
        '200': {
          description: 'The Orchestration object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ orchestration: Type.Optional(OrchestrationSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    orchestration: {
                      id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
                      self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
                      name: 'Shopping Cart Orchestration',
                      description: 'Send shopping cart alerts to the right services',
                      team: {
                        id: 'PQYP5MN',
                        type: 'team_reference',
                        self: 'https://api.pagerduty.com/teams/PQYP5MN',
                      },
                      integrations: [
                        {
                          id: '9c5ff030-12da-4204-a067-25ee61a8df6c',
                          label: 'Shopping Cart Orchestration Default Integration',
                          parameters: {
                            routing_key: 'R028DIE06SNKNO6V5ACSLRV7Y0TUVG7T',
                            type: 'global',
                          },
                        },
                      ],
                      routes: 0,
                      created_at: '2021-11-18T16:42:01Z',
                      created_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      updated_at: '2021-11-18T16:42:01Z',
                      updated_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      version: '9co0z4b152oICsoV91_PW2.ww8ip_xap',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateOrchestration',
      description:
        "Update a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      summary: 'Update an Orchestration',
      responses: {
        '200': {
          description: 'The Orchestration that was updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ orchestration: Type.Optional(OrchestrationSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    orchestration: {
                      id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
                      self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
                      name: 'Go-Kart Orchestration',
                      description: 'Orchestration that does some stuff',
                      team: {
                        id: 'PWL7QXS',
                        type: 'team_reference',
                        self: 'https://api.pagerduty.com/teams/PWL7QXS',
                      },
                      integrations: [
                        {
                          id: '9c5ff030-12da-4204-a067-25ee61a8df6c',
                          label: 'Go-Kart Orchestration Default Integration',
                          parameters: {
                            routing_key: 'R028DIE06SNKNO6V5ACSLRV7Y0TUVG7T',
                            type: 'global',
                          },
                        },
                      ],
                      routes: 0,
                      created_at: '2021-11-18T16:42:01Z',
                      created_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      updated_at: '2021-11-19T11:42:32Z',
                      updated_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      version: 'BrWLKQBLm8QO2ZYQ0GosHLxdbgWZ0ZR3',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ orchestration: OrchestrationSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'deleteOrchestration',
      description:
        "Delete a Global Event Orchestration.\n\nOnce deleted, you will no longer be able to ingest events into PagerDuty using this Orchestration's Routing Key.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      summary: 'Delete an Orchestration',
      responses: {
        '204': { description: 'The Orchestration was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/integrations',
    describeRoute({
      tags: ['Event Orchestrations'],
      description:
        'List the Integrations associated with this Event Orchestrations.\n\nYou can use a Routing Key from these Integrations to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      summary: 'List Integrations for an Event Orchestration',
      operationId: 'listOrchestrationIntegrations',
      responses: {
        '200': {
          description: 'The Integrations for this Event Orchestration.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    integrations: Type.Optional(Type.Array(OrchestrationIntegrationSchema)),
                    total: Type.Optional(Type.Unknown()),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    integrations: [
                      {
                        id: '9c5ff030-12da-4204-a067-25ee61a8df6c',
                        label: 'Go-Kart Orchestration Default Integration',
                        parameters: {
                          routing_key: 'R022XIJR9M266DX570EVE6EXP1AFBN6D',
                          type: 'global',
                        },
                      },
                      {
                        id: '11832872-88b6-4661-8972-db5712b69496',
                        label: 'Integration for Monitoring Tool X',
                        parameters: {
                          routing_key: 'R028DIE06SNKNO6V5ACSLRV7Y0TUVG7T',
                          type: 'global',
                        },
                      },
                    ],
                    total: 2,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/:id/integrations',
    describeRoute({
      tags: ['Event Orchestrations'],
      description:
        'Create an Integration associated with this Event Orchestration.\n\nYou can then use the Routing Key from this new Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      summary: 'Create an Integration for an Event Orchestration',
      operationId: 'postOrchestrationIntegration',
      responses: {
        '201': {
          description: 'The Integration that was created.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ integration: Type.Optional(OrchestrationIntegrationSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    integration: {
                      id: '11832872-88b6-4661-8972-db5712b69496',
                      label: 'Integration for Monitoring Tool X',
                      parameters: {
                        routing_key: 'R028DIE06SNKNO6V5ACSLRV7Y0TUVG7T',
                        type: 'global',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          integration: Type.Object({
            label: Type.String({ description: 'Name of the Integration.' }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/integrations/:integration_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      description:
        'Get an Integration associated with this Event Orchestrations.\n\nYou can use the Routing Key from this Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      summary: 'Get an Integration for an Event Orchestration',
      operationId: 'getOrchestrationIntegration',
      responses: {
        '200': {
          description: 'An Integration for this Event Orchestration.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ integration: Type.Optional(OrchestrationIntegrationSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    integration: {
                      id: '9c5ff030-12da-4204-a067-25ee61a8df6c',
                      label: 'Go-Kart Orchestration Default Integration',
                      parameters: {
                        routing_key: 'R022XIJR9M266DX570EVE6EXP1AFBN6D',
                        type: 'global',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), integration_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/integrations/:integration_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      description:
        'Update an Integration associated with this Event Orchestrations.\n\nYou can use the Routing Key from this Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      summary: 'Update an Integration for an Event Orchestration',
      operationId: 'updateOrchestrationIntegration',
      responses: {
        '200': {
          description: 'The Integration that was updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ integration: Type.Optional(OrchestrationIntegrationSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    integration: {
                      id: '11832872-88b6-4661-8972-db5712b69496',
                      label: 'New Name for my Integration',
                      parameters: {
                        routing_key: 'R028DIE06SNKNO6V5ACSLRV7Y0TUVG7T',
                        type: 'global',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), integration_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          integration: Type.Object({
            label: Type.String({ description: 'Name of the Integration.' }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id/integrations/:integration_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      description:
        'Delete an Integration and its associated Routing Key.\n\nOnce deleted, PagerDuty will drop all future events sent to PagerDuty using the Routing Key.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      summary: 'Delete an Integration for an Event Orchestration',
      operationId: 'deleteOrchestrationIntegration',
      responses: {
        '204': { description: 'The Integration was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), integration_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/:id/integrations/migration',
    describeRoute({
      tags: ['Event Orchestrations'],
      description:
        "Move an Integration and its Routing Key from the Event Orchestration specified in the request payload, to the Event Orchestration specified in the request URL.\n\nAny future events sent to this Integration's Routing Key will be processed by this Event Orchestration's Rules.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      summary: 'Migrate an Integration from one Event Orchestration to another',
      operationId: 'migrateOrchestrationIntegration',
      responses: {
        '200': {
          description: 'The Integration that was migrated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    integrations: Type.Optional(Type.Array(OrchestrationIntegrationSchema)),
                    total: Type.Optional(Type.Unknown()),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    integrations: [
                      {
                        id: '9c5ff030-12da-4204-a067-25ee61a8df6c',
                        label: 'Go-Kart Orchestration Default Integration',
                        parameters: {
                          routing_key: 'R022XIJR9M266DX570EVE6EXP1AFBN6D',
                          type: 'global',
                        },
                      },
                      {
                        id: '11832872-88b6-4661-8972-db5712b69496',
                        label: 'Integration for Monitoring Tool X',
                        parameters: {
                          routing_key: 'R028DIE06SNKNO6V5ACSLRV7Y0TUVG7T',
                          type: 'global',
                        },
                      },
                    ],
                    total: 2,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source_id: Type.String({
            description:
              "The ID of the Event Orchestration you'll be moving the Integration away from",
          }),
          source_type: Type.Literal('orchestration', {
            description: 'The type of of the `source_id` object',
          }),
          integration_id: Type.String({
            description: "The ID of the Integration you'll be moving",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/global',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'getOrchPathGlobal',
      summary: 'Get the Global Orchestration for an Event Orchestration',
      description:
        'Get the Global Orchestration for an Event Orchestration.\n\nGlobal Orchestration Rules allows you to create a set of Event Rules. These rules evaluate against all Events sent to an Event Orchestration. When a matching rule is found, it can modify and enhance the event and can route the event to another set of Global Rules within this Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      responses: {
        '200': {
          description: 'The Global Orchestration Rules object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrchestrationGlobalSchema)),
              examples: {
                response: { $ref: '#/components/examples/OrchestrationPathGlobalTypeResponse' },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/global',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateOrchPathGlobal',
      summary: 'Update the Global Orchestration for an Event Orchestration',
      description:
        'Update the Global Orchestration for an Event Orchestration.\n\nGlobal Orchestration Rules allows you to create a set of Event Rules. These rules evaluate against all Events sent to an Event Orchestration. When a matching rule is found, it can modify and enhance the event and can route the event to another set of Global Rules within this Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      responses: {
        '200': {
          description: 'The Global Orchestration Rules object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    OrchestrationGlobalSchema,
                    Type.Object({
                      warnings: Type.Optional(
                        Type.Array(
                          Type.Union([
                            OrchestrationWarningIneligibleSchema,
                            OrchestrationWarningInvalidDataSchema,
                          ]),
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
              examples: {
                response: {
                  summary: 'Example Response',
                  value: {
                    orchestration_path: {
                      type: 'global',
                      parent: {
                        id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
                        self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
                        type: 'event_orchestration_reference',
                      },
                      self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694/global',
                      sets: [
                        {
                          id: 'start',
                          rules: [
                            {
                              label:
                                'Always apply some consistent event transformations to all events',
                              id: 'c91f72f3',
                              conditions: [],
                              actions: {
                                variables: [
                                  {
                                    name: 'hostname',
                                    path: 'event.component',
                                    value: 'hostname: (.*)',
                                    type: 'regex',
                                  },
                                ],
                                extractions: [
                                  {
                                    template: '{{variables.hostname}}',
                                    target: 'event.custom_details.hostname',
                                  },
                                  {
                                    source: 'event.source',
                                    regex: 'www (.*) service',
                                    target: 'event.source',
                                  },
                                ],
                                incident_type: 'PT10C33',
                                incident_custom_field_updates: [
                                  { id: 'PEXCK89', value: '#my-team-channel' },
                                  { id: 'PN1C4A2', value: '{{event.timestamp}}' },
                                ],
                                route_to: 'step-two',
                              },
                            },
                          ],
                        },
                        {
                          id: 'step-two',
                          rules: [
                            {
                              label: 'All critical alerts should be treated as P1 incidents',
                              id: '7c54529d',
                              conditions: [{ expression: "event.severity matches 'critical'" }],
                              actions: {
                                priority: 'P0IN2KQ',
                                suppress: false,
                                incident_custom_field_updates: [
                                  { id: 'PEXCK89', value: '#p1-incident-response' },
                                ],
                              },
                            },
                            {
                              label: 'Drop all events from the very-noisy monitoring tool',
                              id: '1f6d9a33',
                              conditions: [
                                { expression: "event.source matches part 'very-noisy'" },
                              ],
                              actions: { drop_event: true },
                            },
                            {
                              label:
                                "Assign all database related incidents to the Database Team's escalation policy",
                              id: '4314d9ce',
                              conditions: [{ expression: "event.source matches 'prod-db'" }],
                              actions: { escalation_policy: 'PEYSGVF' },
                            },
                            {
                              label:
                                'Never bother the on-call for info-level events outside of work hours',
                              id: 'cd770384',
                              conditions: [
                                {
                                  expression:
                                    "event.severity matches 'info' and not (now in Mon,Tue,Wed,Thu,Fri 09:00:00 to 17:00:00 America/Los_Angeles)",
                                },
                              ],
                              actions: { suppress: true },
                            },
                          ],
                        },
                      ],
                      catch_all: {
                        actions: {
                          suppress: true,
                          incident_custom_field_updates: [
                            { id: 'PEXCK89', value: '#general-incident-notifications' },
                          ],
                        },
                      },
                      created_at: '2021-11-18T16:42:01Z',
                      created_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      updated_at: '2021-11-18T16:42:01Z',
                      updated_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      version: 'rn1Mja13T1HBdmPChqFilSQXUW2fWXM_',
                    },
                    warnings: [
                      {
                        feature: 'nested_rules',
                        feature_type: 'nested_rules',
                        message:
                          "This orchestration contains Nested Rules, which is not available on your account plan. The orchestration will be updated, however, only rules in the 'start' set will be evaluated",
                        rule_id: null,
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'variables',
                        feature_type: 'actions',
                        message:
                          'This rule uses Dynamic Field Enrichment & Extraction, which is an action not available on your account plan. The rule will be updated, but the action will not be fired when the rule is evaluated',
                        rule_id: 'c91f72f3',
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'extractions',
                        feature_type: 'actions',
                        message:
                          'This rule uses Dynamic Field Enrichment & Extraction, which is an action not available on your account plan. The rule will be updated, but the action will not be fired when the rule is evaluated',
                        rule_id: 'c91f72f3',
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'recurring_condition',
                        feature_type: 'conditions',
                        message:
                          'This rule uses Recurring Condition, which is a condition not available on your account plan. The rule will be updated, but it will not be evaluated by events',
                        rule_id: 'cd770384',
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'incident_custom_field_updates',
                        feature_type: 'actions',
                        message:
                          'This rule uses Incident Custom Field update, which is an action not available on your account plan. The rule will be updated, but the action will not be fired when the rule is evaluated',
                        rule_id: 'c91f72f3',
                        warning_type: 'forbidden_feature',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OrchestrationGlobalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/router',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'getOrchPathRouter',
      summary: 'Get the Router for an Event Orchestration',
      description:
        "Get a Global Orchestration's Routing Rules.\n\nAn Orchestration Router allows you to create a set of Event Rules. The Router evaluates Events you send to this Global Orchestration against each of its rules, one at a time, and routes the event to a specific Service based on the first rule that matches. If an event doesn't match any rules, it'll be sent to service specified in as the `catch_all` or the \"Unrouted\" Orchestration if no service is specified.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      responses: {
        '200': OrchestrationPathRouterTypeResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/router',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateOrchPathRouter',
      summary: 'Update the Router for an Event Orchestration',
      description:
        "Update a Global Orchestration's Routing Rules.\n\nAn Orchestration Router allows you to create a set of Event Rules. The Router evaluates Events you send to this Global Orchestration against each of its rules, one at a time, and routes the event to a specific Service based on the first rule that matches. If an event doesn't match any rules, it'll be sent to service specified in as the `catch_all` or the \"Unrouted\" Orchestration if no service is specified.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      responses: {
        '200': {
          description: 'The Orchestration Router object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    OrchestrationRouterSchema,
                    Type.Object({
                      warnings: Type.Optional(
                        Type.Array(Type.Union([OrchestrationWarningIneligibleSchema]), {
                          description:
                            'List of applicable warnings messages for each rule using a feature not available on your account plan.',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
              examples: {
                response: {
                  summary: 'Example Response',
                  value: {
                    orchestration_path: {
                      type: 'router',
                      parent: {
                        id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
                        self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
                        type: 'event_orchestration_reference',
                      },
                      self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694/router',
                      sets: [
                        {
                          id: 'start',
                          rules: [
                            {
                              label: 'Dynamically route events',
                              id: '763110d0',
                              actions: {
                                dynamic_route_to: {
                                  source: 'event.custom_details.pd_service',
                                  regex: '.*',
                                  lookup_by: 'service_name',
                                },
                              },
                            },
                            {
                              label: 'Events relating to our relational database',
                              id: '1c26698b',
                              conditions: [
                                { expression: "event.summary matches part 'database'" },
                                { expression: "event.source matches regex 'db[0-9]+-server'" },
                              ],
                              actions: { route_to: 'PB31XBA' },
                            },
                            {
                              label: 'Events relating to our www app server',
                              id: 'd9801904',
                              conditions: [{ expression: "event.summary matches part 'www'" }],
                              actions: { route_to: 'PC2D9ML' },
                            },
                            {
                              label: 'Events relating to our delivery pipeline',
                              id: 'ed624931',
                              conditions: [{ expression: 'trigger_count over 1 minute > 3' }],
                              actions: { route_to: 'PQSJBMA' },
                            },
                          ],
                        },
                      ],
                      catch_all: { actions: { route_to: 'unrouted' } },
                      created_at: '2021-11-18T16:42:01Z',
                      created_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      updated_at: '2021-11-18T16:42:01Z',
                      updated_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      version: '9co0z4b152oICsoV91_PW2.ww8ip_xap',
                    },
                    warnings: [
                      {
                        feature: 'dynamic_route_to,',
                        feature_type: 'actions,',
                        message:
                          'This rule uses Dynamic Routing, which is an action not available on your account plan. The rule will be updated, but it will not be evaluated by events,',
                        rule_id: '763110d0,',
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'threshold_condition',
                        feature_type: 'conditions',
                        message:
                          'This rule uses Threshold Condition, which is a condition not available on your account plan. The rule will be updated, but it will not be evaluated by events',
                        rule_id: 'ed624931',
                        warning_type: 'forbidden_feature',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OrchestrationRouterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/unrouted',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'getOrchPathUnrouted',
      summary: 'Get the Unrouted Orchestration for an Event Orchestration',
      description:
        "Get a Global Event Orchestration's Rules for Unrouted events.\n\nAn Unrouted Orchestration allows you to create a set of Event Rules that will be evaluated against all events that don't match any rules in the Global Orchestration's Router. Events that reach the Unrouted Orchestration will never be routed to a specific Service.\n\nThe Unrouted Orchestration evaluates Events sent to it against each of its rules, beginning with the rules in the \"start\" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Unrouted Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      responses: {
        '200': OrchestrationPathUnroutedTypeResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/unrouted',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateOrchPathUnrouted',
      summary: 'Update the Unrouted Orchestration for an Event Orchestration',
      description:
        "Update a Global Event Orchestration's Rules for Unrouted events.\n\nAn Unrouted Orchestration allows you to create a set of Event Rules that will be evaluated against all events that don't match any rules in the Global Orchestration's Router. Events that reach the Unrouted Orchestration will never be routed to a specific Service.\n\nThe Unrouted Orchestration evaluates Events sent to it against each of its rules, beginning with the rules in the \"start\" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Unrouted Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      responses: {
        '200': {
          description: 'The Unrouted Orchestration object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    OrchestrationUnroutedSchema,
                    Type.Object({
                      warnings: Type.Optional(
                        Type.Array(Type.Union([OrchestrationWarningIneligibleSchema]), {
                          description:
                            'List of applicable warnings messages for each rule using a feature not available on your account plan.',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
              examples: {
                response: {
                  summary: 'Example Response',
                  value: {
                    orchestration_path: {
                      type: 'unrouted',
                      parent: {
                        id: 'b02e973d-9620-4e0a-9edc-00fedf7d4694',
                        self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694',
                        type: 'event_orchestration_reference',
                      },
                      self: 'https://api.pagerduty.com/event_orchestrations/b02e973d-9620-4e0a-9edc-00fedf7d4694/router',
                      sets: [
                        {
                          id: 'start',
                          rules: [
                            {
                              label:
                                "Update the summary of un-matched Critical alerts so they're easier to spot",
                              id: '38880ffb',
                              conditions: [{ expression: "event.severity matches 'critical'" }],
                              actions: {
                                extractions: [
                                  {
                                    target: 'event.summary',
                                    template: '[Critical Unrouted] {{event.summary}}',
                                  },
                                ],
                              },
                            },
                            {
                              label: 'Reduce the severity of all other unrouted events',
                              id: '3896801e',
                              conditions: [],
                              actions: { severity: 'info' },
                            },
                          ],
                        },
                      ],
                      catch_all: { actions: { suppress: true } },
                      created_at: '2021-11-18T16:42:01Z',
                      created_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      updated_at: '2021-11-18T16:42:01Z',
                      updated_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      version: 'aZO.EEf9zWb9Vg0NYq.Uqad1hOC2Maod',
                    },
                    warnings: [
                      {
                        feature: 'extractions',
                        feature_type: 'actions',
                        message:
                          'This rule uses Dynamic Field Enrichment & Extraction, which is an action not available on your account plan. The rule will be updated, but the action will not be fired when the rule is evaluated',
                        rule_id: '3896801e',
                        warning_type: 'forbidden_feature',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OrchestrationUnroutedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'getOrchPathService',
      summary: 'Get the Service Orchestration for a Service',
      description:
        'Get a Service Orchestration.\n\nA Service Orchestration allows you to create a set of Event Rules. The Service Orchestration evaluates Events sent to this Service against each of its rules, beginning with the rules in the "start" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Service Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
      responses: {
        '200': OrchestrationPathServiceTypeResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ service_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'include[]': Type.Optional(Type.Literal('migrated_metadata')) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateOrchPathService',
      summary: 'Update the Service Orchestration for a Service',
      description:
        'Update a Service Orchestration.\n\nA Service Orchestration allows you to create a set of Event Rules. The Service Orchestration evaluates Events sent to this Service against each of its rules, beginning with the rules in the "start" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Service Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
      responses: {
        '200': {
          description: 'The Service Orchestration object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ServiceOrchestrationSchema,
                    Type.Object({
                      warnings: Type.Optional(
                        Type.Array(
                          Type.Union([
                            OrchestrationWarningIneligibleSchema,
                            OrchestrationWarningInvalidDataSchema,
                          ]),
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
              examples: {
                response: {
                  summary: 'Example Response',
                  value: {
                    orchestration_path: {
                      type: 'service',
                      parent: {
                        id: 'PC2D9ML',
                        self: 'https://api.pagerduty.com/service/PC2D9ML',
                        type: 'service_reference',
                      },
                      self: 'https://api.pagerduty.com/event_orchestrations/service/PC2D9ML',
                      sets: [
                        {
                          id: 'start',
                          rules: [
                            {
                              label:
                                'Always apply some consistent event transformations to all events',
                              id: 'c91f72f3',
                              conditions: [],
                              actions: {
                                variables: [
                                  {
                                    name: 'hostname',
                                    path: 'event.component',
                                    value: 'hostname: (.*)',
                                    type: 'regex',
                                  },
                                ],
                                extractions: [
                                  {
                                    template: '{{variables.hostname}}',
                                    target: 'event.custom_details.hostname',
                                  },
                                  {
                                    source: 'event.source',
                                    regex: 'www (.*) service',
                                    target: 'event.source',
                                  },
                                ],
                                pagerduty_automation_actions: [
                                  {
                                    action_id: '01CSB5SMOKCKVRI5GN0LJG7SMB',
                                    trigger_types: ['alert_triggered'],
                                  },
                                ],
                                incident_type: 'PT10C33',
                                incident_custom_field_updates: [
                                  { id: 'PEXCK89', value: '#my-team-channel' },
                                  { id: 'PN1C4A2', value: '{{event.timestamp}}' },
                                ],
                                route_to: 'step-two',
                              },
                            },
                          ],
                        },
                        {
                          id: 'step-two',
                          rules: [
                            {
                              label: 'All critical alerts should be treated as P1 incidents',
                              id: '7c54529d',
                              conditions: [{ expression: "event.severity matches 'critical'" }],
                              actions: {
                                annotate: 'Please use our P1 runbook: https://docs.test/p1-runbook',
                                priority: 'P0IN2KQ',
                                suppress: false,
                                incident_custom_field_updates: [
                                  { id: 'PEXCK89', value: '#p1-incident-response' },
                                ],
                              },
                            },
                            {
                              label:
                                "If there's something wrong on the canary let the team know about it in our deployments Slack channel",
                              id: '1f6d9a33',
                              conditions: [
                                {
                                  expression: "event.custom_details.hostname matches part 'canary'",
                                },
                              ],
                              actions: {
                                automation_actions: [
                                  {
                                    name: 'Canary Slack Notification',
                                    url: 'https://our-slack-listerner.test/send-notification',
                                    auto_send: true,
                                    headers: [
                                      {
                                        key: 'X-Notification-Source',
                                        value: 'PagerDuty Incident Webhook',
                                      },
                                    ],
                                    parameters: [
                                      { key: 'channel', value: '#my-team-channel' },
                                      {
                                        key: 'message',
                                        value: 'Something is wrong with the canary deployment',
                                      },
                                    ],
                                    trigger_types: ['alert_triggered'],
                                  },
                                ],
                              },
                            },
                            {
                              label:
                                'Pause the alert and trigger a reboot action if flaky server receives an error',
                              id: 'c0163dbe',
                              conditions: [
                                {
                                  expression:
                                    "event.custom_details.hostname matches part 'staging'",
                                },
                              ],
                              actions: {
                                suspend: 300,
                                pagerduty_automation_actions: [
                                  {
                                    action_id: '01CSBCGJXMG7ABIJZKPD8P9RCL',
                                    trigger_types: ['alert_suspended'],
                                  },
                                ],
                              },
                            },
                            {
                              label:
                                'Never bother the on-call for info-level events outside of work hours',
                              id: 'cd770384',
                              conditions: [
                                {
                                  expression:
                                    "event.severity matches 'info' and not (now in Mon,Tue,Wed,Thu,Fri 09:00:00 to 17:00:00 America/Los_Angeles)",
                                },
                              ],
                              actions: { suppress: true },
                            },
                          ],
                        },
                      ],
                      catch_all: {
                        actions: {
                          suppress: true,
                          incident_custom_field_updates: [
                            { id: 'PEXCK89', value: '#general-incident-notifications' },
                          ],
                        },
                      },
                      created_at: '2021-11-18T16:42:01Z',
                      created_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      updated_at: '2021-11-18T16:42:01Z',
                      updated_by: {
                        id: 'P8B9WR8',
                        self: 'https://api.pagerduty.com/users/P8B9WR8',
                        type: 'user_reference',
                      },
                      version: 'rn1Mja13T1HBdmPChqFilSQXUW2fWXM_',
                    },
                    warnings: [
                      {
                        feature: 'nested_rules',
                        feature_type: 'nested_rules',
                        message:
                          "This orchestration contains Nested Rules, which is not available on your account plan. The orchestration will be updated, however, only rules in the 'start' set will be evaluated",
                        rule_id: null,
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'variables',
                        feature_type: 'actions',
                        message:
                          'This rule uses Dynamic Field Enrichment & Extraction, which is an action not available on your account plan. The rule will be updated, but the action will not be fired when the rule is evaluated',
                        rule_id: 'c91f72f3',
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'extractions',
                        feature_type: 'actions',
                        message:
                          'This rule uses Dynamic Field Enrichment & Extraction, which is an action not available on your account plan. The rule will be updated, but the action will not be fired when the rule is evaluated',
                        rule_id: 'c91f72f3',
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'pagerduty_automation_actions',
                        feature_type: 'actions',
                        message:
                          'This rule uses PagerDuty Automation Actions, which is an action not available on your account plan. The rule will be updated, but the action will not be fired when the rule is evaluated',
                        rule_id: 'c91f72f3',
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'automation_actions',
                        feature_type: 'actions',
                        message:
                          'This rule uses Automation Actions, which is an action not available on your account plan. The rule will be updated, but the action will not be fired when the rule is evaluated',
                        rule_id: '1f6d9a33',
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'recurring_condition',
                        feature_type: 'conditions',
                        message:
                          'This rule uses Recurring Condition, which is a condition not available on your account plan. The rule will be updated, but it will not be evaluated by events',
                        rule_id: 'c91f72f3',
                        warning_type: 'forbidden_feature',
                      },
                      {
                        feature: 'incident_custom_field_updates',
                        feature_type: 'actions',
                        message:
                          'This rule uses Incident Custom Field update, which is an action not available on your account plan. The rule will be updated, but the action will not be fired when the rule is evaluated',
                        rule_id: '4g6d2a901',
                        warning_type: 'forbidden_feature',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ service_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ServiceOrchestrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/active',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'getOrchActiveStatus',
      summary: 'Get the Service Orchestration active status for a Service',
      description:
        "Get a Service Orchestration's active status.\n\nA Service Orchestration allows you to set an active status based on whether an event will be evaluated against a service orchestration path (true) or service ruleset (false).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n",
      responses: {
        '200': OrchestrationPathServiceActiveResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ service_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id/active',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateOrchActiveStatus',
      summary: 'Update the Service Orchestration active status for a Service',
      description:
        "Update a Service Orchestration's active status.\n\nA Service Orchestration allows you to set an active status based on whether an event will be evaluated against a service orchestration path (true) or service ruleset (false).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n",
      responses: {
        '200': OrchestrationPathServiceActiveResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ service_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        OrchestrationPathServiceActiveResponseContentApplication1jsonSchemaResponse,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/cache_variables',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'listCacheVarOnGlobalOrch',
      description:
        'List Cache Variables for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      summary: 'List Cache Variables for a Global Event Orchestration',
      responses: {
        '200': OrchestrationCacheVariableListResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/:id/cache_variables',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'createCacheVarOnGlobalOrch',
      description:
        'Create a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      summary: 'Create a Cache Variable for a Global Event Orchestration',
      responses: {
        '200': OrchestrationCacheVariablePostResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cache_variable: Type.Union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'getCacheVarOnGlobalOrch',
      description:
        'Get a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      summary: 'Get a Cache Variable for a Global Event Orchestration',
      responses: {
        '200': OrchestrationCacheVariableGetResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateCacheVarOnGlobalOrch',
      description:
        'Update a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      summary: 'Update a Cache Variable for a Global Event Orchestration',
      responses: {
        '200': OrchestrationCacheVariablePutResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cache_variable: Type.Union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'deleteCacheVarOnGlobalOrch',
      description:
        'Delete a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      summary: 'Delete a Cache Variable for a Global Event Orchestration',
      responses: {
        '204': { description: 'The Cache Variable was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'getExternalDataCacheVarDataOnGlobalOrch',
      description:
        'Get the data for an `external_data` type Cache Variable on a Global Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      summary: 'Get Data for an External Data Cache Variable on a Global Event Orchestration',
      responses: {
        '200': OrchestrationCacheVariableGetDataResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateExternalDataCacheVarDataOnGlobalOrch',
      description:
        'Update data for an `external_data` type Cache Variable on a Global Event Orchestration\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      summary: 'Update Data for an External Data Cache Variable on a Global Event Orchestration',
      responses: {
        '200': { $ref: '#/components/requestBodies/OrchestrationCacheVariableDataPutResponse' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/:id/cache_variables/:cache_variable_id/data',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'deleteExternalDataCacheVarDataOnGlobalOrch',
      description:
        'Delete data for an `external_data` type Cache Variable on a Global Event Orchestration\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      summary: 'Delete Data for an External Data Cache Variable on a Global Event Orchestration',
      responses: {
        '204': { description: 'The Data was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), cache_variable_id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'listCacheVarOnServiceOrch',
      description:
        'List Cache Variables for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
      summary: 'List Cache Variables for a Service Event Orchestration',
      responses: {
        '200': OrchestrationCacheVariableListResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ service_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_orchestrations/services/:service_id/cache_variables',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'createCacheVarOnServiceOrch',
      description:
        'Create a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Create a Cache Variable for a Service Event Orchestration',
      responses: {
        '200': OrchestrationCacheVariablePostResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ service_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cache_variable: Type.Union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'getCacheVarOnServiceOrch',
      description:
        'Get a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
      summary: 'Get a Cache Variable for a Service Event Orchestration',
      responses: {
        '200': OrchestrationCacheVariableGetResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateCacheVarOnServiceOrch',
      description:
        'Update a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Update a Cache Variable for a Service Event Orchestration',
      responses: {
        '200': OrchestrationCacheVariablePutResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cache_variable: Type.Union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'deleteCacheVarOnServiceOrch',
      description:
        'Delete a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Delete a Cache Variable for a Service Event Orchestration',
      responses: {
        '204': { description: 'The Cache Variable was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'getExternalDataCacheVarDataOnServiceOrch',
      description:
        'Get the data for an `external_data` type Cache Variable for a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.read`\n',
      summary: 'Get Data for an External Data Cache Variable on a Service Event Orchestration',
      responses: {
        '200': OrchestrationCacheVariableGetDataResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateExternalDataCacheVarDataOnServiceOrch',
      description:
        'Update the data for an `external_data` type Cache Variable on a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Update Data for an External Data Cache Variable on a Service Event Orchestration',
      responses: {
        '200': { $ref: '#/components/requestBodies/OrchestrationCacheVariableDataPutResponse' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
          OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
          OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/event_orchestrations/services/:service_id/cache_variables/:cache_variable_id/data',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'deleteExternalDataCacheVarDataOnServiceOrch',
      description:
        'Delete Data for an `external_data` type Cache Variable on a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Delete Data for an External Data Cache Variable on a Service Event Orchestration',
      responses: {
        '204': { description: 'The Data was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ service_id: Type.String(), cache_variable_id: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_orchestrations/:id/enablements',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'listEventOrchestrationFeatureEnablements',
      summary: 'List Enablements for an Event Orchestration',
      description:
        'List all feature enablement settings for an Event Orchestration. Currently, only the `aiops` enablement is supported.\n\nFor any account with the AIOps product addon, every Event Orchestration will have AIOps features enabled by default.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, a warning will be returned alongside the enablement data.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      responses: {
        '200': {
          description: 'The list of feature enablement settings for the Event Orchestation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enablements: Type.Optional(
                      Type.Array(FeatureEnablementSchema, {
                        description: 'Array of feature enablement settings.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                success_response: {
                  $ref: '#/components/examples/FeatureEnablementListResponseSuccess',
                },
                response_with_warning: {
                  $ref: '#/components/examples/FeatureEnablementListResponseWarningForOrchestration',
                },
                default_response: {
                  $ref: '#/components/examples/FeatureEnablementListResponseDefault',
                },
              },
            },
          },
        },
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/event_orchestrations/:id/enablements/:feature_name',
    describeRoute({
      tags: ['Event Orchestrations'],
      operationId: 'updateEventOrchestrationFeatureEnablements',
      summary: 'Update an Enablement for an Event Orchestration',
      description:
        'Update the feature enablement setting for a specific product addon on an Event Orchestration. This setting controls enabling or disabling the set of features contained within the addon.\nCurrently, only `aiops` is supported as a valid feature enablement.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, the setting will be updated, but a warning will be returned.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      responses: {
        '200': {
          description: 'The feature enablement setting was updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ enablement: Type.Optional(FeatureEnablementSchema) }),
                ),
              ),
              examples: {
                success_response: {
                  $ref: '#/components/examples/FeatureEnablementPutResponseSuccess',
                },
                response_with_warning: {
                  $ref: '#/components/examples/FeatureEnablementPutResponseWarningForOrchestration',
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), feature_name: Type.Literal('aiops') })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ enablement: FeatureEnablementSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
