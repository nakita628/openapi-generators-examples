import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  UserReferenceSchema,
  IncidentReferenceSchema,
  IncidentTypeReferenceSchema,
  EscalationPolicyReferenceSchema,
  ServiceReferenceSchema,
  PriorityReferenceSchema,
  AlertUpdateSchema,
  IncidentBodySchema,
  ConferenceBridgeSchema,
  NotificationSubscriberSchema,
  CustomFieldsEditableFieldSchema,
  CustomFieldsFieldOptionSchema,
  CustomFieldsEditableFieldOptionSchema,
  CustomFieldsFieldWithOptionsSchema,
  CustomFieldsEditableFieldValueSchema,
} from '../components'

export const incidentsHandler = new Hono()
  .get(
    '/incidents',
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
        date_range: z.literal('all').exactOptional(),
        incident_key: z.string().exactOptional(),
        'service_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'urgencies[]': z.enum(['high', 'low']).exactOptional(),
        time_zone: z.string().exactOptional(),
        'statuses[]': z.enum(['triggered', 'acknowledged', 'resolved']).exactOptional(),
        sort_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.string())
              .max(2)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'include[]': z
          .enum([
            'acknowledgers',
            'agents',
            'assignees',
            'conference_bridge',
            'escalation_policies',
            'first_trigger_log_entries',
            'priorities',
            'services',
            'teams',
            'users',
          ])
          .exactOptional(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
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
  .put(
    '/incidents',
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
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        incidents: z
          .array(
            z.object({
              id: z.string().meta({ description: 'The id of the incident to update.' }),
              type: z
                .enum(['incident', 'incident_reference'])
                .meta({ description: 'The incident type.' }),
              status: z
                .enum(['resolved', 'acknowledged', 'triggered'])
                .meta({
                  description:
                    'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                })
                .exactOptional(),
              resolution: z
                .string()
                .meta({
                  description:
                    "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                })
                .exactOptional(),
              title: z
                .string()
                .meta({
                  description:
                    'A succinct description of the nature, symptoms, cause, or effect of the incident.',
                })
                .exactOptional(),
              priority: z
                .xor([
                  z.object({
                    id: z.string().meta({ description: 'The ID of the priority.' }),
                    name: z
                      .string()
                      .meta({ description: 'The user-provided short name of the priority.' })
                      .exactOptional(),
                    type: z
                      .enum(['priority', 'priority_reference'])
                      .meta({ description: 'The type of the reference.' }),
                  }),
                  z
                    .string()
                    .meta({
                      description:
                        'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                    }),
                ])
                .meta({
                  description:
                    'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                })
                .exactOptional(),
              escalation_level: z
                .int()
                .meta({
                  description: 'Escalate the incident to this level in the escalation policy.',
                })
                .exactOptional(),
              assignments: z
                .array(z.object({ assignee: UserReferenceSchema.exactOptional() }))
                .meta({ description: 'Assign the incident to these assignees.' })
                .exactOptional(),
              incident_type: IncidentTypeReferenceSchema.exactOptional(),
              escalation_policy: EscalationPolicyReferenceSchema.exactOptional(),
              urgency: z
                .enum(['high', 'low'])
                .meta({ description: 'The urgency of the incident.' })
                .exactOptional(),
              conference_bridge: ConferenceBridgeSchema.exactOptional(),
            }),
          )
          .meta({ description: 'An array of incidents, including the parameters to update.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        incident: z
          .object({
            type: z.literal('incident'),
            title: z
              .string()
              .meta({
                description:
                  'A succinct description of the nature, symptoms, cause, or effect of the incident.',
              }),
            service: ServiceReferenceSchema,
            priority: PriorityReferenceSchema.exactOptional(),
            urgency: z
              .enum(['high', 'low'])
              .meta({ description: 'The urgency of the incident' })
              .exactOptional(),
            body: IncidentBodySchema.exactOptional(),
            incident_key: z
              .string()
              .meta({
                description:
                  'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
              })
              .exactOptional(),
            assignments: z
              .array(z.object({ assignee: UserReferenceSchema.exactOptional() }))
              .meta({
                description:
                  'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
              })
              .exactOptional(),
            incident_type: IncidentTypeReferenceSchema.exactOptional(),
            escalation_policy: EscalationPolicyReferenceSchema.exactOptional(),
            conference_bridge: ConferenceBridgeSchema.exactOptional(),
          })
          .meta({ description: 'Details of the incident to be created.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        'include[]': z
          .enum([
            'acknowledgers',
            'agents',
            'assignees',
            'conference_bridge',
            'custom_fields',
            'escalation_policies',
            'first_trigger_log_entries',
            'priorities',
            'services',
            'teams',
            'users',
          ])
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
  .put(
    '/incidents/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        incident: z
          .object({
            type: z
              .enum(['incident', 'incident_reference'])
              .meta({ description: 'The incident type.' }),
            status: z
              .enum(['resolved', 'acknowledged', 'triggered'])
              .meta({
                description:
                  'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
              })
              .exactOptional(),
            priority: z
              .xor([
                z.object({
                  id: z.string().meta({ description: 'The ID of the priority.' }),
                  name: z
                    .string()
                    .meta({ description: 'The user-provided short name of the priority.' })
                    .exactOptional(),
                  type: z
                    .enum(['priority', 'priority_reference'])
                    .meta({ description: 'The type of the reference.' }),
                }),
                z
                  .string()
                  .meta({
                    description:
                      'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                  }),
              ])
              .meta({
                description:
                  'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
              })
              .exactOptional(),
            resolution: z
              .string()
              .meta({
                description:
                  "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
              })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: 'The new title of the incident.' })
              .exactOptional(),
            escalation_level: z
              .int()
              .meta({
                description: 'Escalate the incident to this level in the escalation policy.',
              })
              .exactOptional(),
            assignments: z
              .array(z.object({ assignee: UserReferenceSchema.exactOptional() }))
              .meta({ description: 'Assign the incident to these assignees.' })
              .exactOptional(),
            incident_type: IncidentTypeReferenceSchema.exactOptional(),
            escalation_policy: EscalationPolicyReferenceSchema.exactOptional(),
            urgency: z
              .enum(['high', 'low'])
              .meta({ description: 'The urgency of the incident.' })
              .exactOptional(),
            conference_bridge: ConferenceBridgeSchema.exactOptional(),
            service: z
              .object({
                id: z.string().meta({ description: 'The ID of the service.' }),
                type: z
                  .literal('service_reference')
                  .meta({ description: 'The type of the reference.' }),
              })
              .meta({ description: 'Assign the incident to this service.' })
              .exactOptional(),
          })
          .meta({ description: 'The parameters of the incident to update.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/alerts',
    sValidator('param', z.object({ id: z.string() })),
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
        alert_key: z.string().exactOptional(),
        'statuses[]': z.enum(['triggered', 'resolved']).exactOptional(),
        sort_by: z
          .enum([
            'created_at',
            'resolved_at',
            'created_at:asc',
            'created_at:desc',
            'resolved_at:asc',
            'resolved_at:desc',
          ])
          .exactOptional(),
        'include[]': z.enum(['services', 'first_trigger_log_entries', 'incidents']).exactOptional(),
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
  .put(
    '/incidents/:id/alerts',
    sValidator('param', z.object({ id: z.string() })),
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
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        alerts: z
          .array(AlertUpdateSchema)
          .meta({
            description: 'An array of alerts, including the parameters to update for each alert.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/alerts/:alert_id',
    sValidator('param', z.object({ id: z.string(), alert_id: z.string() })),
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
    '/incidents/:id/alerts/:alert_id',
    sValidator('param', z.object({ id: z.string(), alert_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator('json', z.object({ alert: AlertUpdateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/business_services/:business_service_id/impacts',
    sValidator('param', z.object({ id: z.string(), business_service_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      z.object({ relation: z.enum(['impacted', 'not_impacted']) }).meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/business_services/impacts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/custom_fields/values',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/custom_fields/values',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ custom_fields: z.array(CustomFieldsEditableFieldValueSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/log_entries',
    sValidator('param', z.object({ id: z.string() })),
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
        time_zone: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        is_overview: z.stringbool().default(false).exactOptional(),
        'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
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
  .put(
    '/incidents/:id/merge',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        source_incidents: z
          .array(IncidentReferenceSchema)
          .meta({
            description:
              'The source incidents that will be merged into the target incident and resolved.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/notes',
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
    '/incidents/:id/notes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        note: z.object({ content: z.string().meta({ description: 'The note content' }) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/notes/:note_id',
    sValidator('param', z.object({ id: z.string(), note_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        note: z.object({ content: z.string().meta({ description: 'The note content' }) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/:id/notes/:note_id',
    sValidator('param', z.object({ id: z.string(), note_id: z.string() })),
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
    '/incidents/:id/outlier_incident',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        'additional_details[]': z.literal('incident').exactOptional(),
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
    '/incidents/:id/past_incidents',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(999),
          )
          .default(5)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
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
    '/incidents/:id/related_change_events',
    sValidator('param', z.object({ id: z.string() })),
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
    '/incidents/:id/related_incidents',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ 'additional_details[]': z.literal('incident').exactOptional() }),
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
    '/incidents/:id/responder_requests',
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
        requester_id: z.string().meta({ description: 'The user id of the requester.' }),
        message: z.string().meta({ description: 'The message sent with the responder request.' }),
        responder_request_targets: z
          .any()
          .meta({ description: 'The array of targets the responder request is sent to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/responder_requests/cancel',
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
        requester_id: z.string().meta({ description: 'The user id of the requester.' }),
        responder_request_targets: z
          .array(
            z.object({
              type: z
                .enum(['user_reference', 'escalation_policy_reference'])
                .meta({
                  description: 'The type of target (either a user or an escalation policy)',
                }),
              id: z.string().meta({ description: 'The id of the user or escalation policy' }),
            }),
          )
          .meta({ description: 'The array of targets to cancel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/reviews',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['started', 'in_review', 'completed'])),
          )
          .exactOptional(),
        status_not: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['started', 'in_review', 'completed'])),
          )
          .exactOptional(),
        status_not_empty: z.stringbool().exactOptional(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
        created_until: z.iso.datetime({ offset: true }).exactOptional(),
        has_open_action_items: z.stringbool().exactOptional(),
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
    '/incidents/reviews/action_items',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        assignee: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        assignee_not: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        assignee_not_empty: z.stringbool().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status_not: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status_not_empty: z.stringbool().exactOptional(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
        created_until: z.iso.datetime({ offset: true }).exactOptional(),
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
    '/incidents/:id/review',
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
    '/incidents/:id/review',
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
        title: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The updated title of the Post-Incident Review.' })
          .exactOptional(),
        status: z
          .enum(['started', 'in_review', 'completed'])
          .meta({ description: 'The updated status of the Post-Incident Review.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/review',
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
        title: z.string().max(255).meta({ description: 'The title of the Post-Incident Review.' }),
        owner_user_id: z
          .string()
          .meta({
            description:
              'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/review/action_items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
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
    '/incidents/:id/review/markers',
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
        title: z.string().max(255).meta({ description: 'The title of the marker.' }),
        type: z
          .string()
          .meta({
            description:
              'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
          })
          .exactOptional(),
        notes: z
          .array(z.string().min(1))
          .min(1)
          .meta({
            description:
              'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/scribe_transcripts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ format: z.enum(['enhanced', 'raw']).default('enhanced').exactOptional() }),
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
    '/incidents/:id/snooze',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        duration: z
          .int()
          .min(1)
          .max(604800)
          .meta({
            description:
              'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
        from: z.email(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        message: z.string().meta({ description: 'The message to be posted as a status update.' }),
        subject: z
          .string()
          .meta({
            description:
              'The subject to be sent for the custom html email status update. Required if sending custom html email.',
          })
          .exactOptional(),
        html_message: z
          .string()
          .meta({
            description:
              'The html content to be sent for the custom html email status update. Required if sending custom html email.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/status_updates/subscribers',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates/subscribers',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      z.object({
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates/unsubscribe',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      z.object({
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types',
    sValidator(
      'query',
      z.object({
        filter: z.enum(['enabled', 'disabled', 'all']).default('enabled').exactOptional(),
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
    '/incidents/types',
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
        incident_type: z
          .object({
            name: z
              .string()
              .max(50)
              .meta({
                description:
                  'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
              }),
            display_name: z
              .string()
              .max(50)
              .meta({
                description:
                  'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
              }),
            parent_type: z
              .string()
              .meta({
                description:
                  'The parent type of the Incident Type. Either name or id of the parent type can be used.',
              }),
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the Incident Type.' })
              .exactOptional(),
          })
          .meta({ description: 'Details of the incident type to be created.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name',
    sValidator('param', z.object({ type_id_or_name: z.string() })),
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
    '/incidents/types/:type_id_or_name',
    sValidator('param', z.object({ type_id_or_name: z.string() })),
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
        incident_type: z
          .object({
            display_name: z
              .string()
              .max(50)
              .meta({ description: 'The display name of the Incident Type.' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the Incident Type.' })
              .exactOptional(),
          })
          .meta({ description: 'Details of the incident type to be created.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields',
    sValidator('param', z.object({ type_id_or_name: z.string() })),
    sValidator('query', z.object({ 'include[]': z.literal('field_options').exactOptional() })),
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
    '/incidents/types/:type_id_or_name/custom_fields',
    sValidator('param', z.object({ type_id_or_name: z.string() })),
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
        field: z
          .object({
            name: z.string().max(50).meta({ description: 'The name of the custom field.' }),
            display_name: z
              .string()
              .max(50)
              .meta({ description: 'The display name of the Incident Type.' }),
            data_type: z.string().meta({ description: 'The data type of the custom field.' }),
            field_type: z
              .enum(['single_value', 'single_value_fixed', 'multi_value', 'multi_value_fixed'])
              .meta({ description: 'The field type of the custom field.' }),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the custom field.' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Whether the custom field is enabled.' })
              .exactOptional(),
            default_value: z
              .string()
              .meta({ description: 'The default value of the custom field.' })
              .exactOptional(),
            field_options: z
              .array(CustomFieldsFieldOptionSchema)
              .meta({
                description:
                  'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details of the custom field to be created.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    sValidator('param', z.object({ type_id_or_name: z.string(), field_id: z.string() })),
    sValidator('query', z.object({ 'include[]': z.literal('field_options').exactOptional() })),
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
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    sValidator('param', z.object({ type_id_or_name: z.string(), field_id: z.string() })),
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
        field: z
          .object({
            display_name: z
              .string()
              .max(50)
              .meta({ description: 'The display name of the Incident Type.' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Whether the Incident Type is enabled.' })
              .exactOptional(),
            default_value: z
              .string()
              .meta({ description: 'The default value of the custom field.' })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the custom field.' })
              .exactOptional(),
            field_options: z
              .array(CustomFieldsFieldOptionSchema)
              .meta({
                description:
                  'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details of the custom field to be updated.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    sValidator('param', z.object({ type_id_or_name: z.string(), field_id: z.string() })),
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
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    sValidator('param', z.object({ type_id_or_name: z.string(), field_id: z.string() })),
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
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    sValidator('param', z.object({ type_id_or_name: z.string(), field_id: z.string() })),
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
        field_option: z
          .object({
            data: z.object({
              data_type: z
                .string()
                .meta({ description: 'The data type of the Field Option for the Custom Field.' }),
              value: z
                .string()
                .meta({ description: 'The value of the Field Option for the Custom Field.' }),
            }),
          })
          .meta({ description: 'Details of the field option to be created.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    sValidator(
      'param',
      z.object({ type_id_or_name: z.string(), field_option_id: z.string(), field_id: z.string() }),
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
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    sValidator(
      'param',
      z.object({ type_id_or_name: z.string(), field_option_id: z.string(), field_id: z.string() }),
    ),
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
        field_option: z
          .object({
            data: z.object({
              data_type: z
                .string()
                .meta({ description: 'The data type of the Field Option on the Custom Field.' }),
              value: z
                .string()
                .meta({ description: 'The value of the Field Option on the Custom Field.' }),
            }),
          })
          .meta({ description: 'Details of the field option on a custom field to be updated.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    sValidator(
      'param',
      z.object({ type_id_or_name: z.string(), field_option_id: z.string(), field_id: z.string() }),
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
    '/incidents/custom_fields',
    sValidator('query', z.object({ 'include[]': z.literal('field_options').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/custom_fields',
    sValidator('json', z.object({ field: CustomFieldsFieldWithOptionsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields/:field_id',
    sValidator('param', z.object({ field_id: z.string() })),
    sValidator('query', z.object({ 'include[]': z.literal('field_options').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/custom_fields/:field_id',
    sValidator('param', z.object({ field_id: z.string() })),
    sValidator('json', z.object({ field: CustomFieldsEditableFieldSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/custom_fields/:field_id',
    sValidator('param', z.object({ field_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields/:field_id/field_options',
    sValidator('param', z.object({ field_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/custom_fields/:field_id/field_options',
    sValidator('param', z.object({ field_id: z.string() })),
    sValidator('json', z.object({ field_option: CustomFieldsFieldOptionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    sValidator('param', z.object({ field_id: z.string(), field_option_id: z.string() })),
    sValidator('json', z.object({ field_option: CustomFieldsEditableFieldOptionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    sValidator('param', z.object({ field_id: z.string(), field_option_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
