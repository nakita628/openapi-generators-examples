import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IncidentWorkflowSchema } from '../components'

export const incidentWorkflowsHandler = new Hono()
  .get(
    '/incident_workflows',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
        'include[]': z.enum(['steps', 'team']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ incident_workflow: IncidentWorkflowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incident_workflows/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ incident_workflow: IncidentWorkflowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/:id/instances',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        incident_workflow_instance: z.object({
          id: z
            .string()
            .meta({
              description: 'An identifier to help differentiate between workflow executions.',
              examples: ['P3SNKQS'],
            })
            .exactOptional(),
          incident: z
            .object({
              id: z.string().meta({ examples: ['Q1R2DLCB21K7NP'] }),
              type: z.literal('incident_reference').exactOptional(),
            })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/actions',
    sValidator(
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
        keyword: z
          .string()
          .meta({ examples: ['slack'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/actions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/triggers',
    sValidator(
      'query',
      z.object({
        workflow_id: z
          .string()
          .meta({ examples: ['P4RG7YW'] })
          .exactOptional(),
        incident_id: z
          .string()
          .meta({ examples: ['Q2LAR4ADCXC8IB'] })
          .exactOptional(),
        service_id: z
          .string()
          .meta({ examples: ['P4RG7YW'] })
          .exactOptional(),
        trigger_type: z.enum(['manual', 'conditional', 'incident_type']).exactOptional(),
        workflow_name_contains: z
          .string()
          .meta({ examples: ['High Priority'] })
          .exactOptional(),
        is_disabled: z.stringbool().exactOptional(),
        sort_by: z
          .enum([
            'workflow_id',
            'workflow_id asc',
            'workflow_id desc',
            'workflow_name',
            'workflow_name asc',
            'workflow_name desc',
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/triggers',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        trigger: z.intersection(
          z.unknown(),
          z.object({
            type: z.literal('workflow_trigger').exactOptional(),
            trigger_type: z.enum(['conditional', 'manual', 'incident_type']).exactOptional(),
            condition: z
              .string()
              .meta({
                description:
                  'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
              })
              .exactOptional(),
            trigger_url: z.url().exactOptional(),
            incident_types: z
              .array(z.string())
              .meta({
                description:
                  'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
              })
              .exactOptional(),
            workflow: z
              .object({ id: z.string().exactOptional() })
              .meta({ description: 'Workflow to start when this trigger is invoked' })
              .exactOptional(),
            services: z
              .array(z.object({ id: z.string().exactOptional() }))
              .meta({
                description:
                  'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              })
              .exactOptional(),
            is_subscribed_to_all_services: z
              .boolean()
              .meta({
                description: 'Indicates that the Trigger should be associated with All Services',
              })
              .exactOptional(),
            permissions: z
              .object({
                restricted: z
                  .boolean()
                  .meta({
                    description:
                      'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                  })
                  .exactOptional(),
                team_id: z
                  .string()
                  .meta({
                    description:
                      'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
              })
              .exactOptional(),
            is_disabled: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
                deprecated: true,
              })
              .exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incident_workflows/triggers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incident_workflows/triggers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        trigger: z.intersection(
          z.unknown(),
          z.object({
            type: z.literal('workflow_trigger').exactOptional(),
            trigger_type_name: z
              .string()
              .meta({ description: 'Human readable name for the trigger type', readOnly: true })
              .exactOptional(),
            condition: z
              .string()
              .meta({
                description:
                  'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
              })
              .exactOptional(),
            services: z
              .array(z.object({ id: z.string().exactOptional() }))
              .meta({
                description:
                  'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              })
              .exactOptional(),
            is_subscribed_to_all_services: z
              .boolean()
              .meta({
                description: 'Indicates that the Trigger should be associated with All Services',
              })
              .exactOptional(),
            permissions: z
              .object({
                restricted: z
                  .boolean()
                  .meta({
                    description:
                      'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                  })
                  .exactOptional(),
                team_id: z
                  .string()
                  .meta({
                    description:
                      'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
              })
              .exactOptional(),
            is_disabled: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
                deprecated: true,
              })
              .exactOptional(),
            incident_types: z
              .array(z.string())
              .meta({
                description:
                  'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
              })
              .exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/triggers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incident_workflows/triggers/:id/services',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ service: z.object({ id: z.string().exactOptional() }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incident_workflows/triggers/:trigger_id/services/:service_id',
    sValidator('param', z.object({ trigger_id: z.string(), service_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
