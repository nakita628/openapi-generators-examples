import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IncidentWorkflowSchema } from '../components'

export const incidentWorkflowsHandler = new Hono()
  .get(
    '/incident_workflows',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        query: v.optional(v.string()),
        'include[]': v.optional(v.picklist(['steps', 'team'])),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ incident_workflow: IncidentWorkflowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incident_workflows/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ incident_workflow: IncidentWorkflowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/:id/instances',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        incident_workflow_instance: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('An identifier to help differentiate between workflow executions.'),
              v.metadata({ examples: ['P3SNKQS'] }),
            ),
            incident: v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['Q1R2DLCB21K7NP'] })),
              type: v.optional(v.literal('incident_reference')),
            }),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/actions',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          keyword: v.pipe(v.string(), v.metadata({ examples: ['slack'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/actions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/triggers',
    sValidator(
      'query',
      v.partial(
        v.object({
          workflow_id: v.pipe(v.string(), v.metadata({ examples: ['P4RG7YW'] })),
          incident_id: v.pipe(v.string(), v.metadata({ examples: ['Q2LAR4ADCXC8IB'] })),
          service_id: v.pipe(v.string(), v.metadata({ examples: ['P4RG7YW'] })),
          trigger_type: v.picklist(['manual', 'conditional', 'incident_type']),
          workflow_name_contains: v.pipe(v.string(), v.metadata({ examples: ['High Priority'] })),
          is_disabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort_by: v.picklist([
            'workflow_id',
            'workflow_id asc',
            'workflow_id desc',
            'workflow_name',
            'workflow_name asc',
            'workflow_name desc',
          ]),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/triggers',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        trigger: v.intersect([
          v.unknown(),
          v.partial(
            v.object({
              type: v.literal('workflow_trigger'),
              trigger_type: v.picklist(['conditional', 'manual', 'incident_type']),
              condition: v.pipe(
                v.string(),
                v.description(
                  'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
                ),
              ),
              trigger_url: v.pipe(v.string(), v.url()),
              incident_types: v.pipe(
                v.array(v.string()),
                v.description(
                  'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
                ),
              ),
              workflow: v.pipe(
                v.partial(v.object({ id: v.string() })),
                v.description('Workflow to start when this trigger is invoked'),
              ),
              services: v.pipe(
                v.array(v.partial(v.object({ id: v.string() }))),
                v.description(
                  'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
                ),
              ),
              is_subscribed_to_all_services: v.pipe(
                v.boolean(),
                v.description('Indicates that the Trigger should be associated with All Services'),
              ),
              permissions: v.pipe(
                v.partial(
                  v.object({
                    restricted: v.pipe(
                      v.boolean(),
                      v.description(
                        'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                      ),
                    ),
                    team_id: v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
                ),
              ),
              is_disabled: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
            }),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/triggers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incident_workflows/triggers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        trigger: v.intersect([
          v.unknown(),
          v.partial(
            v.object({
              type: v.literal('workflow_trigger'),
              trigger_type_name: v.pipe(
                v.string(),
                v.description('Human readable name for the trigger type'),
                v.metadata({ readOnly: true }),
              ),
              condition: v.pipe(
                v.string(),
                v.description(
                  'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
                ),
              ),
              services: v.pipe(
                v.array(v.partial(v.object({ id: v.string() }))),
                v.description(
                  'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
                ),
              ),
              is_subscribed_to_all_services: v.pipe(
                v.boolean(),
                v.description('Indicates that the Trigger should be associated with All Services'),
              ),
              permissions: v.pipe(
                v.partial(
                  v.object({
                    restricted: v.pipe(
                      v.boolean(),
                      v.description(
                        'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                      ),
                    ),
                    team_id: v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
                ),
              ),
              is_disabled: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              incident_types: v.pipe(
                v.array(v.string()),
                v.description(
                  'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
                ),
              ),
            }),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/triggers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/triggers/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ service: v.partial(v.object({ id: v.string() })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/triggers/:trigger_id/services/:service_id',
    sValidator('param', v.object({ trigger_id: v.string(), service_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
