import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
        date_range: v.optional(v.literal('all')),
        incident_key: v.optional(v.string()),
        'service_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'urgencies[]': v.optional(v.picklist(['high', 'low'])),
        time_zone: v.optional(v.string()),
        'statuses[]': v.optional(v.picklist(['triggered', 'acknowledged', 'resolved'])),
        sort_by: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(2),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'include[]': v.optional(
          v.picklist([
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
          ]),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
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
  .put(
    '/incidents',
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
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        incidents: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('The id of the incident to update.')),
              type: v.pipe(
                v.picklist(['incident', 'incident_reference']),
                v.description('The incident type.'),
              ),
              status: v.optional(
                v.pipe(
                  v.picklist(['resolved', 'acknowledged', 'triggered']),
                  v.description(
                    'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                  ),
                ),
              ),
              resolution: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                  ),
                ),
              ),
              title: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A succinct description of the nature, symptoms, cause, or effect of the incident.',
                  ),
                ),
              ),
              priority: v.optional(
                v.pipe(
                  v.union([
                    v.object({
                      id: v.pipe(v.string(), v.description('The ID of the priority.')),
                      name: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The user-provided short name of the priority.'),
                        ),
                      ),
                      type: v.pipe(
                        v.picklist(['priority', 'priority_reference']),
                        v.description('The type of the reference.'),
                      ),
                    }),
                    v.pipe(
                      v.string(),
                      v.description(
                        'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                      ),
                    ),
                  ]),
                  v.description(
                    'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                  ),
                ),
              ),
              escalation_level: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Escalate the incident to this level in the escalation policy.'),
                ),
              ),
              assignments: v.optional(
                v.pipe(
                  v.array(v.partial(v.object({ assignee: UserReferenceSchema }))),
                  v.description('Assign the incident to these assignees.'),
                ),
              ),
              incident_type: v.optional(IncidentTypeReferenceSchema),
              escalation_policy: v.optional(EscalationPolicyReferenceSchema),
              urgency: v.optional(
                v.pipe(v.picklist(['high', 'low']), v.description('The urgency of the incident.')),
              ),
              conference_bridge: v.optional(ConferenceBridgeSchema),
            }),
          ),
          v.description('An array of incidents, including the parameters to update.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        incident: v.pipe(
          v.object({
            type: v.literal('incident'),
            title: v.pipe(
              v.string(),
              v.description(
                'A succinct description of the nature, symptoms, cause, or effect of the incident.',
              ),
            ),
            service: ServiceReferenceSchema,
            priority: v.optional(PriorityReferenceSchema),
            urgency: v.optional(
              v.pipe(v.picklist(['high', 'low']), v.description('The urgency of the incident')),
            ),
            body: v.optional(IncidentBodySchema),
            incident_key: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
                ),
              ),
            ),
            assignments: v.optional(
              v.pipe(
                v.array(v.partial(v.object({ assignee: UserReferenceSchema }))),
                v.description(
                  'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
                ),
              ),
            ),
            incident_type: v.optional(IncidentTypeReferenceSchema),
            escalation_policy: v.optional(EscalationPolicyReferenceSchema),
            conference_bridge: v.optional(ConferenceBridgeSchema),
          }),
          v.description('Details of the incident to be created.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'include[]': v.picklist([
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
          ]),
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
  .put(
    '/incidents/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        incident: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['incident', 'incident_reference']),
              v.description('The incident type.'),
            ),
            status: v.optional(
              v.pipe(
                v.picklist(['resolved', 'acknowledged', 'triggered']),
                v.description(
                  'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                ),
              ),
            ),
            priority: v.optional(
              v.pipe(
                v.union([
                  v.object({
                    id: v.pipe(v.string(), v.description('The ID of the priority.')),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The user-provided short name of the priority.'),
                      ),
                    ),
                    type: v.pipe(
                      v.picklist(['priority', 'priority_reference']),
                      v.description('The type of the reference.'),
                    ),
                  }),
                  v.pipe(
                    v.string(),
                    v.description(
                      'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                    ),
                  ),
                ]),
                v.description(
                  'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                ),
              ),
            ),
            resolution: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                ),
              ),
            ),
            title: v.optional(v.pipe(v.string(), v.description('The new title of the incident.'))),
            escalation_level: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Escalate the incident to this level in the escalation policy.'),
              ),
            ),
            assignments: v.optional(
              v.pipe(
                v.array(v.partial(v.object({ assignee: UserReferenceSchema }))),
                v.description('Assign the incident to these assignees.'),
              ),
            ),
            incident_type: v.optional(IncidentTypeReferenceSchema),
            escalation_policy: v.optional(EscalationPolicyReferenceSchema),
            urgency: v.optional(
              v.pipe(v.picklist(['high', 'low']), v.description('The urgency of the incident.')),
            ),
            conference_bridge: v.optional(ConferenceBridgeSchema),
            service: v.optional(
              v.pipe(
                v.object({
                  id: v.pipe(v.string(), v.description('The ID of the service.')),
                  type: v.pipe(
                    v.literal('service_reference'),
                    v.description('The type of the reference.'),
                  ),
                }),
                v.description('Assign the incident to this service.'),
              ),
            ),
          }),
          v.description('The parameters of the incident to update.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/alerts',
    sValidator('param', v.object({ id: v.string() })),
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
        alert_key: v.optional(v.string()),
        'statuses[]': v.optional(v.picklist(['triggered', 'resolved'])),
        sort_by: v.optional(
          v.picklist([
            'created_at',
            'resolved_at',
            'created_at:asc',
            'created_at:desc',
            'resolved_at:asc',
            'resolved_at:desc',
          ]),
        ),
        'include[]': v.optional(v.picklist(['services', 'first_trigger_log_entries', 'incidents'])),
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
  .put(
    '/incidents/:id/alerts',
    sValidator('param', v.object({ id: v.string() })),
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
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        alerts: v.pipe(
          v.array(AlertUpdateSchema),
          v.description('An array of alerts, including the parameters to update for each alert.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/alerts/:alert_id',
    sValidator('param', v.object({ id: v.string(), alert_id: v.string() })),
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
    '/incidents/:id/alerts/:alert_id',
    sValidator('param', v.object({ id: v.string(), alert_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator('json', v.object({ alert: AlertUpdateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/business_services/:business_service_id/impacts',
    sValidator('param', v.object({ id: v.string(), business_service_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      v.pipe(v.object({ relation: v.picklist(['impacted', 'not_impacted']) }), v.description('')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/business_services/impacts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/custom_fields/values',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/custom_fields/values',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ custom_fields: v.array(CustomFieldsEditableFieldValueSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/log_entries',
    sValidator('param', v.object({ id: v.string() })),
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
        time_zone: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        is_overview: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'include[]': v.optional(v.picklist(['incidents', 'services', 'channels', 'teams'])),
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
  .put(
    '/incidents/:id/merge',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        source_incidents: v.pipe(
          v.array(IncidentReferenceSchema),
          v.description(
            'The source incidents that will be merged into the target incident and resolved.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/notes',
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
    '/incidents/:id/notes',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        note: v.object({ content: v.pipe(v.string(), v.description('The note content')) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/notes/:note_id',
    sValidator('param', v.object({ id: v.string(), note_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        note: v.object({ content: v.pipe(v.string(), v.description('The note content')) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/:id/notes/:note_id',
    sValidator('param', v.object({ id: v.string(), note_id: v.string() })),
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
    '/incidents/:id/outlier_incident',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'additional_details[]': v.literal('incident'),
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
    '/incidents/:id/past_incidents',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(999),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .get(
    '/incidents/:id/related_change_events',
    sValidator('param', v.object({ id: v.string() })),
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
    '/incidents/:id/related_incidents',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ 'additional_details[]': v.literal('incident') }))),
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
    '/incidents/:id/responder_requests',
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
        requester_id: v.pipe(v.string(), v.description('The user id of the requester.')),
        message: v.pipe(v.string(), v.description('The message sent with the responder request.')),
        responder_request_targets: v.pipe(
          v.any(),
          v.description('The array of targets the responder request is sent to.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/responder_requests/cancel',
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
        requester_id: v.pipe(v.string(), v.description('The user id of the requester.')),
        responder_request_targets: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist(['user_reference', 'escalation_policy_reference']),
                v.description('The type of target (either a user or an escalation policy)'),
              ),
              id: v.pipe(v.string(), v.description('The id of the user or escalation policy')),
            }),
          ),
          v.description('The array of targets to cancel.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/reviews',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        cursor: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['started', 'in_review', 'completed'])),
          ),
        ),
        status_not: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['started', 'in_review', 'completed'])),
          ),
        ),
        status_not_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        has_open_action_items: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
  .get(
    '/incidents/reviews/action_items',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        cursor: v.optional(v.string()),
        assignee: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        assignee_not: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        assignee_not_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        status_not: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        status_not_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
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
  .get(
    '/incidents/:id/review',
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
    '/incidents/:id/review',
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
      v.partial(
        v.object({
          title: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The updated title of the Post-Incident Review.'),
          ),
          status: v.pipe(
            v.picklist(['started', 'in_review', 'completed']),
            v.description('The updated status of the Post-Incident Review.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/review',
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
        title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title of the Post-Incident Review.'),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/review/action_items',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        cursor: v.optional(v.string()),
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
    '/incidents/:id/review/markers',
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
        title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title of the marker.'),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
            ),
          ),
        ),
        notes: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
          v.description(
            'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/scribe_transcripts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({ format: v.optional(v.picklist(['enhanced', 'raw']), 'enhanced') }),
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
    '/incidents/:id/snooze',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        duration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(604800)),
          v.description(
            'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        message: v.pipe(v.string(), v.description('The message to be posted as a status update.')),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject to be sent for the custom html email status update. Required if sending custom html email.',
            ),
          ),
        ),
        html_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The html content to be sent for the custom html email status update. Required if sending custom html email.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/status_updates/subscribers',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates/subscribers',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      v.object({
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates/unsubscribe',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      v.object({
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types',
    sValidator(
      'query',
      v.object({ filter: v.optional(v.picklist(['enabled', 'disabled', 'all']), 'enabled') }),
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
    '/incidents/types',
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
        incident_type: v.pipe(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
              ),
            ),
            display_name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
              ),
            ),
            parent_type: v.pipe(
              v.string(),
              v.description(
                'The parent type of the Incident Type. Either name or id of the parent type can be used.',
              ),
            ),
            enabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
                ),
              ),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the Incident Type.'),
              ),
            ),
          }),
          v.description('Details of the incident type to be created.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name',
    sValidator('param', v.object({ type_id_or_name: v.string() })),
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
    '/incidents/types/:type_id_or_name',
    sValidator('param', v.object({ type_id_or_name: v.string() })),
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
        incident_type: v.pipe(
          v.partial(
            v.object({
              display_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('The display name of the Incident Type.'),
              ),
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
                ),
              ),
              description: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the Incident Type.'),
              ),
            }),
          ),
          v.description('Details of the incident type to be created.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields',
    sValidator('param', v.object({ type_id_or_name: v.string() })),
    sValidator('query', v.partial(v.object({ 'include[]': v.literal('field_options') }))),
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
    '/incidents/types/:type_id_or_name/custom_fields',
    sValidator('param', v.object({ type_id_or_name: v.string() })),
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
        field: v.pipe(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The name of the custom field.'),
            ),
            display_name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The display name of the Incident Type.'),
            ),
            data_type: v.pipe(v.string(), v.description('The data type of the custom field.')),
            field_type: v.pipe(
              v.picklist([
                'single_value',
                'single_value_fixed',
                'multi_value',
                'multi_value_fixed',
              ]),
              v.description('The field type of the custom field.'),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the custom field.'),
              ),
            ),
            enabled: v.optional(
              v.pipe(v.boolean(), v.description('Whether the custom field is enabled.')),
            ),
            default_value: v.optional(
              v.pipe(v.string(), v.description('The default value of the custom field.')),
            ),
            field_options: v.optional(
              v.pipe(
                v.array(CustomFieldsFieldOptionSchema),
                v.description(
                  'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
                ),
              ),
            ),
          }),
          v.description('Details of the custom field to be created.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    sValidator('param', v.object({ type_id_or_name: v.string(), field_id: v.string() })),
    sValidator('query', v.partial(v.object({ 'include[]': v.literal('field_options') }))),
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
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    sValidator('param', v.object({ type_id_or_name: v.string(), field_id: v.string() })),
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
        field: v.pipe(
          v.partial(
            v.object({
              display_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('The display name of the Incident Type.'),
              ),
              enabled: v.pipe(v.boolean(), v.description('Whether the Incident Type is enabled.')),
              default_value: v.pipe(
                v.string(),
                v.description('The default value of the custom field.'),
              ),
              description: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the custom field.'),
              ),
              field_options: v.pipe(
                v.array(CustomFieldsFieldOptionSchema),
                v.description(
                  'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
                ),
              ),
            }),
          ),
          v.description('Details of the custom field to be updated.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    sValidator('param', v.object({ type_id_or_name: v.string(), field_id: v.string() })),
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
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    sValidator('param', v.object({ type_id_or_name: v.string(), field_id: v.string() })),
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
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    sValidator('param', v.object({ type_id_or_name: v.string(), field_id: v.string() })),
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
        field_option: v.pipe(
          v.object({
            data: v.object({
              data_type: v.pipe(
                v.string(),
                v.description('The data type of the Field Option for the Custom Field.'),
              ),
              value: v.pipe(
                v.string(),
                v.description('The value of the Field Option for the Custom Field.'),
              ),
            }),
          }),
          v.description('Details of the field option to be created.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    sValidator(
      'param',
      v.object({ type_id_or_name: v.string(), field_option_id: v.string(), field_id: v.string() }),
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
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    sValidator(
      'param',
      v.object({ type_id_or_name: v.string(), field_option_id: v.string(), field_id: v.string() }),
    ),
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
        field_option: v.pipe(
          v.object({
            data: v.object({
              data_type: v.pipe(
                v.string(),
                v.description('The data type of the Field Option on the Custom Field.'),
              ),
              value: v.pipe(
                v.string(),
                v.description('The value of the Field Option on the Custom Field.'),
              ),
            }),
          }),
          v.description('Details of the field option on a custom field to be updated.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    sValidator(
      'param',
      v.object({ type_id_or_name: v.string(), field_option_id: v.string(), field_id: v.string() }),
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
    '/incidents/custom_fields',
    sValidator('query', v.partial(v.object({ 'include[]': v.literal('field_options') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/custom_fields',
    sValidator('json', v.object({ field: CustomFieldsFieldWithOptionsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields/:field_id',
    sValidator('param', v.object({ field_id: v.string() })),
    sValidator('query', v.partial(v.object({ 'include[]': v.literal('field_options') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/custom_fields/:field_id',
    sValidator('param', v.object({ field_id: v.string() })),
    sValidator('json', v.object({ field: CustomFieldsEditableFieldSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/custom_fields/:field_id',
    sValidator('param', v.object({ field_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields/:field_id/field_options',
    sValidator('param', v.object({ field_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/custom_fields/:field_id/field_options',
    sValidator('param', v.object({ field_id: v.string() })),
    sValidator('json', v.object({ field_option: CustomFieldsFieldOptionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    sValidator('param', v.object({ field_id: v.string(), field_option_id: v.string() })),
    sValidator('json', v.object({ field_option: CustomFieldsEditableFieldOptionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    sValidator('param', v.object({ field_id: v.string(), field_option_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
