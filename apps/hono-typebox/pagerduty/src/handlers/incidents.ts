import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
        date_range: Type.Optional(Type.Literal('all')),
        incident_key: Type.Optional(Type.String()),
        'service_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        'team_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        'user_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        'urgencies[]': Type.Optional(Type.Union([Type.Literal('high'), Type.Literal('low')])),
        time_zone: Type.Optional(Type.String()),
        'statuses[]': Type.Optional(
          Type.Union([
            Type.Literal('triggered'),
            Type.Literal('acknowledged'),
            Type.Literal('resolved'),
          ]),
        ),
        sort_by: Type.Optional(Type.Array(Type.String(), { maxItems: 2, uniqueItems: true })),
        'include[]': Type.Optional(
          Type.Union([
            Type.Literal('acknowledgers'),
            Type.Literal('agents'),
            Type.Literal('assignees'),
            Type.Literal('conference_bridge'),
            Type.Literal('escalation_policies'),
            Type.Literal('first_trigger_log_entries'),
            Type.Literal('priorities'),
            Type.Literal('services'),
            Type.Literal('teams'),
            Type.Literal('users'),
          ]),
        ),
        since: Type.Optional(Type.String()),
        until: Type.Optional(Type.String()),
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
  .put(
    '/incidents',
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
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        incidents: Type.Array(
          Type.Object({
            id: Type.String({ description: 'The id of the incident to update.' }),
            type: Type.Union([Type.Literal('incident'), Type.Literal('incident_reference')], {
              description: 'The incident type.',
            }),
            status: Type.Optional(
              Type.Union(
                [Type.Literal('resolved'), Type.Literal('acknowledged'), Type.Literal('triggered')],
                {
                  description:
                    'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                },
              ),
            ),
            resolution: Type.Optional(
              Type.String({
                description:
                  "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
              }),
            ),
            title: Type.Optional(
              Type.String({
                description:
                  'A succinct description of the nature, symptoms, cause, or effect of the incident.',
              }),
            ),
            priority: Type.Optional(
              Type.Union(
                [
                  Type.Object({
                    id: Type.String({ description: 'The ID of the priority.' }),
                    name: Type.Optional(
                      Type.String({ description: 'The user-provided short name of the priority.' }),
                    ),
                    type: Type.Union(
                      [Type.Literal('priority'), Type.Literal('priority_reference')],
                      { description: 'The type of the reference.' },
                    ),
                  }),
                  Type.String({
                    description:
                      'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                  }),
                ],
                {
                  description:
                    'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                },
              ),
            ),
            escalation_level: Type.Optional(
              Type.Integer({
                description: 'Escalate the incident to this level in the escalation policy.',
              }),
            ),
            assignments: Type.Optional(
              Type.Array(Type.Object({ assignee: Type.Optional(UserReferenceSchema) }), {
                description: 'Assign the incident to these assignees.',
              }),
            ),
            incident_type: Type.Optional(IncidentTypeReferenceSchema),
            escalation_policy: Type.Optional(EscalationPolicyReferenceSchema),
            urgency: Type.Optional(
              Type.Union([Type.Literal('high'), Type.Literal('low')], {
                description: 'The urgency of the incident.',
              }),
            ),
            conference_bridge: Type.Optional(ConferenceBridgeSchema),
          }),
          { description: 'An array of incidents, including the parameters to update.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        incident: Type.Object(
          {
            type: Type.Literal('incident'),
            title: Type.String({
              description:
                'A succinct description of the nature, symptoms, cause, or effect of the incident.',
            }),
            service: ServiceReferenceSchema,
            priority: Type.Optional(PriorityReferenceSchema),
            urgency: Type.Optional(
              Type.Union([Type.Literal('high'), Type.Literal('low')], {
                description: 'The urgency of the incident',
              }),
            ),
            body: Type.Optional(IncidentBodySchema),
            incident_key: Type.Optional(
              Type.String({
                description:
                  'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
              }),
            ),
            assignments: Type.Optional(
              Type.Array(Type.Object({ assignee: Type.Optional(UserReferenceSchema) }), {
                description:
                  'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
              }),
            ),
            incident_type: Type.Optional(IncidentTypeReferenceSchema),
            escalation_policy: Type.Optional(EscalationPolicyReferenceSchema),
            conference_bridge: Type.Optional(ConferenceBridgeSchema),
          },
          { description: 'Details of the incident to be created.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'include[]': Type.Optional(
          Type.Union([
            Type.Literal('acknowledgers'),
            Type.Literal('agents'),
            Type.Literal('assignees'),
            Type.Literal('conference_bridge'),
            Type.Literal('custom_fields'),
            Type.Literal('escalation_policies'),
            Type.Literal('first_trigger_log_entries'),
            Type.Literal('priorities'),
            Type.Literal('services'),
            Type.Literal('teams'),
            Type.Literal('users'),
          ]),
        ),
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
  .put(
    '/incidents/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        incident: Type.Object(
          {
            type: Type.Union([Type.Literal('incident'), Type.Literal('incident_reference')], {
              description: 'The incident type.',
            }),
            status: Type.Optional(
              Type.Union(
                [Type.Literal('resolved'), Type.Literal('acknowledged'), Type.Literal('triggered')],
                {
                  description:
                    'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                },
              ),
            ),
            priority: Type.Optional(
              Type.Union(
                [
                  Type.Object({
                    id: Type.String({ description: 'The ID of the priority.' }),
                    name: Type.Optional(
                      Type.String({ description: 'The user-provided short name of the priority.' }),
                    ),
                    type: Type.Union(
                      [Type.Literal('priority'), Type.Literal('priority_reference')],
                      { description: 'The type of the reference.' },
                    ),
                  }),
                  Type.String({
                    description:
                      'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                  }),
                ],
                {
                  description:
                    'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                },
              ),
            ),
            resolution: Type.Optional(
              Type.String({
                description:
                  "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
              }),
            ),
            title: Type.Optional(Type.String({ description: 'The new title of the incident.' })),
            escalation_level: Type.Optional(
              Type.Integer({
                description: 'Escalate the incident to this level in the escalation policy.',
              }),
            ),
            assignments: Type.Optional(
              Type.Array(Type.Object({ assignee: Type.Optional(UserReferenceSchema) }), {
                description: 'Assign the incident to these assignees.',
              }),
            ),
            incident_type: Type.Optional(IncidentTypeReferenceSchema),
            escalation_policy: Type.Optional(EscalationPolicyReferenceSchema),
            urgency: Type.Optional(
              Type.Union([Type.Literal('high'), Type.Literal('low')], {
                description: 'The urgency of the incident.',
              }),
            ),
            conference_bridge: Type.Optional(ConferenceBridgeSchema),
            service: Type.Optional(
              Type.Object(
                {
                  id: Type.String({ description: 'The ID of the service.' }),
                  type: Type.Literal('service_reference', {
                    description: 'The type of the reference.',
                  }),
                },
                { description: 'Assign the incident to this service.' },
              ),
            ),
          },
          { description: 'The parameters of the incident to update.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/alerts',
    tbValidator('param', Type.Object({ id: Type.String() })),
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
        alert_key: Type.Optional(Type.String()),
        'statuses[]': Type.Optional(
          Type.Union([Type.Literal('triggered'), Type.Literal('resolved')]),
        ),
        sort_by: Type.Optional(
          Type.Union([
            Type.Literal('created_at'),
            Type.Literal('resolved_at'),
            Type.Literal('created_at:asc'),
            Type.Literal('created_at:desc'),
            Type.Literal('resolved_at:asc'),
            Type.Literal('resolved_at:desc'),
          ]),
        ),
        'include[]': Type.Optional(
          Type.Union([
            Type.Literal('services'),
            Type.Literal('first_trigger_log_entries'),
            Type.Literal('incidents'),
          ]),
        ),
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
  .put(
    '/incidents/:id/alerts',
    tbValidator('param', Type.Object({ id: Type.String() })),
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
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        alerts: Type.Array(AlertUpdateSchema, {
          description: 'An array of alerts, including the parameters to update for each alert.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/alerts/:alert_id',
    tbValidator('param', Type.Object({ id: Type.String(), alert_id: Type.String() })),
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
    '/incidents/:id/alerts/:alert_id',
    tbValidator('param', Type.Object({ id: Type.String(), alert_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator('json', Type.Object({ alert: AlertUpdateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/business_services/:business_service_id/impacts',
    tbValidator('param', Type.Object({ id: Type.String(), business_service_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { relation: Type.Union([Type.Literal('impacted'), Type.Literal('not_impacted')]) },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/business_services/impacts',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/custom_fields/values',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/custom_fields/values',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ custom_fields: Type.Array(CustomFieldsEditableFieldValueSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/log_entries',
    tbValidator('param', Type.Object({ id: Type.String() })),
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
        time_zone: Type.Optional(Type.String()),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        is_overview: Type.Optional(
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
        'include[]': Type.Optional(
          Type.Union([
            Type.Literal('incidents'),
            Type.Literal('services'),
            Type.Literal('channels'),
            Type.Literal('teams'),
          ]),
        ),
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
  .put(
    '/incidents/:id/merge',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        source_incidents: Type.Array(IncidentReferenceSchema, {
          description:
            'The source incidents that will be merged into the target incident and resolved.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/notes',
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
    '/incidents/:id/notes',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        note: Type.Object({ content: Type.String({ description: 'The note content' }) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/notes/:note_id',
    tbValidator('param', Type.Object({ id: Type.String(), note_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        note: Type.Object({ content: Type.String({ description: 'The note content' }) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/:id/notes/:note_id',
    tbValidator('param', Type.Object({ id: Type.String(), note_id: Type.String() })),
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
    '/incidents/:id/outlier_incident',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        'additional_details[]': Type.Optional(Type.Literal('incident')),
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
    '/incidents/:id/past_incidents',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 999,
              () => 'must be <= 999',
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
    '/incidents/:id/related_change_events',
    tbValidator('param', Type.Object({ id: Type.String() })),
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
    '/incidents/:id/related_incidents',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'additional_details[]': Type.Optional(Type.Literal('incident')) }),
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
    '/incidents/:id/responder_requests',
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
        requester_id: Type.String({ description: 'The user id of the requester.' }),
        message: Type.String({ description: 'The message sent with the responder request.' }),
        responder_request_targets: Type.Any({
          description: 'The array of targets the responder request is sent to.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/:id/responder_requests/cancel',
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
        requester_id: Type.String({ description: 'The user id of the requester.' }),
        responder_request_targets: Type.Array(
          Type.Object({
            type: Type.Union(
              [Type.Literal('user_reference'), Type.Literal('escalation_policy_reference')],
              { description: 'The type of target (either a user or an escalation policy)' },
            ),
            id: Type.String({ description: 'The id of the user or escalation policy' }),
          }),
          { description: 'The array of targets to cancel.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/reviews',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('started'),
              Type.Literal('in_review'),
              Type.Literal('completed'),
            ]),
          ),
        ),
        status_not: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('started'),
              Type.Literal('in_review'),
              Type.Literal('completed'),
            ]),
          ),
        ),
        status_not_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_since: Type.Optional(Type.String({ format: 'date-time' })),
        created_until: Type.Optional(Type.String({ format: 'date-time' })),
        has_open_action_items: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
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
    '/incidents/reviews/action_items',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        assignee: Type.Optional(Type.Array(Type.String())),
        assignee_not: Type.Optional(Type.Array(Type.String())),
        assignee_not_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        status: Type.Optional(Type.Array(Type.String())),
        status_not: Type.Optional(Type.Array(Type.String())),
        status_not_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_since: Type.Optional(Type.String({ format: 'date-time' })),
        created_until: Type.Optional(Type.String({ format: 'date-time' })),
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
    '/incidents/:id/review',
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
    '/incidents/:id/review',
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
        title: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The updated title of the Post-Incident Review.',
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [Type.Literal('started'), Type.Literal('in_review'), Type.Literal('completed')],
            { description: 'The updated status of the Post-Incident Review.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/review',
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
        title: Type.String({
          maxLength: 255,
          description: 'The title of the Post-Incident Review.',
        }),
        owner_user_id: Type.Optional(
          Type.String({
            description:
              'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/review/action_items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/incidents/:id/review/markers',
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
        title: Type.String({ maxLength: 255, description: 'The title of the marker.' }),
        type: Type.Optional(
          Type.String({
            description:
              'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
          }),
        ),
        notes: Type.Array(Type.String({ minLength: 1 }), {
          minItems: 1,
          description:
            'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/scribe_transcripts',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('enhanced'), Type.Literal('raw')], { default: 'enhanced' }),
        ),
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
    '/incidents/:id/snooze',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        duration: Type.Integer({
          minimum: 1,
          maximum: 604800,
          description:
            'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
        from: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        message: Type.String({ description: 'The message to be posted as a status update.' }),
        subject: Type.Optional(
          Type.String({
            description:
              'The subject to be sent for the custom html email status update. Required if sending custom html email.',
          }),
        ),
        html_message: Type.Optional(
          Type.String({
            description:
              'The html content to be sent for the custom html email status update. Required if sending custom html email.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/:id/status_updates/subscribers',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates/subscribers',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        subscribers: Type.Array(NotificationSubscriberSchema, { minItems: 1, uniqueItems: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/:id/status_updates/unsubscribe',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        subscribers: Type.Array(NotificationSubscriberSchema, { minItems: 1, uniqueItems: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Union([Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('all')], {
            default: 'enabled',
          }),
        ),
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
    '/incidents/types',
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
        incident_type: Type.Object(
          {
            name: Type.String({
              maxLength: 50,
              description:
                'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
            }),
            display_name: Type.String({
              maxLength: 50,
              description:
                'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
            }),
            parent_type: Type.String({
              description:
                'The parent type of the Incident Type. Either name or id of the parent type can be used.',
            }),
            enabled: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              }),
            ),
            description: Type.Optional(
              Type.String({
                maxLength: 1000,
                description: 'The description of the Incident Type.',
              }),
            ),
          },
          { description: 'Details of the incident type to be created.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name',
    tbValidator('param', Type.Object({ type_id_or_name: Type.String() })),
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
    '/incidents/types/:type_id_or_name',
    tbValidator('param', Type.Object({ type_id_or_name: Type.String() })),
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
        incident_type: Type.Object(
          {
            display_name: Type.Optional(
              Type.String({ maxLength: 50, description: 'The display name of the Incident Type.' }),
            ),
            enabled: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              }),
            ),
            description: Type.Optional(
              Type.String({
                maxLength: 1000,
                description: 'The description of the Incident Type.',
              }),
            ),
          },
          { description: 'Details of the incident type to be created.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields',
    tbValidator('param', Type.Object({ type_id_or_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'include[]': Type.Optional(Type.Literal('field_options')) }),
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
    '/incidents/types/:type_id_or_name/custom_fields',
    tbValidator('param', Type.Object({ type_id_or_name: Type.String() })),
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
        field: Type.Object(
          {
            name: Type.String({ maxLength: 50, description: 'The name of the custom field.' }),
            display_name: Type.String({
              maxLength: 50,
              description: 'The display name of the Incident Type.',
            }),
            data_type: Type.String({ description: 'The data type of the custom field.' }),
            field_type: Type.Union(
              [
                Type.Literal('single_value'),
                Type.Literal('single_value_fixed'),
                Type.Literal('multi_value'),
                Type.Literal('multi_value_fixed'),
              ],
              { description: 'The field type of the custom field.' },
            ),
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'The description of the custom field.' }),
            ),
            enabled: Type.Optional(
              Type.Boolean({ description: 'Whether the custom field is enabled.' }),
            ),
            default_value: Type.Optional(
              Type.String({ description: 'The default value of the custom field.' }),
            ),
            field_options: Type.Optional(
              Type.Array(CustomFieldsFieldOptionSchema, {
                description:
                  'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
              }),
            ),
          },
          { description: 'Details of the custom field to be created.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    tbValidator('param', Type.Object({ type_id_or_name: Type.String(), field_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'include[]': Type.Optional(Type.Literal('field_options')) }),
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
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    tbValidator('param', Type.Object({ type_id_or_name: Type.String(), field_id: Type.String() })),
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
        field: Type.Object(
          {
            display_name: Type.Optional(
              Type.String({ maxLength: 50, description: 'The display name of the Incident Type.' }),
            ),
            enabled: Type.Optional(
              Type.Boolean({ description: 'Whether the Incident Type is enabled.' }),
            ),
            default_value: Type.Optional(
              Type.String({ description: 'The default value of the custom field.' }),
            ),
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'The description of the custom field.' }),
            ),
            field_options: Type.Optional(
              Type.Array(CustomFieldsFieldOptionSchema, {
                description:
                  'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
              }),
            ),
          },
          { description: 'Details of the custom field to be updated.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    tbValidator('param', Type.Object({ type_id_or_name: Type.String(), field_id: Type.String() })),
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
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    tbValidator('param', Type.Object({ type_id_or_name: Type.String(), field_id: Type.String() })),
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
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    tbValidator('param', Type.Object({ type_id_or_name: Type.String(), field_id: Type.String() })),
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
        field_option: Type.Object(
          {
            data: Type.Object({
              data_type: Type.String({
                description: 'The data type of the Field Option for the Custom Field.',
              }),
              value: Type.String({
                description: 'The value of the Field Option for the Custom Field.',
              }),
            }),
          },
          { description: 'Details of the field option to be created.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    tbValidator(
      'param',
      Type.Object({
        type_id_or_name: Type.String(),
        field_option_id: Type.String(),
        field_id: Type.String(),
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
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    tbValidator(
      'param',
      Type.Object({
        type_id_or_name: Type.String(),
        field_option_id: Type.String(),
        field_id: Type.String(),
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
    tbValidator(
      'json',
      Type.Object({
        field_option: Type.Object(
          {
            data: Type.Object({
              data_type: Type.String({
                description: 'The data type of the Field Option on the Custom Field.',
              }),
              value: Type.String({
                description: 'The value of the Field Option on the Custom Field.',
              }),
            }),
          },
          { description: 'Details of the field option on a custom field to be updated.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    tbValidator(
      'param',
      Type.Object({
        type_id_or_name: Type.String(),
        field_option_id: Type.String(),
        field_id: Type.String(),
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
    '/incidents/custom_fields',
    tbValidator(
      'query',
      Type.Object({ 'include[]': Type.Optional(Type.Literal('field_options')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/custom_fields',
    tbValidator('json', Type.Object({ field: CustomFieldsFieldWithOptionsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields/:field_id',
    tbValidator('param', Type.Object({ field_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'include[]': Type.Optional(Type.Literal('field_options')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/custom_fields/:field_id',
    tbValidator('param', Type.Object({ field_id: Type.String() })),
    tbValidator('json', Type.Object({ field: CustomFieldsEditableFieldSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/custom_fields/:field_id',
    tbValidator('param', Type.Object({ field_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/incidents/custom_fields/:field_id/field_options',
    tbValidator('param', Type.Object({ field_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/incidents/custom_fields/:field_id/field_options',
    tbValidator('param', Type.Object({ field_id: Type.String() })),
    tbValidator('json', Type.Object({ field_option: CustomFieldsFieldOptionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    tbValidator('param', Type.Object({ field_id: Type.String(), field_option_id: Type.String() })),
    tbValidator('json', Type.Object({ field_option: CustomFieldsEditableFieldOptionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    tbValidator('param', Type.Object({ field_id: Type.String(), field_option_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
