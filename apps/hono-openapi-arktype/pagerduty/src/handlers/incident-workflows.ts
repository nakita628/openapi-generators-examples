import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  CursorPaginationSchema,
  IncidentWorkflowSchema,
  IncidentWorkflowActionSchema,
  IncidentWorkflowInstanceSchema,
  IncidentWorkflowTriggerSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const incidentWorkflowsHandler = new Hono()
  .get(
    '/incident_workflows',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'listIncidentWorkflows',
      description:
        'List existing Incident Workflows.\n\nThis is the best method to use to list all Incident Workflows in your account. If your use case requires listing Incident Workflows associated with a particular Service, you can use the "List Triggers" method to find Incident Workflows configured to start for Incidents in a given Service.\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.read`\n',
      summary: 'List Incident Workflows',
      responses: {
        '200': {
          description: 'A paginated array of Incident Workflows.',
          content: {
            'application/json': {
              schema: resolver(
                type(PaginationSchema).and(
                  type({ incident_workflows: type(IncidentWorkflowSchema).array() }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_workflows: [
                      {
                        id: 'PSFEVL7',
                        name: 'Example Incident Workflow',
                        description: 'This Incident Workflow is an example',
                        type: 'incident_workflow',
                        created_at: '2022-12-13T19:55:01.171Z',
                        self: 'https://api.pagerduty.com/incident_workflows/PSFEVL7',
                        html_url:
                          'https://pdt-flex-actions.pagerduty.com/flex-workflows/workflows/PSFEVL7',
                      },
                    ],
                    limit: 1,
                    offset: 0,
                    more: true,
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
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': 'string',
        'include[]?': "'steps' | 'team'",
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'postIncidentWorkflow',
      description:
        'Create a new Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
      summary: 'Create an Incident Workflow',
      responses: {
        '201': {
          description: 'The new Incident Workflow',
          content: {
            'application/json': {
              schema: resolver(type({ incident_workflow: IncidentWorkflowSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_workflow: {
                      id: 'PSFEVL7',
                      name: 'Example Incident Workflow',
                      description: 'This Incident Workflow is an example',
                      type: 'incident_workflow',
                      created_at: '2022-12-13T19:55:01.171Z',
                      self: 'https://api.pagerduty.com/incident_workflows/PSFEVL7',
                      html_url:
                        'https://pdt-flex-actions.pagerduty.com/flex-workflows/workflows/PSFEVL7',
                      steps: [
                        {
                          id: 'P4RG7YW',
                          type: 'step',
                          name: 'Send Status Update',
                          description: 'Posts a status update to a given incident',
                          action_configuration: {
                            action_id: 'pagerduty.com:incident-workflows:send-status-update:1',
                            description: 'Posts a status update to a given incident',
                            inputs: [
                              {
                                name: 'Message',
                                parameter_type: 'text',
                                value: 'Example status message sent on {{current_date}}',
                              },
                            ],
                            outputs: [
                              { name: 'Result', reference_name: 'result', parameter_type: 'text' },
                              {
                                name: 'Result Summary',
                                reference_name: 'result-summary',
                                parameter_type: 'text',
                              },
                              { name: 'Error', reference_name: 'error', parameter_type: 'text' },
                            ],
                          },
                        },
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator('json', type({ incident_workflow: IncidentWorkflowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/:id',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'getIncidentWorkflow',
      description:
        'Get an existing Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.read`\n',
      summary: 'Get an Incident Workflow',
      responses: {
        '201': {
          description: 'The Incident Workflow',
          content: {
            'application/json': {
              schema: resolver(type({ incident_workflow: IncidentWorkflowSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_workflow: {
                      id: 'PSFEVL7',
                      name: 'Example Incident Workflow',
                      description: 'This Incident Workflow is an example',
                      type: 'incident_workflow',
                      created_at: '2022-12-13T19:55:01.171Z',
                      self: 'https://api.pagerduty.com/incident_workflows/PSFEVL7',
                      html_url:
                        'https://pdt-flex-actions.pagerduty.com/flex-workflows/workflows/PSFEVL7',
                      steps: [
                        {
                          id: 'P4RG7YW',
                          type: 'step',
                          name: 'Send Status Update',
                          description: 'Posts a status update to a given incident',
                          action_configuration: {
                            action_id: 'pagerduty.com:incident-workflows:send-status-update:1',
                            description: 'Posts a status update to a given incident',
                            inputs: [
                              {
                                name: 'Message',
                                parameter_type: 'text',
                                value: 'Example status message sent on {{current_date}}',
                              },
                            ],
                            outputs: [
                              { name: 'Result', reference_name: 'result', parameter_type: 'text' },
                              {
                                name: 'Result Summary',
                                reference_name: 'result-summary',
                                parameter_type: 'text',
                              },
                              { name: 'Error', reference_name: 'error', parameter_type: 'text' },
                            ],
                          },
                        },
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
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incident_workflows/:id',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'putIncidentWorkflow',
      description:
        'Update an Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
      summary: 'Update an Incident Workflow',
      responses: {
        '200': {
          description: 'The changed Incident Workflow',
          content: {
            'application/json': {
              schema: resolver(type({ incident_workflow: IncidentWorkflowSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_workflow: {
                      id: 'PSFEVL7',
                      name: 'Example Incident Workflow',
                      description: 'This Incident Workflow is an example',
                      type: 'incident_workflow',
                      created_at: '2022-12-13T19:55:01.171Z',
                      self: 'https://api.pagerduty.com/incident_workflows/PSFEVL7',
                      html_url:
                        'https://pdt-flex-actions.pagerduty.com/flex-workflows/workflows/PSFEVL7',
                      steps: [
                        {
                          id: 'P4RG7YW',
                          type: 'step',
                          name: 'Send Status Update',
                          description: 'Posts a status update to a given incident',
                          action_configuration: {
                            action_id: 'pagerduty.com:incident-workflows:send-status-update:1',
                            description: 'Posts a status update to a given incident',
                            inputs: [
                              {
                                name: 'Message',
                                parameter_type: 'text',
                                value: 'Example status message sent on {{current_date}}',
                              },
                            ],
                            outputs: [
                              { name: 'Result', reference_name: 'result', parameter_type: 'text' },
                              {
                                name: 'Result Summary',
                                reference_name: 'result-summary',
                                parameter_type: 'text',
                              },
                              { name: 'Error', reference_name: 'error', parameter_type: 'text' },
                            ],
                          },
                        },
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
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator('json', type({ incident_workflow: IncidentWorkflowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/:id',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'deleteIncidentWorkflow',
      description:
        'Delete an existing Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
      summary: 'Delete an Incident Workflow',
      responses: {
        '200': { description: 'The Incident Workflow was deleted successfully' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/:id/instances',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'createIncidentWorkflowInstance',
      description:
        'Start an Instance of an Incident Workflow. Sometimes referred to as "triggering a workflow on an incident."\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows:instances.write`\n',
      summary: 'Start an Incident Workflow Instance',
      responses: {
        '201': {
          description: 'The Incident Workflow Instance',
          content: {
            'application/json': {
              schema: resolver(
                type({ incident_workflow_instance: IncidentWorkflowInstanceSchema }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    incident_workflow_instance: {
                      id: 'P3SNKQS',
                      type: 'incident_workflow_instance',
                      incident: {
                        id: 'Q1R2DLCB21K7NP',
                        type: 'incident_reference',
                        summary: '[#1234] The server is on fire.',
                        self: 'https://api.pagerduty.com/incidents/PT4KHLK',
                        html_url: 'https://subdomain.pagerduty.com/incidents/PT4KHLK',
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
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator(
      'json',
      type({
        incident_workflow_instance: type({
          'id?': type('string').describe(
            'An identifier to help differentiate between workflow executions.',
          ),
          'incident?': type({ id: 'string', 'type?': "'incident_reference'" }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/actions',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'listIncidentWorkflowActions',
      description:
        'List Incident Workflow Actions\n\nScoped OAuth requires: `incident_workflows.read`\n',
      summary: 'List Actions',
      responses: {
        '200': {
          description: 'A paginated array of Incident Workflow Actions',
          content: {
            'application/json': {
              schema: resolver(
                type(CursorPaginationSchema).and(
                  type({
                    'more?': type('boolean').describe(
                      'Indicates if there are additional records to return',
                    ),
                    'actions?': type(IncidentWorkflowActionSchema).array(),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    actions: [
                      {
                        type: 'action',
                        id: 'pagerduty.com:test:sample-action:1',
                        domain_name: 'pagerduty.com',
                        package_name: 'test',
                        function_name: 'sample-action',
                        version: 1,
                        name: 'Test: Sample Action',
                        description: 'A fake Action for documentation purposes',
                        action_type: 'integration',
                        action_tier: 'premium-action',
                        tags: [],
                        metadata: '{}',
                        search_keywords: [],
                        inputs: [
                          {
                            name: 'Text Input',
                            description: 'A text input',
                            type: 'text',
                            default_value: 'some text',
                            is_required: true,
                            is_hidden: false,
                            advanced: false,
                            metadata: '{}',
                            connection_type_id: '',
                          },
                          {
                            name: 'Int Input',
                            description: 'An integer input',
                            type: 'integer',
                            default_value: '1234',
                            is_required: false,
                            is_hidden: false,
                            advanced: false,
                            metadata: '{}',
                            connection_type_id: '',
                          },
                        ],
                        outputs: [
                          { name: 'Text Output', description: 'A text output', type: 'text' },
                        ],
                        created_at: '2022-12-08T22:14:16.965Z',
                        created_by_user_id: 'PNBURS9',
                      },
                    ],
                    limit: 1,
                    next_cursor: 'N2E3YzkzNjMtYzBkMC00NjFmLTg1OTEtMGZjMjcwODUzODNl',
                    more: true,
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
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'keyword?': 'string',
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/actions/:id',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'getIncidentWorkflowAction',
      description:
        'Get an Incident Workflow Action\n\nScoped OAuth requires: `incident_workflows.read`\n',
      summary: 'Get an Action',
      responses: {
        '200': {
          description: 'An Incident Workflow Action',
          content: {
            'application/json': {
              schema: resolver(type({ 'action?': IncidentWorkflowActionSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    action: {
                      type: 'action',
                      id: 'pagerduty.com:test:sample-action:1',
                      domain_name: 'pagerduty.com',
                      package_name: 'test',
                      function_name: 'sample-action',
                      version: 1,
                      name: 'Test: Sample Action',
                      description: 'A fake Action for documentation purposes',
                      action_type: 'integration',
                      action_tier: 'premium-action',
                      tags: [],
                      metadata: '{}',
                      search_keywords: [],
                      inputs: [
                        {
                          name: 'Text Input',
                          description: 'A text input',
                          type: 'text',
                          default_value: 'some text',
                          is_required: true,
                          is_hidden: false,
                          advanced: false,
                          metadata: '{}',
                          connection_type_id: '',
                        },
                        {
                          name: 'Int Input',
                          description: 'An integer input',
                          type: 'integer',
                          default_value: '1234',
                          is_required: false,
                          is_hidden: false,
                          advanced: false,
                          metadata: '{}',
                          connection_type_id: '',
                        },
                      ],
                      outputs: [
                        { name: 'Text Output', description: 'A text output', type: 'text' },
                      ],
                      created_at: '2022-12-08T22:14:16.965Z',
                      created_by_user_id: 'PNBURS9',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/triggers',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'listIncidentWorkflowTriggers',
      description:
        'List existing Incident Workflow Triggers\n\nScoped OAuth requires: `incident_workflows.read`\n',
      summary: 'List Triggers',
      responses: {
        '200': {
          description: 'A paginated array of Incident Workflow Triggers',
          content: {
            'application/json': {
              schema: resolver(
                type(CursorPaginationSchema).and(
                  type({
                    'more?': type('boolean').describe(
                      'Indicates if there are additional records to return',
                    ),
                    'triggers?': type(IncidentWorkflowTriggerSchema).array(),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    triggers: [
                      {
                        id: '4ad696eb-bb48-422a-8bd0-6efad6befa29',
                        type: 'workflow_trigger',
                        trigger_type_name: 'Conditional Trigger',
                        trigger_type: 'conditional',
                        condition: "incident.priority matches 'P1'",
                        trigger_url:
                          'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29/start',
                        self: 'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29',
                        workflow_id: 'PSFEVL7',
                        workflow_name: 'Example Incident Workflow',
                        is_subscribed_to_all_services: true,
                        services: [],
                        workflow: {
                          id: 'PSFEVL7',
                          name: 'Example Incident Workflow',
                          description: 'This Incident Workflow is an example',
                          type: 'incident_workflow',
                          created_at: '2022-12-13T19:55:01.171Z',
                          self: 'https://api.pagerduty.com/incident_workflows/PSFEVL7',
                          html_url:
                            'https://pdt-flex-actions.pagerduty.com/flex-workflows/workflows/PSFEVL7',
                        },
                        permissions: { restricted: false },
                      },
                    ],
                    limit: 1,
                    next_cursor: 'N2E3YzkzNjMtYzBkMC00NjFmLTg1OTEtMGZjMjcwODUzODNl',
                    more: true,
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
      },
    }),
    validator(
      'query',
      type({
        'workflow_id?': 'string',
        'incident_id?': 'string',
        'service_id?': 'string',
        'trigger_type?': "'manual' | 'conditional' | 'incident_type'",
        'workflow_name_contains?': 'string',
        'is_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?':
          "'workflow_id' | 'workflow_id asc' | 'workflow_id desc' | 'workflow_name' | 'workflow_name asc' | 'workflow_name desc'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/triggers',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'createIncidentWorkflowTrigger',
      description:
        'Create new Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      summary: 'Create a Trigger',
      responses: {
        '201': {
          description: 'The newly created Incident Workflow Trigger',
          content: {
            'application/json': {
              schema: resolver(type({ trigger: IncidentWorkflowTriggerSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    trigger: {
                      id: '4ad696eb-bb48-422a-8bd0-6efad6befa29',
                      type: 'workflow_trigger',
                      trigger_type_name: 'Conditional Trigger',
                      trigger_type: 'conditional',
                      condition: "incident.priority matches 'P1'",
                      trigger_url:
                        'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29/start',
                      self: 'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29',
                      workflow_id: 'PSFEVL7',
                      workflow_name: 'Example Incident Workflow',
                      is_subscribed_to_all_services: false,
                      services: [
                        {
                          id: 'PIJ90N7',
                          summary: 'My Application Service',
                          type: 'service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://pdt-circular.pagerduty.com/service-directory/P0544JX',
                        },
                      ],
                      workflow: {
                        id: 'PSFEVL7',
                        name: 'Example Incident Workflow',
                        description: 'This Incident Workflow is an example',
                        type: 'incident_workflow',
                        created_at: '2022-12-13T19:55:01.171Z',
                        self: 'https://api.pagerduty.com/incident_workflows/PSFEVL7',
                        html_url: 'https://mydomain.pagerduty.com/flex-workflows/workflows/PSFEVL7',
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
      },
    }),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator(
      'json',
      type({
        trigger: type('unknown').and(
          type({
            'type?': "'workflow_trigger'",
            'trigger_type?': "'conditional' | 'manual' | 'incident_type'",
            'condition?': type('string').describe(
              'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
            ),
            'trigger_url?': 'string.url',
            'incident_types?': type('string[]').describe(
              'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
            ),
            'workflow?': type({ 'id?': 'string' }).describe(
              'Workflow to start when this trigger is invoked',
            ),
            'services?': type(type({ 'id?': 'string' }))
              .array()
              .describe(
                'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              ),
            'is_subscribed_to_all_services?': type('boolean').describe(
              'Indicates that the Trigger should be associated with All Services',
            ),
            'permissions?': type({
              'restricted?': type('boolean').describe(
                'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
              ),
              'team_id?': type('string').describe(
                'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
              ),
            }).describe(
              'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
            ),
            'is_disabled?': type('boolean').describe(
              'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/triggers/:id',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'getIncidentWorkflowTrigger',
      description:
        'Retrieve an existing Incident Workflows Trigger\n\nScoped OAuth requires: `incident_workflows.read`\n',
      summary: 'Get a Trigger',
      responses: {
        '200': {
          description: 'The Incident Workflows Trigger',
          content: {
            'application/json': {
              schema: resolver(type({ 'trigger?': IncidentWorkflowTriggerSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    trigger: {
                      id: '4ad696eb-bb48-422a-8bd0-6efad6befa29',
                      type: 'workflow_trigger',
                      trigger_type_name: 'Manual Trigger',
                      trigger_type: 'manual',
                      trigger_url:
                        'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29/start',
                      self: 'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29',
                      workflow_id: 'PSFEVL7',
                      workflow_name: 'Example Incident Workflow',
                      is_subscribed_to_all_services: true,
                      services: [],
                      workflow: {
                        id: 'PSFEVL7',
                        name: 'Example Incident Workflow',
                        description: 'This Incident Workflow is an example',
                        type: 'incident_workflow',
                        created_at: '2022-12-13T19:55:01.171Z',
                        self: 'https://api.pagerduty.com/incident_workflows/PSFEVL7',
                        html_url:
                          'https://pdt-flex-actions.pagerduty.com/flex-workflows/workflows/PSFEVL7',
                      },
                      permissions: { restricted: true, team_id: 'PUOEV7R' },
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incident_workflows/triggers/:id',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'updateIncidentWorkflowTrigger',
      description:
        'Update an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      summary: 'Update a Trigger',
      responses: {
        '200': {
          description: 'The updated Incident Workflow Trigger',
          content: {
            'application/json': {
              schema: resolver(type({ trigger: IncidentWorkflowTriggerSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    trigger: {
                      id: '4ad696eb-bb48-422a-8bd0-6efad6befa29',
                      type: 'workflow_trigger',
                      trigger_type_name: 'Conditional Trigger',
                      trigger_type: 'conditional',
                      condition: "incident.priority matches 'P1'",
                      trigger_url:
                        'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29/start',
                      self: 'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29',
                      workflow_id: 'PSFEVL7',
                      workflow_name: 'Example Incident Workflow',
                      is_subscribed_to_all_services: false,
                      services: [
                        {
                          id: 'PIJ90N7',
                          summary: 'My Application Service',
                          type: 'service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://pdt-circular.pagerduty.com/service-directory/P0544JX',
                        },
                      ],
                      workflow: {
                        id: 'PSFEVL7',
                        name: 'Example Incident Workflow',
                        description: 'This Incident Workflow is an example',
                        type: 'incident_workflow',
                        created_at: '2022-12-13T19:55:01.171Z',
                        self: 'https://api.pagerduty.com/incident_workflows/PSFEVL7',
                        html_url: 'https://mydomain.pagerduty.com/flex-workflows/workflows/PSFEVL7',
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
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator(
      'json',
      type({
        trigger: type('unknown').and(
          type({
            'type?': "'workflow_trigger'",
            'trigger_type_name?': type('string').describe(
              'Human readable name for the trigger type',
            ),
            'condition?': type('string').describe(
              'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
            ),
            'services?': type(type({ 'id?': 'string' }))
              .array()
              .describe(
                'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              ),
            'is_subscribed_to_all_services?': type('boolean').describe(
              'Indicates that the Trigger should be associated with All Services',
            ),
            'permissions?': type({
              'restricted?': type('boolean').describe(
                'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
              ),
              'team_id?': type('string').describe(
                'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
              ),
            }).describe(
              'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
            ),
            'is_disabled?': type('boolean').describe(
              'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
            ),
            'incident_types?': type('string[]').describe(
              'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/triggers/:id',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'deleteIncidentWorkflowTrigger',
      description:
        'Delete an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      summary: 'Delete a Trigger',
      responses: {
        '204': { description: 'The Incident Workflow Trigger was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/triggers/:id/services',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'associateServiceToIncidentWorkflowTrigger',
      description:
        'Associate a Service with an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      summary: 'Associate a Trigger and Service',
      responses: {
        '201': {
          description: 'The updated Incident Workflow Trigger',
          content: {
            'application/json': {
              schema: resolver(type({ trigger: IncidentWorkflowTriggerSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    trigger: {
                      id: '4ad696eb-bb48-422a-8bd0-6efad6befa29',
                      type: 'workflow_trigger',
                      trigger_type_name: 'Conditional Trigger',
                      trigger_type: 'conditional',
                      condition: "incident.priority matches 'P1'",
                      trigger_url:
                        'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29/start',
                      self: 'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29',
                      workflow_id: 'PSFEVL7',
                      workflow_name: 'Example Incident Workflow',
                      is_subscribed_to_all_services: false,
                      services: [
                        {
                          id: 'PIJ90N7',
                          summary: 'My Application Service',
                          type: 'service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://pdt-circular.pagerduty.com/service-directory/P0544JX',
                        },
                      ],
                      workflow: {
                        id: 'PSFEVL7',
                        name: 'Example Incident Workflow',
                        description: 'This Incident Workflow is an example',
                        type: 'incident_workflow',
                        created_at: '2022-12-13T19:55:01.171Z',
                        self: 'https://api.pagerduty.com/incident_workflows/PSFEVL7',
                        html_url: 'https://mydomain.pagerduty.com/flex-workflows/workflows/PSFEVL7',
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
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator('json', type({ service: type({ 'id?': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/triggers/:trigger_id/services/:service_id',
    describeRoute({
      tags: ['Incident Workflows'],
      operationId: 'deleteServiceFromIncidentWorkflowTrigger',
      description:
        'Remove a an existing Service from an Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      summary: 'Dissociate a Trigger and Service',
      responses: {
        '201': {
          description: 'The updated Incident Workflow Trigger',
          content: {
            'application/json': {
              schema: resolver(type({ trigger: IncidentWorkflowTriggerSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    trigger: {
                      id: '4ad696eb-bb48-422a-8bd0-6efad6befa29',
                      type: 'workflow_trigger',
                      trigger_type_name: 'Conditional Trigger',
                      trigger_type: 'conditional',
                      condition: "incident.priority matches 'P1'",
                      trigger_url:
                        'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29/start',
                      self: 'https://api.pagerduty.com/incident_workflows/triggers/4ad696eb-bb48-422a-8bd0-6efad6befa29',
                      workflow_id: 'PSFEVL7',
                      workflow_name: 'Example Incident Workflow',
                      is_subscribed_to_all_services: false,
                      services: [],
                      workflow: {
                        id: 'PSFEVL7',
                        name: 'Example Incident Workflow',
                        description: 'This Incident Workflow is an example',
                        type: 'incident_workflow',
                        created_at: '2022-12-13T19:55:01.171Z',
                        self: 'https://api.pagerduty.com/incident_workflows/PSFEVL7',
                        html_url: 'https://mydomain.pagerduty.com/flex-workflows/workflows/PSFEVL7',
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
      },
    }),
    validator('param', type({ trigger_id: 'string', service_id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
