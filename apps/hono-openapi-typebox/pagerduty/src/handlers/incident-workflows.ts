import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ incident_workflows: Type.Array(IncidentWorkflowSchema) }),
                  ]),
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
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          query: Type.Optional(Type.String()),
          'include[]': Type.Optional(Type.Union([Type.Literal('steps'), Type.Literal('team')])),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ incident_workflow: IncidentWorkflowSchema })),
              ),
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
      toStandardSchemaV1(Type.Object({ incident_workflow: IncidentWorkflowSchema })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ incident_workflow: IncidentWorkflowSchema })),
              ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ incident_workflow: IncidentWorkflowSchema })),
              ),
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
      toStandardSchemaV1(Type.Object({ incident_workflow: IncidentWorkflowSchema })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({ incident_workflow_instance: IncidentWorkflowInstanceSchema }),
                ),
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
          incident_workflow_instance: Type.Object({
            id: Type.Optional(
              Type.String({
                description: 'An identifier to help differentiate between workflow executions.',
                examples: ['P3SNKQS'],
              }),
            ),
            incident: Type.Optional(
              Type.Object({
                id: Type.String({ examples: ['Q1R2DLCB21K7NP'] }),
                type: Type.Optional(Type.Literal('incident_reference')),
              }),
            ),
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    CursorPaginationSchema,
                    Type.Object({
                      more: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates if there are additional records to return',
                          readOnly: true,
                        }),
                      ),
                      actions: Type.Optional(Type.Array(IncidentWorkflowActionSchema)),
                    }),
                  ]),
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
          cursor: Type.Optional(Type.String()),
          keyword: Type.Optional(Type.String({ examples: ['slack'] })),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ action: Type.Optional(IncidentWorkflowActionSchema) }),
                ),
              ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    CursorPaginationSchema,
                    Type.Object({
                      more: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates if there are additional records to return',
                          readOnly: true,
                        }),
                      ),
                      triggers: Type.Optional(Type.Array(IncidentWorkflowTriggerSchema)),
                    }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          workflow_id: Type.Optional(Type.String({ examples: ['P4RG7YW'] })),
          incident_id: Type.Optional(Type.String({ examples: ['Q2LAR4ADCXC8IB'] })),
          service_id: Type.Optional(Type.String({ examples: ['P4RG7YW'] })),
          trigger_type: Type.Optional(
            Type.Union([
              Type.Literal('manual'),
              Type.Literal('conditional'),
              Type.Literal('incident_type'),
            ]),
          ),
          workflow_name_contains: Type.Optional(Type.String({ examples: ['High Priority'] })),
          is_disabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort_by: Type.Optional(
            Type.Union([
              Type.Literal('workflow_id'),
              Type.Literal('workflow_id asc'),
              Type.Literal('workflow_id desc'),
              Type.Literal('workflow_name'),
              Type.Literal('workflow_name asc'),
              Type.Literal('workflow_name desc'),
            ]),
          ),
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
          cursor: Type.Optional(Type.String()),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ trigger: IncidentWorkflowTriggerSchema })),
              ),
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
          trigger: Type.Intersect([
            Type.Unknown(),
            Type.Object({
              type: Type.Optional(Type.Literal('workflow_trigger')),
              trigger_type: Type.Optional(
                Type.Union([
                  Type.Literal('conditional'),
                  Type.Literal('manual'),
                  Type.Literal('incident_type'),
                ]),
              ),
              condition: Type.Optional(
                Type.String({
                  description:
                    'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
                }),
              ),
              trigger_url: Type.Optional(Type.String()),
              incident_types: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
                }),
              ),
              workflow: Type.Optional(
                Type.Object(
                  { id: Type.Optional(Type.String()) },
                  { description: 'Workflow to start when this trigger is invoked' },
                ),
              ),
              services: Type.Optional(
                Type.Array(Type.Object({ id: Type.Optional(Type.String()) }), {
                  description:
                    'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
                }),
              ),
              is_subscribed_to_all_services: Type.Optional(
                Type.Boolean({
                  description: 'Indicates that the Trigger should be associated with All Services',
                }),
              ),
              permissions: Type.Optional(
                Type.Object(
                  {
                    restricted: Type.Optional(
                      Type.Boolean({
                        description:
                          'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                      }),
                    ),
                    team_id: Type.Optional(
                      Type.String({
                        description:
                          'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                      }),
                    ),
                  },
                  {
                    description:
                      'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
                  },
                ),
              ),
              is_disabled: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
                  deprecated: true,
                }),
              ),
            }),
          ]),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ trigger: Type.Optional(IncidentWorkflowTriggerSchema) }),
                ),
              ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ trigger: IncidentWorkflowTriggerSchema })),
              ),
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
          trigger: Type.Intersect([
            Type.Unknown(),
            Type.Object({
              type: Type.Optional(Type.Literal('workflow_trigger')),
              trigger_type_name: Type.Optional(
                Type.String({
                  description: 'Human readable name for the trigger type',
                  readOnly: true,
                }),
              ),
              condition: Type.Optional(
                Type.String({
                  description:
                    'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
                }),
              ),
              services: Type.Optional(
                Type.Array(Type.Object({ id: Type.Optional(Type.String()) }), {
                  description:
                    'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
                }),
              ),
              is_subscribed_to_all_services: Type.Optional(
                Type.Boolean({
                  description: 'Indicates that the Trigger should be associated with All Services',
                }),
              ),
              permissions: Type.Optional(
                Type.Object(
                  {
                    restricted: Type.Optional(
                      Type.Boolean({
                        description:
                          'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                      }),
                    ),
                    team_id: Type.Optional(
                      Type.String({
                        description:
                          'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                      }),
                    ),
                  },
                  {
                    description:
                      'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
                  },
                ),
              ),
              is_disabled: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
                  deprecated: true,
                }),
              ),
              incident_types: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
                }),
              ),
            }),
          ]),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ trigger: IncidentWorkflowTriggerSchema })),
              ),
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
        Type.Object({ service: Type.Object({ id: Type.Optional(Type.String()) }) }),
      ),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ trigger: IncidentWorkflowTriggerSchema })),
              ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ trigger_id: Type.String(), service_id: Type.String() })),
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
