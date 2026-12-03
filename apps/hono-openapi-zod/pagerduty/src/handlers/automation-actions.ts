import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AutomationActionsRunnerSchema,
  AutomationActionsRunnerRunbookBodySchema,
  AutomationActionsRunnerRunbookPostBodySchema,
  AutomationActionsRunnerSidecarBodySchema,
  AutomationActionsRunnerSidecarPostBodySchema,
  AutomationActionsUserPermissionsSchema,
  AutomationActionsInvocationSchema,
  AutomationActionsActionClassificationEnumSchema,
  AutomationActionsProcessAutomationJobActionSchema,
  AutomationActionsProcessAutomationJobActionPostBodySchema,
  AutomationActionsProcessAutomationJobActionPutBodySchema,
  AutomationActionsProcessAutomationJobActionWithTeamsSchema,
  AutomationActionsScriptActionSchema,
  AutomationActionsScriptActionPostBodySchema,
  AutomationActionsScriptActionPutBodySchema,
  AutomationActionsScriptActionWithTeamsSchema,
  TeamReferenceSchema,
  ServiceReferenceSchema,
  CursorPaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const automationActionsHandler = new Hono()
  .get(
    '/automation_actions/actions',
    describeRoute({
      summary: 'List Automation Actions',
      tags: ['Automation Actions'],
      operationId: 'getAllAutomationActions',
      description:
        'Lists Automation Actions matching provided query params.\n\nThe returned records are sorted by action name in alphabetical order.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n',
      responses: {
        '200': {
          description: 'An array of actions',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      actions: z.array(
                        z.xor([
                          z.intersection(
                            AutomationActionsScriptActionSchema,
                            z.object({ action_type: z.literal('script') }),
                          ),
                          z.intersection(
                            AutomationActionsProcessAutomationJobActionSchema,
                            z.object({ action_type: z.literal('process_automation') }),
                          ),
                        ]),
                      ),
                    }),
                    z.object({
                      privileges: AutomationActionsUserPermissionsSchema.exactOptional(),
                    }),
                  ),
                  CursorPaginationSchema,
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    actions: [
                      {
                        action_data_reference: { script: 'java --version' },
                        action_type: 'script',
                        type: 'action',
                        creation_time: '2022-11-08T14:54:02.267989Z',
                        description: 'Restarts apache on the us-west-2-shopping-cart host',
                        id: '01DA2MLYN0J5EFC1LKWXUKDDKT',
                        modify_time: '2022-11-08T14:54:02.267989Z',
                        name: 'Restart apache',
                        only_invocable_on_unresolved_incidents: false,
                        map_to_all_services: false,
                        allow_invocation_manually: true,
                        allow_invocation_from_event_orchestration: true,
                        privileges: { permissions: ['read', 'update', 'delete', 'invoke'] },
                        services: [{ id: 'PRDRWUJ', type: 'service_reference' }],
                      },
                      {
                        action_data_reference: { script: 'java --version' },
                        action_type: 'script',
                        type: 'action',
                        creation_time: '2022-11-08T14:54:02.267989Z',
                        description: 'Restarts apache on the us-west-2-shopping-cart host',
                        id: '01DACKMP6Q3Y5YG51ENA26CX2I',
                        modify_time: '2022-11-08T14:54:02.267989Z',
                        name: 'Restart apache',
                        only_invocable_on_unresolved_incidents: false,
                        map_to_all_services: false,
                        allow_invocation_manually: true,
                        allow_invocation_from_event_orchestration: true,
                        privileges: { permissions: ['read', 'update'] },
                      },
                    ],
                    limit: 2,
                    next_cursor: null,
                    privileges: { permissions: ['read', 'update'] },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        runner_id: z.string().exactOptional(),
        classification: AutomationActionsActionClassificationEnumSchema.exactOptional(),
        team_id: z.string().exactOptional(),
        service_id: z.string().exactOptional(),
        action_type: z
          .enum(['script', 'process_automation'])
          .meta({ examples: ['process_automation'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions',
    describeRoute({
      summary: 'Create an Automation Action',
      tags: ['Automation Actions'],
      description: 'Create a Script, Process Automation, or Runbook Automation action\n',
      operationId: 'createAutomationAction',
      responses: {
        '201': {
          description: 'Action information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  action: z.xor([
                    z.intersection(
                      AutomationActionsScriptActionWithTeamsSchema,
                      z.object({ action_type: z.literal('script') }),
                    ),
                    z.intersection(
                      AutomationActionsProcessAutomationJobActionWithTeamsSchema,
                      z.object({ action_type: z.literal('process_automation') }),
                    ),
                  ]),
                }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    action: {
                      action_data_reference: { script: 'java --version' },
                      action_type: 'script',
                      type: 'action',
                      creation_time: '2022-11-08T14:54:02.267989Z',
                      description: 'Restarts apache on the us-west-2-shopping-cart host',
                      id: '01DA2MLYN0J5EFC1LKWXUKDDKT',
                      modify_time: '2022-11-08T14:54:02.267989Z',
                      name: 'Restart apache',
                      only_invocable_on_unresolved_incidents: false,
                      allow_invocation_manually: true,
                      allow_invocation_from_event_orchestration: true,
                      map_to_all_services: false,
                      privileges: { permissions: ['read', 'update', 'delete', 'invoke'] },
                      services: [{ id: 'PRDRWUJ', type: 'service_reference' }],
                      teams: [{ id: 'PQ9K7I8', type: 'team_reference' }],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionPostBodySchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionPostBodySchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id',
    describeRoute({
      summary: 'Get an Automation Action',
      tags: ['Automation Actions'],
      operationId: 'getAutomationAction',
      description: 'Get an Automation Action\n',
      responses: {
        '200': {
          description: 'Action information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  action: z.xor([
                    z.intersection(
                      AutomationActionsScriptActionWithTeamsSchema,
                      z.object({ action_type: z.literal('script') }),
                    ),
                    z.intersection(
                      AutomationActionsProcessAutomationJobActionWithTeamsSchema,
                      z.object({ action_type: z.literal('process_automation') }),
                    ),
                  ]),
                }),
              ),
              examples: {
                response: {
                  value: {
                    action: {
                      action_data_reference: { script: 'java --version' },
                      action_type: 'script',
                      type: 'action',
                      creation_time: '2022-11-08T14:54:02.267989Z',
                      description: 'Restarts apache on the us-west-2-shopping-cart host',
                      id: '01DA2MLYN0J5EFC1LKWXUKDDKT',
                      modify_time: '2022-11-08T14:54:02.267989Z',
                      name: 'Restart apache',
                      only_invocable_on_unresolved_incidents: false,
                      allow_invocation_manually: true,
                      allow_invocation_from_event_orchestration: true,
                      map_to_all_services: false,
                      privileges: { permissions: ['read', 'update', 'delete', 'invoke'] },
                      services: [{ id: 'PRDRWUJ', type: 'service_reference' }],
                      teams: [{ id: 'PQ9K7I8', type: 'team_reference' }],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation_actions/actions/:id',
    describeRoute({
      summary: 'Update an Automation Action',
      tags: ['Automation Actions'],
      operationId: 'updateAutomationAction',
      description: 'Updates an Automation Action\n',
      responses: {
        '200': {
          description: 'Action information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  action: z.xor([
                    z.intersection(
                      AutomationActionsScriptActionWithTeamsSchema,
                      z.object({ action_type: z.literal('script') }),
                    ),
                    z.intersection(
                      AutomationActionsProcessAutomationJobActionWithTeamsSchema,
                      z.object({ action_type: z.literal('process_automation') }),
                    ),
                  ]),
                }),
              ),
              examples: {
                response: {
                  value: {
                    action: {
                      action_data_reference: { script: 'java --version' },
                      action_type: 'script',
                      type: 'action',
                      creation_time: '2022-11-08T14:54:02.267989Z',
                      description: 'Restarts apache on the us-west-2-shopping-cart host',
                      id: '01DA2MLYN0J5EFC1LKWXUKDDKT',
                      modify_time: '2022-11-08T14:54:02.267989Z',
                      name: 'Restart apache',
                      only_invocable_on_unresolved_incidents: false,
                      allow_invocation_manually: true,
                      allow_invocation_from_event_orchestration: true,
                      map_to_all_services: false,
                      privileges: { permissions: ['read', 'update', 'delete', 'invoke'] },
                      services: [{ id: 'PRDRWUJ', type: 'service_reference' }],
                      teams: [{ id: 'PQ9K7I8', type: 'team_reference' }],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionPutBodySchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionPutBodySchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/actions/:id',
    describeRoute({
      summary: 'Delete an Automation Action',
      tags: ['Automation Actions'],
      operationId: 'deleteAutomationAction',
      description: 'Delete an Automation Action\n',
      responses: {
        '204': { description: 'Deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions/:id/invocations',
    describeRoute({
      summary: 'Create an Invocation',
      tags: ['Automation Actions'],
      description: 'Invokes an Action\n',
      operationId: 'createAutomationActionInvocation',
      responses: {
        '201': {
          description: 'Created invocation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  invocation: z.intersection(AutomationActionsInvocationSchema, z.object({})),
                }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    invocation: {
                      id: '01DBYD4A25RCXAXQDC9ZX0678V',
                      type: 'invocation',
                      action_snapshot: {
                        name: 'Restart apache',
                        action_type: 'script',
                        action_data_reference: {
                          script: 'print(\\Hello from a Python script!\\)',
                          invocation_command: '/usr/local/bin/python3',
                        },
                      },
                      runner_id: '01COQFFNVWIONSLY8C66YTU2O5',
                      timing: [{ timestamp: '2022-11-08T22:57:14.756Z', state: 'sent' }],
                      duration: 23,
                      state: 'sent',
                      action_id: '01DAW70HK24JZORNE0P9C2V1L9',
                      metadata: {
                        agent: { id: 'PT4KHLK', type: 'user_reference' },
                        incident: { id: 'Q2LAR4ADCXC8IB', type: 'incident_reference' },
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
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        invocation: z.object({
          metadata: z.object({ incident_id: z.string(), alert_id: z.string().exactOptional() }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/services',
    describeRoute({
      summary: 'Get all service references associated with an Automation Action',
      tags: ['Automation Actions'],
      operationId: 'getAutomationActionsActionServiceAssociations',
      description: 'Gets all service references associated with an Automation Action',
      responses: {
        '200': {
          description: 'An array of service references',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ services: z.array(ServiceReferenceSchema).exactOptional() }),
              ),
              examples: {
                response: { value: { services: [{ id: 'PQ9K7I8', type: 'service_reference' }] } },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions/:id/services',
    describeRoute({
      summary: 'Associate an Automation Action with a service',
      tags: ['Automation Actions'],
      operationId: 'createAutomationActionServiceAssocation',
      description: 'Associate an Automation Action with a service\n',
      responses: {
        '201': {
          description: 'The action-service association was created',
          content: {
            'application/json': {
              schema: resolver(z.object({ service: ServiceReferenceSchema })),
              examples: {
                response: { value: { service: { id: 'PRDRWUJ', type: 'service_reference' } } },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator('json', z.object({ service: ServiceReferenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/services/:service_id',
    describeRoute({
      summary: 'Get the details of an Automation Action / service relation',
      tags: ['Automation Actions'],
      operationId: 'getAutomationActionsActionServiceAssociation',
      description: 'Gets the details of a Automation Action / service relation',
      responses: {
        '200': {
          description: 'Service reference',
          content: {
            'application/json': {
              schema: resolver(z.object({ service: ServiceReferenceSchema.exactOptional() })),
              examples: {
                response: { value: { service: { id: 'PQ9K7I8', type: 'service_reference' } } },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string(), service_id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/actions/:id/services/:service_id',
    describeRoute({
      summary: 'Disassociate an Automation Action from a service',
      tags: ['Automation Actions'],
      operationId: 'deleteAutomationActionServiceAssociation',
      description: 'Disassociate an Automation Action from a service\n',
      responses: {
        '204': { description: 'Ok.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string(), service_id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/teams',
    describeRoute({
      summary: 'Get all team references associated with an Automation Action',
      tags: ['Automation Actions'],
      operationId: 'getAutomationActionsActionTeamAssociations',
      description: 'Gets all team references associated with an Automation Action',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ teams: z.array(TeamReferenceSchema).exactOptional() })),
              examples: {
                response: { value: { teams: [{ id: 'PQ9K7I8', type: 'team_reference' }] } },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions/:id/teams',
    describeRoute({
      summary: 'Associate an Automation Action with a team',
      tags: ['Automation Actions'],
      operationId: 'createAutomationActionTeamAssociation',
      description: 'Associate an Automation Action with a team\n',
      responses: {
        '201': {
          description: 'The action-team association was created',
          content: {
            'application/json': {
              schema: resolver(z.object({ team: TeamReferenceSchema })),
              examples: {
                response: { value: { team: { id: 'PQ9K7I8', type: 'team_reference' } } },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator('json', z.object({ team: TeamReferenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/teams/:team_id',
    describeRoute({
      summary: 'Get the details of an Automation Action / team relation',
      tags: ['Automation Actions'],
      operationId: 'getAutomationActionsActionTeamAssociation',
      description: 'Gets the details of an Automation Action / team relation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ team: TeamReferenceSchema.exactOptional() })),
              examples: {
                response: { value: { team: { id: 'PQ9K7I8', type: 'team_reference' } } },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string(), team_id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/actions/:id/teams/:team_id',
    describeRoute({
      summary: 'Disassociate an Automation Action from a team',
      tags: ['Automation Actions'],
      operationId: 'deleteAutomationActionTeamAssociation',
      description: 'Disassociate an Automation Action from a team\n',
      responses: {
        '204': { description: 'Ok.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string(), team_id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/invocations',
    describeRoute({
      summary: 'List Invocations',
      tags: ['Automation Actions'],
      description: 'List Invocations\n',
      operationId: 'listAutomationActionInvocations',
      responses: {
        '200': {
          description: 'Invocations matching the criteria',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  invocations: z
                    .array(AutomationActionsInvocationSchema)
                    .meta({
                      description:
                        'List of invocations sorted by creation_time in reverse chronological order (newest invocations first). At most 25 invocations are returned.',
                    }),
                }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    invocations: [
                      {
                        id: '01DBYD4A25RCXAXQDC9ZX0678V',
                        type: 'invocation',
                        action_id: '01DAW70HK24JZORNE0P9C2V1L9',
                        action_snapshot: {
                          name: 'Restart Apache',
                          action_type: 'process_automation',
                          action_data_reference: {
                            process_automation_job_arguments: 'prod-datapipe',
                            process_automation_node_filter: 'mynode1 !nodename: mynode2',
                            process_automation_job_id: '79c199bba1aff6e519f198457f5ec0fc',
                          },
                        },
                        duration: 5,
                        metadata: {
                          agent: { id: 'PRJ94S1', type: 'user_reference' },
                          incident: { id: 'Q2LAR4ADCXC8IB', type: 'incident_reference' },
                        },
                        runner_id: '01COQFFNVWIONSLY8C66YTU2O5',
                        state: 'completed',
                        timing: [
                          { creation_timestamp: '2022-11-08T06:30:05.018949Z', state: 'created' },
                          { creation_timestamp: '2022-11-08T06:30:10.069000Z', state: 'running' },
                          { creation_timestamp: '2022-11-08T06:30:10.083000Z', state: 'completed' },
                          { creation_timestamp: '2022-11-08T06:30:10.066000Z', state: 'queued' },
                        ],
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
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        invocation_state: z
          .enum([
            'prepared',
            'created',
            'sent',
            'queued',
            'running',
            'aborted',
            'completed',
            'error',
            'unknown',
          ])
          .meta({
            description:
              'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
            examples: ['sent'],
          })
          .exactOptional(),
        not_invocation_state: AutomationActionsInvocationStateSchemaParamsSchema.exactOptional(),
        incident_id: z
          .string()
          .meta({ examples: ['Q2LAR4ADCXC8IB'] })
          .exactOptional(),
        action_id: z
          .string()
          .meta({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/invocations/:id',
    describeRoute({
      summary: 'Get an Invocation',
      tags: ['Automation Actions'],
      operationId: 'getAutomationActionsInvocation',
      description: 'Get an Automation Action Invocation\n',
      responses: {
        '200': {
          description: 'Invocation information',
          content: {
            'application/json': {
              schema: resolver(z.object({ invocation: AutomationActionsInvocationSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    invocation: {
                      id: '01DBYD4A25RCXAXQDC9ZX0678V',
                      type: 'invocation',
                      action_id: '01DAW70HK24JZORNE0P9C2V1L9',
                      action_snapshot: {
                        name: 'Restart Apache',
                        action_type: 'process_automation',
                        action_data_reference: {
                          process_automation_job_arguments: 'prod-datapipe',
                          process_automation_node_filter: 'mynode1 !nodename: mynode2',
                          process_automation_job_id: '79c199bba1aff6e519f198457f5ec0fc',
                        },
                      },
                      duration: 5,
                      metadata: {
                        agent: { id: 'PRJ94S1', type: 'user_reference' },
                        incident: { id: 'Q2LAR4ADCXC8IB', type: 'incident_reference' },
                      },
                      runner_id: '01COQFFNVWIONSLY8C66YTU2O5',
                      state: 'completed',
                      timing: [
                        { creation_timestamp: '2022-11-08T06:30:05.018949Z', state: 'created' },
                        { creation_timestamp: '2022-11-08T06:30:10.069000Z', state: 'running' },
                        { creation_timestamp: '2022-11-08T06:30:10.083000Z', state: 'completed' },
                        { creation_timestamp: '2022-11-08T06:30:10.066000Z', state: 'queued' },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners',
    describeRoute({
      summary: 'List Automation Action runners',
      tags: ['Automation Actions'],
      operationId: 'getAutomationActionsRunners',
      description:
        'Lists Automation Action runners matching provided query params.\nThe returned records are sorted by runner name in alphabetical order.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n',
      responses: {
        '200': {
          description: 'Runners matching the criteria.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({ runners: z.array(AutomationActionsRunnerSchema).exactOptional() }),
                    z.object({
                      privileges: AutomationActionsUserPermissionsSchema.exactOptional(),
                    }),
                  ),
                  CursorPaginationSchema,
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    runners: [
                      {
                        id: '01DACKMP6Q3Y5YG51ENA26CX2I',
                        name: 'us-west-2 prod runbook runner',
                        description: 'us-west-2 prod runbook runner provisioned by SRE',
                        creation_time: '2022-10-21T19:42:52.127369Z',
                        type: 'runner',
                        runner_type: 'runbook',
                        runbook_base_uri: 'acme.prod',
                        status: 'Configured',
                        teams: [{ id: 'PQ9K7I8', type: 'team_reference' }],
                        privileges: { permissions: ['read', 'update', 'delete'] },
                      },
                      {
                        id: '01DA2MLYN0J5EFC1LKWXUKDDKT',
                        name: 'us-west-2 prod sidecar runner',
                        description: 'us-west-2 prod sidecar runner provisioned by SRE',
                        creation_time: '2022-10-21T19:42:52.127369Z',
                        type: 'runner',
                        runner_type: 'sidecar',
                        status: 'Configured',
                        privileges: { permissions: ['read', 'update'] },
                      },
                    ],
                    privileges: { permissions: ['create'] },
                    limit: 2,
                    next_cursor:
                      'eyJjMiI6IjAxREEyTUxZTjBKNUVGQzFMS1dYVUtEREtUIiwiYzEiOiJSQkEgU2hhcmVkIFN0YWdpbmcgSW5zdGFuY2UifQ==',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('associated_actions').meta({ examples: ['associated_actions'] }))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/runners',
    describeRoute({
      summary: 'Create an Automation Action runner.',
      tags: ['Automation Actions'],
      description: 'Create a Process Automation or a Runbook Automation runner.\n',
      operationId: 'createAutomationActionsRunner',
      responses: {
        '201': {
          description: 'Runner information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  runner: z.intersection(
                    AutomationActionsRunnerSchema,
                    z.object({
                      secret: z
                        .string()
                        .meta({
                          description: 'Secret used for authentication of sidecar runner_types',
                        })
                        .exactOptional(),
                    }),
                  ),
                }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    runner: {
                      id: '01DA2MLYN0J5EFC1LKWXUKDDKT',
                      name: 'us-west-2 prod sidecar runner',
                      summary: 'us-west-2 prod sidecar runner',
                      type: 'runner',
                      description: 'us-west-2 prod sidecar runner provisioned by SRE',
                      creation_time: '2022-10-21T19:42:52.127369Z',
                      runner_type: 'sidecar',
                      status: 'Configured',
                      secret: '01DAZ9ZJ97OE23JUI6WH9XN7BK',
                      teams: [{ id: 'PQ9K7I8', type: 'team_reference' }],
                      privileges: { permissions: ['read', 'update'] },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        runner: z.xor([
          z.intersection(
            AutomationActionsRunnerSidecarPostBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerSidecarPostBody') }),
          ),
          z.intersection(
            AutomationActionsRunnerRunbookPostBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerRunbookPostBody') }),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners/:id',
    describeRoute({
      summary: 'Get an Automation Action runner',
      tags: ['Automation Actions'],
      operationId: 'getAutomationActionsRunner',
      description: 'Get an Automation Action runner\n',
      responses: {
        '200': {
          description: 'Runner information',
          content: {
            'application/json': {
              schema: resolver(z.object({ runner: AutomationActionsRunnerSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    runner: {
                      id: '01DA2MLYN0J5EFC1LKWXUKDDKT',
                      name: 'us-west-2 prod sidecar runner',
                      summary: 'us-west-2 prod sidecar runner',
                      type: 'runner',
                      description: 'us-west-2 prod sidecar runner provisioned by SRE',
                      creation_time: '2022-10-21T19:42:52.127369Z',
                      runner_type: 'sidecar',
                      status: 'Configured',
                      teams: [{ id: 'PQ9K7I8', type: 'team_reference' }],
                      privileges: { permissions: ['read', 'update'] },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation_actions/runners/:id',
    describeRoute({
      summary: 'Update an Automation Action runner',
      tags: ['Automation Actions'],
      operationId: 'updateAutomationActionsRunner',
      description: 'Update an Automation Action runner\n',
      responses: {
        '200': {
          description: 'Runner information',
          content: {
            'application/json': {
              schema: resolver(z.object({ runner: AutomationActionsRunnerSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    runner: {
                      id: '01DA2MLYN0J5EFC1LKWXUKDDKT',
                      name: 'us-west-2 prod sidecar runner',
                      summary: 'us-west-2 prod sidecar runner',
                      type: 'runner',
                      description: 'us-west-2 prod sidecar runner provisioned by SRE',
                      creation_time: '2022-10-21T19:42:52.127369Z',
                      runner_type: 'sidecar',
                      status: 'Configured',
                      teams: [{ id: 'PQ9K7I8', type: 'team_reference' }],
                      privileges: { permissions: ['read', 'update'] },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        runner: z.xor([
          z.intersection(
            AutomationActionsRunnerSidecarBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerSidecarBody') }),
          ),
          z.intersection(
            AutomationActionsRunnerRunbookBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerRunbookBody') }),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/runners/:id',
    describeRoute({
      summary: 'Delete an Automation Action runner',
      tags: ['Automation Actions'],
      operationId: 'deleteAutomationActionsRunner',
      description: 'Delete an Automation Action runner\n',
      responses: {
        '204': { description: 'Deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners/:id/teams',
    describeRoute({
      summary: 'Get all team references associated with a runner',
      tags: ['Automation Actions'],
      operationId: 'getAutomationActionsRunnerTeamAssociations',
      description: 'Gets all team references associated with a runner',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ teams: z.array(TeamReferenceSchema).exactOptional() })),
              examples: {
                response: { value: { teams: [{ id: 'PQ9K7I8', type: 'team_reference' }] } },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/runners/:id/teams',
    describeRoute({
      summary: 'Associate a runner with a team',
      tags: ['Automation Actions'],
      operationId: 'createAutomationActionsRunnerTeamAssociation',
      description: 'Associate a runner with a team\n',
      responses: {
        '201': {
          description: 'The runner-team association that was created.',
          content: {
            'application/json': {
              schema: resolver(z.object({ team: TeamReferenceSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: { team: { id: 'PQ9K7I8', type: 'team_reference' } },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator('json', z.object({ team: TeamReferenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners/:id/teams/:team_id',
    describeRoute({
      summary: 'Get the details of a runner / team relation',
      tags: ['Automation Actions'],
      operationId: 'getAutomationActionsRunnerTeamAssociation',
      description: 'Gets the details of a runner / team relation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ team: TeamReferenceSchema.exactOptional() })),
              examples: {
                response: { value: { team: { id: 'PQ9K7I8', type: 'team_reference' } } },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string(), team_id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/runners/:id/teams/:team_id',
    describeRoute({
      summary: 'Disassociate a runner from a team',
      tags: ['Automation Actions'],
      operationId: 'deleteAutomationActionsRunnerTeamAssociation',
      description: 'Disassociates a runner from a team\n',
      responses: {
        '204': { description: 'Ok.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string(), team_id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
