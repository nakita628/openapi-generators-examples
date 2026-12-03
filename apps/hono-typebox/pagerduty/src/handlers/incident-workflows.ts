import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { IncidentWorkflowSchema } from '../components'

export const incidentWorkflowsHandler = new Hono()
  .get(
    '/incident_workflows',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ incident_workflow: IncidentWorkflowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incident_workflows/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ incident_workflow: IncidentWorkflowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/:id/instances',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/actions',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/actions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/triggers',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/triggers',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/triggers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incident_workflows/triggers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/triggers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/triggers/:id/services',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ service: Type.Object({ id: Type.Optional(Type.String()) }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/triggers/:trigger_id/services/:service_id',
    tbValidator('param', Type.Object({ trigger_id: Type.String(), service_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
