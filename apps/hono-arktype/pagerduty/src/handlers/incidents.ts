import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
        'date_range?': "'all'",
        'incident_key?': 'string',
        'service_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'urgencies[]?': "'high' | 'low'",
        'time_zone?': 'string',
        'statuses[]?': "'triggered' | 'acknowledged' | 'resolved'",
        'sort_by?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]')
            .and(type('unknown[] <= 2'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'include[]?':
          "'acknowledgers' | 'agents' | 'assignees' | 'conference_bridge' | 'escalation_policies' | 'first_trigger_log_entries' | 'priorities' | 'services' | 'teams' | 'users'",
        'since?': 'string',
        'until?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents',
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
      }),
    ),
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator(
      'json',
      type({
        incidents: type(
          type({
            id: type('string').describe('The id of the incident to update.'),
            type: type("'incident' | 'incident_reference'").describe('The incident type.'),
            'status?': type("'resolved' | 'acknowledged' | 'triggered'").describe(
              'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
            ),
            'resolution?': type('string').describe(
              "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
            ),
            'title?': type('string').describe(
              'A succinct description of the nature, symptoms, cause, or effect of the incident.',
            ),
            'priority?': type(
              type({
                id: type('string').describe('The ID of the priority.'),
                'name?': type('string').describe('The user-provided short name of the priority.'),
                type: type("'priority' | 'priority_reference'").describe(
                  'The type of the reference.',
                ),
              }),
            )
              .or(
                type('string').describe(
                  'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                ),
              )
              .describe(
                'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
              ),
            'escalation_level?': type('number.integer').describe(
              'Escalate the incident to this level in the escalation policy.',
            ),
            'assignments?': type(type({ 'assignee?': UserReferenceSchema }))
              .array()
              .describe('Assign the incident to these assignees.'),
            'incident_type?': IncidentTypeReferenceSchema,
            'escalation_policy?': EscalationPolicyReferenceSchema,
            'urgency?': type("'high' | 'low'").describe('The urgency of the incident.'),
            'conference_bridge?': ConferenceBridgeSchema,
          }),
        )
          .array()
          .describe('An array of incidents, including the parameters to update.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents',
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator(
      'json',
      type({
        incident: type({
          type: "'incident'",
          title: type('string').describe(
            'A succinct description of the nature, symptoms, cause, or effect of the incident.',
          ),
          service: ServiceReferenceSchema,
          'priority?': PriorityReferenceSchema,
          'urgency?': type("'high' | 'low'").describe('The urgency of the incident'),
          'body?': IncidentBodySchema,
          'incident_key?': type('string').describe(
            'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
          ),
          'assignments?': type(type({ 'assignee?': UserReferenceSchema }))
            .array()
            .describe(
              'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
            ),
          'incident_type?': IncidentTypeReferenceSchema,
          'escalation_policy?': EscalationPolicyReferenceSchema,
          'conference_bridge?': ConferenceBridgeSchema,
        }).describe('Details of the incident to be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'include[]?':
          "'acknowledgers' | 'agents' | 'assignees' | 'conference_bridge' | 'custom_fields' | 'escalation_policies' | 'first_trigger_log_entries' | 'priorities' | 'services' | 'teams' | 'users'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator(
      'json',
      type({
        incident: type({
          type: type("'incident' | 'incident_reference'").describe('The incident type.'),
          'status?': type("'resolved' | 'acknowledged' | 'triggered'").describe(
            'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
          ),
          'priority?': type(
            type({
              id: type('string').describe('The ID of the priority.'),
              'name?': type('string').describe('The user-provided short name of the priority.'),
              type: type("'priority' | 'priority_reference'").describe(
                'The type of the reference.',
              ),
            }),
          )
            .or(
              type('string').describe(
                'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
              ),
            )
            .describe(
              'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
            ),
          'resolution?': type('string').describe(
            "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
          ),
          'title?': type('string').describe('The new title of the incident.'),
          'escalation_level?': type('number.integer').describe(
            'Escalate the incident to this level in the escalation policy.',
          ),
          'assignments?': type(type({ 'assignee?': UserReferenceSchema }))
            .array()
            .describe('Assign the incident to these assignees.'),
          'incident_type?': IncidentTypeReferenceSchema,
          'escalation_policy?': EscalationPolicyReferenceSchema,
          'urgency?': type("'high' | 'low'").describe('The urgency of the incident.'),
          'conference_bridge?': ConferenceBridgeSchema,
          'service?': type({
            id: type('string').describe('The ID of the service.'),
            type: type("'service_reference'").describe('The type of the reference.'),
          }).describe('Assign the incident to this service.'),
        }).describe('The parameters of the incident to update.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/alerts',
    sValidator('param', type({ id: 'string' })),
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
        'alert_key?': 'string',
        'statuses[]?': "'triggered' | 'resolved'",
        'sort_by?':
          "'created_at' | 'resolved_at' | 'created_at:asc' | 'created_at:desc' | 'resolved_at:asc' | 'resolved_at:desc'",
        'include[]?': "'services' | 'first_trigger_log_entries' | 'incidents'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/alerts',
    sValidator('param', type({ id: 'string' })),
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
      }),
    ),
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator(
      'json',
      type({
        alerts: type(AlertUpdateSchema)
          .array()
          .describe('An array of alerts, including the parameters to update for each alert.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/alerts/:alert_id',
    sValidator('param', type({ id: 'string', alert_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/alerts/:alert_id',
    sValidator('param', type({ id: 'string', alert_id: 'string' })),
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator('json', type({ alert: AlertUpdateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/business_services/:business_service_id/impacts',
    sValidator('param', type({ id: 'string', business_service_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({ relation: "'impacted' | 'not_impacted'" }).describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/business_services/impacts',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/custom_fields/values',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/custom_fields/values',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ custom_fields: type(CustomFieldsEditableFieldValueSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/log_entries',
    sValidator('param', type({ id: 'string' })),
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
        'time_zone?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_overview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': "'incidents' | 'services' | 'channels' | 'teams'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/merge',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator(
      'json',
      type({
        source_incidents: type(IncidentReferenceSchema)
          .array()
          .describe(
            'The source incidents that will be merged into the target incident and resolved.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/notes',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/notes',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator(
      'json',
      type({ note: type({ content: type('string').describe('The note content') }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/notes/:note_id',
    sValidator('param', type({ id: 'string', note_id: 'string' })),
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator(
      'json',
      type({ note: type({ content: type('string').describe('The note content') }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/:id/notes/:note_id',
    sValidator('param', type({ id: 'string', note_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/outlier_incident',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'additional_details[]?': "'incident'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/past_incidents',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 999'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/related_change_events',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/related_incidents',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'additional_details[]?': "'incident'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/responder_requests',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        requester_id: type('string').describe('The user id of the requester.'),
        message: type('string').describe('The message sent with the responder request.'),
        responder_request_targets: type('unknown').describe(
          'The array of targets the responder request is sent to.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/responder_requests/cancel',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        requester_id: type('string').describe('The user id of the requester.'),
        responder_request_targets: type(
          type({
            type: type("'user_reference' | 'escalation_policy_reference'").describe(
              'The type of target (either a user or an escalation policy)',
            ),
            id: type('string').describe('The id of the user or escalation policy'),
          }),
        )
          .array()
          .describe('The array of targets to cancel.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/reviews',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'started' | 'in_review' | 'completed'").array(),
        ),
        'status_not?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'started' | 'in_review' | 'completed'").array(),
        ),
        'status_not_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'has_open_action_items?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/reviews/action_items',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': 'string',
        'assignee?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'assignee_not?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'assignee_not_empty?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status_not?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status_not_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/review',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/review',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The updated title of the Post-Incident Review.'),
        'status?': type("'started' | 'in_review' | 'completed'").describe(
          'The updated status of the Post-Incident Review.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/review',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The title of the Post-Incident Review.'),
        'owner_user_id?': type('string').describe(
          'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/review/action_items',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/review/markers',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The title of the marker.'),
        'type?': type('string').describe(
          'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
        ),
        notes: type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe(
            'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/scribe_transcripts',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'format?': "'enhanced' | 'raw'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/snooze',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator(
      'json',
      type({
        duration: type('number.integer >= 1 & number.integer <= 604800').describe(
          'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    sValidator(
      'json',
      type({
        message: type('string').describe('The message to be posted as a status update.'),
        'subject?': type('string').describe(
          'The subject to be sent for the custom html email status update. Required if sending custom html email.',
        ),
        'html_message?': type('string').describe(
          'The html content to be sent for the custom html email status update. Required if sending custom html email.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/status_updates/subscribers',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates/subscribers',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'json',
      type({
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates/unsubscribe',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'json',
      type({
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types',
    sValidator('query', type({ 'filter?': "'enabled' | 'disabled' | 'all'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/types',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        incident_type: type({
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
            ),
          display_name: type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
            ),
          parent_type: type('string').describe(
            'The parent type of the Incident Type. Either name or id of the parent type can be used.',
          ),
          'enabled?': type('boolean').describe(
            'Whether the Incident Type is enabled. Defaults to true if not provided.',
          ),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('The description of the Incident Type.'),
        }).describe('Details of the incident type to be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name',
    sValidator('param', type({ type_id_or_name: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/types/:type_id_or_name',
    sValidator('param', type({ type_id_or_name: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        incident_type: type({
          'display_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The display name of the Incident Type.'),
          'enabled?': type('boolean').describe(
            'Whether the Incident Type is enabled. Defaults to true if not provided.',
          ),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('The description of the Incident Type.'),
        }).describe('Details of the incident type to be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields',
    sValidator('param', type({ type_id_or_name: 'string' })),
    sValidator('query', type({ 'include[]?': "'field_options'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/types/:type_id_or_name/custom_fields',
    sValidator('param', type({ type_id_or_name: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        field: type({
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The name of the custom field.'),
          display_name: type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The display name of the Incident Type.'),
          data_type: type('string').describe('The data type of the custom field.'),
          field_type: type(
            "'single_value' | 'single_value_fixed' | 'multi_value' | 'multi_value_fixed'",
          ).describe('The field type of the custom field.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('The description of the custom field.'),
          'enabled?': type('boolean').describe('Whether the custom field is enabled.'),
          'default_value?': type('string').describe('The default value of the custom field.'),
          'field_options?': type(CustomFieldsFieldOptionSchema)
            .array()
            .describe(
              'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
            ),
        }).describe('Details of the custom field to be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    sValidator('param', type({ type_id_or_name: 'string', field_id: 'string' })),
    sValidator('query', type({ 'include[]?': "'field_options'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    sValidator('param', type({ type_id_or_name: 'string', field_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        field: type({
          'display_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The display name of the Incident Type.'),
          'enabled?': type('boolean').describe('Whether the Incident Type is enabled.'),
          'default_value?': type('string').describe('The default value of the custom field.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('The description of the custom field.'),
          'field_options?': type(CustomFieldsFieldOptionSchema)
            .array()
            .describe(
              'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
            ),
        }).describe('Details of the custom field to be updated.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    sValidator('param', type({ type_id_or_name: 'string', field_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    sValidator('param', type({ type_id_or_name: 'string', field_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    sValidator('param', type({ type_id_or_name: 'string', field_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        field_option: type({
          data: type({
            data_type: type('string').describe(
              'The data type of the Field Option for the Custom Field.',
            ),
            value: type('string').describe('The value of the Field Option for the Custom Field.'),
          }),
        }).describe('Details of the field option to be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    sValidator(
      'param',
      type({ type_id_or_name: 'string', field_option_id: 'string', field_id: 'string' }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    sValidator(
      'param',
      type({ type_id_or_name: 'string', field_option_id: 'string', field_id: 'string' }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        field_option: type({
          data: type({
            data_type: type('string').describe(
              'The data type of the Field Option on the Custom Field.',
            ),
            value: type('string').describe('The value of the Field Option on the Custom Field.'),
          }),
        }).describe('Details of the field option on a custom field to be updated.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    sValidator(
      'param',
      type({ type_id_or_name: 'string', field_option_id: 'string', field_id: 'string' }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields',
    sValidator('query', type({ 'include[]?': "'field_options'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/custom_fields',
    sValidator('json', type({ field: CustomFieldsFieldWithOptionsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields/:field_id',
    sValidator('param', type({ field_id: 'string' })),
    sValidator('query', type({ 'include[]?': "'field_options'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/custom_fields/:field_id',
    sValidator('param', type({ field_id: 'string' })),
    sValidator('json', type({ field: CustomFieldsEditableFieldSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/custom_fields/:field_id',
    sValidator('param', type({ field_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields/:field_id/field_options',
    sValidator('param', type({ field_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/custom_fields/:field_id/field_options',
    sValidator('param', type({ field_id: 'string' })),
    sValidator('json', type({ field_option: CustomFieldsFieldOptionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    sValidator('param', type({ field_id: 'string', field_option_id: 'string' })),
    sValidator('json', type({ field_option: CustomFieldsEditableFieldOptionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    sValidator('param', type({ field_id: 'string', field_option_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
