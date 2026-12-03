import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IncidentWorkflowSchema } from '../components'

export const incidentWorkflowsHandler = new Hono()
  .get(
    '/incident_workflows',
    sValidator(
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
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ incident_workflow: IncidentWorkflowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incident_workflows/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ incident_workflow: IncidentWorkflowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/:id/instances',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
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
    sValidator(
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
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/actions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/triggers',
    sValidator(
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
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/triggers',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incident_workflows/triggers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/triggers/:id/services',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ service: type({ 'id?': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/triggers/:trigger_id/services/:service_id',
    sValidator('param', type({ trigger_id: 'string', service_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
