import { t, type UnwrapSchema } from 'elysia'
import {
  AcknowledgeLogEntrySchema,
  AlertSchema,
  AlertUpdateSchema,
  AnnotateLogEntrySchema,
  AssignLogEntrySchema,
  ChangeEventSchema,
  ConferenceBridgeSchema,
  CursorPaginationSchema,
  CustomFieldValueChangeLogEntrySchema,
  CustomFieldsEditableFieldSchema,
  CustomFieldsEditableFieldOptionSchema,
  CustomFieldsEditableFieldValueSchema,
  CustomFieldsFieldSchema,
  CustomFieldsFieldOptionSchema,
  CustomFieldsFieldValueSchema,
  CustomFieldsFieldWithOptionsSchema,
  DelegateLogEntrySchema,
  EscalateLogEntrySchema,
  EscalationPolicyReferenceSchema,
  ExhaustEscalationPathLogEntrySchema,
  FieldValueChangeLogEntrySchema,
  ImpactSchema,
  IncidentSchema,
  IncidentBodySchema,
  IncidentNoteSchema,
  IncidentReferenceSchema,
  IncidentReviewSchema,
  IncidentReviewActionItemSchema,
  IncidentReviewListItemSchema,
  IncidentReviewMarkerSchema,
  IncidentTypeSchema,
  IncidentTypeCustomFieldWithOptionsSchema,
  IncidentTypeCustomFieldsSchema,
  IncidentTypeReferenceSchema,
  NotificationSubscriberSchema,
  NotificationSubscriberWithContextSchema,
  NotificationSubscriptionWithContextSchema,
  NotifyLogEntrySchema,
  PaginationSchema,
  PriorityReferenceSchema,
  ReachAckLimitLogEntrySchema,
  ReachTriggerLimitLogEntrySchema,
  RelatedIncidentMachineLearningRelationshipSchema,
  RelatedIncidentServiceDependencyRelationshipSchema,
  RepeatEscalationPathLogEntrySchema,
  ResolveLogEntrySchema,
  ResponderRequestSchema,
  ResponderRequestTargetReferenceSchema,
  ServiceReferenceSchema,
  SnoozeLogEntrySchema,
  StatusUpdateSchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
  UserReferenceSchema,
} from '../../components/schemas'

export const IncidentsModel = {
  listIncidentsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    date_range: t.Optional(t.Literal('all')),
    incident_key: t.Optional(t.String()),
    'service_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'team_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'user_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'urgencies[]': t.Optional(t.UnionEnum(['high', 'low'], { default: undefined })),
    time_zone: t.Optional(t.String()),
    'statuses[]': t.Optional(
      t.UnionEnum(['triggered', 'acknowledged', 'resolved'], { default: undefined }),
    ),
    sort_by: t.Optional(t.Array(t.String(), { maxItems: 2, uniqueItems: true })),
    'include[]': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    since: t.Optional(t.String()),
    until: t.Optional(t.String()),
  }),
  listIncidentsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ incidents: t.Array(IncidentSchema) }),
  ]),
  listIncidentsResponse400: t.Unknown(),
  listIncidentsResponse401: t.Unknown(),
  listIncidentsResponse402: t.Unknown(),
  listIncidentsResponse403: t.Unknown(),
  listIncidentsResponse429: t.Unknown(),
  updateIncidentsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  updateIncidentsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  updateIncidentsBody: t.Object({
    incidents: t.Array(
      t.Object({
        id: t.String({ description: 'The id of the incident to update.' }),
        type: t.UnionEnum(['incident', 'incident_reference'], {
          description: 'The incident type.',
          default: undefined,
        }),
        status: t.Optional(
          t.UnionEnum(['resolved', 'acknowledged', 'triggered'], {
            description:
              'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
            default: undefined,
          }),
        ),
        resolution: t.Optional(
          t.String({
            description:
              "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
          }),
        ),
        title: t.Optional(
          t.String({
            description:
              'A succinct description of the nature, symptoms, cause, or effect of the incident.',
          }),
        ),
        priority: t.Optional(
          t.Union(
            [
              t.Object({
                id: t.String({ description: 'The ID of the priority.' }),
                name: t.Optional(
                  t.String({ description: 'The user-provided short name of the priority.' }),
                ),
                type: t.UnionEnum(['priority', 'priority_reference'], {
                  description: 'The type of the reference.',
                  default: undefined,
                }),
              }),
              t.String({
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
        escalation_level: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Escalate the incident to this level in the escalation policy.',
          }),
        ),
        assignments: t.Optional(
          t.Array(t.Object({ assignee: t.Optional(UserReferenceSchema) }), {
            description: 'Assign the incident to these assignees.',
          }),
        ),
        incident_type: t.Optional(IncidentTypeReferenceSchema),
        escalation_policy: t.Optional(EscalationPolicyReferenceSchema),
        urgency: t.Optional(
          t.UnionEnum(['high', 'low'], {
            description: 'The urgency of the incident.',
            default: undefined,
          }),
        ),
        conference_bridge: t.Optional(ConferenceBridgeSchema),
      }),
      { description: 'An array of incidents, including the parameters to update.' },
    ),
  }),
  updateIncidentsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ incidents: t.Array(IncidentSchema) }),
  ]),
  updateIncidentsResponse400: t.Unknown(),
  updateIncidentsResponse401: t.Unknown(),
  updateIncidentsResponse403: t.Unknown(),
  updateIncidentsResponse413: t.Unknown(),
  updateIncidentsResponse429: t.Unknown(),
  createIncidentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  createIncidentBody: t.Object({
    incident: t.Object(
      {
        type: t.Literal('incident'),
        title: t.String({
          description:
            'A succinct description of the nature, symptoms, cause, or effect of the incident.',
        }),
        service: ServiceReferenceSchema,
        priority: t.Optional(PriorityReferenceSchema),
        urgency: t.Optional(
          t.UnionEnum(['high', 'low'], {
            description: 'The urgency of the incident',
            default: undefined,
          }),
        ),
        body: t.Optional(IncidentBodySchema),
        incident_key: t.Optional(
          t.String({
            description:
              'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
          }),
        ),
        assignments: t.Optional(
          t.Array(t.Object({ assignee: t.Optional(UserReferenceSchema) }), {
            description:
              'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
          }),
        ),
        incident_type: t.Optional(IncidentTypeReferenceSchema),
        escalation_policy: t.Optional(EscalationPolicyReferenceSchema),
        conference_bridge: t.Optional(ConferenceBridgeSchema),
      },
      { description: 'Details of the incident to be created.' },
    ),
  }),
  createIncidentResponse201: t.Object({ incident: IncidentSchema }),
  createIncidentResponse400: t.Unknown(),
  createIncidentResponse401: t.Unknown(),
  createIncidentResponse403: t.Unknown(),
  createIncidentResponse429: t.Unknown(),
  getIncidentParams: t.Object({ id: t.String() }),
  getIncidentQuery: t.Object({
    'include[]': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  }),
  getIncidentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getIncidentResponse200: t.Object({ incident: IncidentSchema }),
  getIncidentResponse400: t.Unknown(),
  getIncidentResponse401: t.Unknown(),
  getIncidentResponse403: t.Unknown(),
  getIncidentResponse404: t.Unknown(),
  getIncidentResponse429: t.Unknown(),
  updateIncidentParams: t.Object({ id: t.String() }),
  updateIncidentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  updateIncidentBody: t.Object({
    incident: t.Object(
      {
        type: t.UnionEnum(['incident', 'incident_reference'], {
          description: 'The incident type.',
          default: undefined,
        }),
        status: t.Optional(
          t.UnionEnum(['resolved', 'acknowledged', 'triggered'], {
            description:
              'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
            default: undefined,
          }),
        ),
        priority: t.Optional(
          t.Union(
            [
              t.Object({
                id: t.String({ description: 'The ID of the priority.' }),
                name: t.Optional(
                  t.String({ description: 'The user-provided short name of the priority.' }),
                ),
                type: t.UnionEnum(['priority', 'priority_reference'], {
                  description: 'The type of the reference.',
                  default: undefined,
                }),
              }),
              t.String({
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
        resolution: t.Optional(
          t.String({
            description:
              "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
          }),
        ),
        title: t.Optional(t.String({ description: 'The new title of the incident.' })),
        escalation_level: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Escalate the incident to this level in the escalation policy.',
          }),
        ),
        assignments: t.Optional(
          t.Array(t.Object({ assignee: t.Optional(UserReferenceSchema) }), {
            description: 'Assign the incident to these assignees.',
          }),
        ),
        incident_type: t.Optional(IncidentTypeReferenceSchema),
        escalation_policy: t.Optional(EscalationPolicyReferenceSchema),
        urgency: t.Optional(
          t.UnionEnum(['high', 'low'], {
            description: 'The urgency of the incident.',
            default: undefined,
          }),
        ),
        conference_bridge: t.Optional(ConferenceBridgeSchema),
        service: t.Optional(
          t.Object(
            {
              id: t.String({ description: 'The ID of the service.' }),
              type: t.Literal('service_reference', { description: 'The type of the reference.' }),
            },
            { description: 'Assign the incident to this service.' },
          ),
        ),
      },
      { description: 'The parameters of the incident to update.' },
    ),
  }),
  updateIncidentResponse200: t.Object({ incident: IncidentSchema }),
  updateIncidentResponse401: t.Unknown(),
  updateIncidentResponse403: t.Unknown(),
  updateIncidentResponse404: t.Unknown(),
  updateIncidentResponse429: t.Unknown(),
  listIncidentAlertsParams: t.Object({ id: t.String() }),
  listIncidentAlertsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    alert_key: t.Optional(t.String()),
    'statuses[]': t.Optional(t.UnionEnum(['triggered', 'resolved'], { default: undefined })),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'created_at',
          'resolved_at',
          'created_at:asc',
          'created_at:desc',
          'resolved_at:asc',
          'resolved_at:desc',
        ],
        { default: undefined },
      ),
    ),
    'include[]': t.Optional(
      t.UnionEnum(['services', 'first_trigger_log_entries', 'incidents'], { default: undefined }),
    ),
  }),
  listIncidentAlertsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentAlertsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ alerts: t.Array(AlertSchema) }),
  ]),
  listIncidentAlertsResponse400: t.Unknown(),
  listIncidentAlertsResponse401: t.Unknown(),
  listIncidentAlertsResponse403: t.Unknown(),
  listIncidentAlertsResponse429: t.Unknown(),
  updateIncidentAlertsParams: t.Object({ id: t.String() }),
  updateIncidentAlertsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  updateIncidentAlertsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  updateIncidentAlertsBody: t.Object({
    alerts: t.Array(AlertUpdateSchema, {
      description: 'An array of alerts, including the parameters to update for each alert.',
    }),
  }),
  updateIncidentAlertsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ alerts: t.Array(AlertSchema) }),
  ]),
  updateIncidentAlertsResponse400: t.Unknown(),
  updateIncidentAlertsResponse401: t.Unknown(),
  updateIncidentAlertsResponse403: t.Unknown(),
  updateIncidentAlertsResponse413: t.Unknown(),
  updateIncidentAlertsResponse429: t.Unknown(),
  getIncidentAlertParams: t.Object({ id: t.String(), alert_id: t.String() }),
  getIncidentAlertHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getIncidentAlertResponse200: t.Object({ alert: AlertSchema }),
  getIncidentAlertResponse400: t.Unknown(),
  getIncidentAlertResponse401: t.Unknown(),
  getIncidentAlertResponse403: t.Unknown(),
  getIncidentAlertResponse404: t.Unknown(),
  getIncidentAlertResponse429: t.Unknown(),
  updateIncidentAlertParams: t.Object({ id: t.String(), alert_id: t.String() }),
  updateIncidentAlertHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  updateIncidentAlertBody: t.Object({ alert: AlertUpdateSchema }),
  updateIncidentAlertResponse200: t.Object({ alert: AlertSchema }),
  updateIncidentAlertResponse401: t.Unknown(),
  updateIncidentAlertResponse403: t.Unknown(),
  updateIncidentAlertResponse404: t.Unknown(),
  updateIncidentAlertResponse429: t.Unknown(),
  putIncidentManualBusinessServiceAssociationParams: t.Object({
    id: t.String(),
    business_service_id: t.String(),
  }),
  putIncidentManualBusinessServiceAssociationHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  putIncidentManualBusinessServiceAssociationBody: t.Object(
    { relation: t.UnionEnum(['impacted', 'not_impacted'], { default: undefined }) },
    { description: '' },
  ),
  putIncidentManualBusinessServiceAssociationResponse200: t.Object(
    { relation: t.Optional(t.UnionEnum(['impacted', 'not_impacted'], { default: undefined })) },
    { description: '' },
  ),
  putIncidentManualBusinessServiceAssociationResponse400: t.Unknown(),
  putIncidentManualBusinessServiceAssociationResponse401: t.Unknown(),
  putIncidentManualBusinessServiceAssociationResponse403: t.Unknown(),
  putIncidentManualBusinessServiceAssociationResponse422: t.Unknown(),
  putIncidentManualBusinessServiceAssociationResponse429: t.Unknown(),
  getIncidentImpactedBusinessServicesParams: t.Object({ id: t.String() }),
  getIncidentImpactedBusinessServicesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getIncidentImpactedBusinessServicesResponse200: t.Intersect([
    CursorPaginationSchema,
    t.Object({ services: t.Optional(t.Array(ImpactSchema)) }),
  ]),
  getIncidentImpactedBusinessServicesResponse400: t.Unknown(),
  getIncidentImpactedBusinessServicesResponse401: t.Unknown(),
  getIncidentImpactedBusinessServicesResponse403: t.Unknown(),
  getIncidentImpactedBusinessServicesResponse422: t.Unknown(),
  getIncidentImpactedBusinessServicesResponse429: t.Unknown(),
  getIncidentFieldValuesParams: t.Object({ id: t.String() }),
  getIncidentFieldValuesResponse200: t.Object({
    custom_fields: t.Array(CustomFieldsFieldValueSchema),
  }),
  getIncidentFieldValuesResponse403: t.Unknown(),
  getIncidentFieldValuesResponse404: t.Unknown(),
  getIncidentFieldValuesResponse500: t.Unknown(),
  setIncidentFieldValuesParams: t.Object({ id: t.String() }),
  setIncidentFieldValuesBody: t.Object({
    custom_fields: t.Array(CustomFieldsEditableFieldValueSchema, {
      title: 'Array of Custom Field Values',
    }),
  }),
  setIncidentFieldValuesResponse201: t.Object({
    custom_fields: t.Array(CustomFieldsFieldValueSchema),
  }),
  setIncidentFieldValuesResponse403: t.Unknown(),
  setIncidentFieldValuesResponse404: t.Unknown(),
  setIncidentFieldValuesResponse500: t.Unknown(),
  listIncidentLogEntriesParams: t.Object({ id: t.String() }),
  listIncidentLogEntriesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    time_zone: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    is_overview: t.Optional(t.Boolean({ default: false })),
    'include[]': t.Optional(
      t.UnionEnum(['incidents', 'services', 'channels', 'teams'], { default: undefined }),
    ),
  }),
  listIncidentLogEntriesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentLogEntriesResponse200: t.Intersect([
    PaginationSchema,
    t.Object({
      log_entries: t.Array(
        t.Union([
          AcknowledgeLogEntrySchema,
          AnnotateLogEntrySchema,
          AssignLogEntrySchema,
          DelegateLogEntrySchema,
          EscalateLogEntrySchema,
          ExhaustEscalationPathLogEntrySchema,
          NotifyLogEntrySchema,
          ReachAckLimitLogEntrySchema,
          ReachTriggerLimitLogEntrySchema,
          RepeatEscalationPathLogEntrySchema,
          ResolveLogEntrySchema,
          SnoozeLogEntrySchema,
          TriggerLogEntrySchema,
          UnacknowledgeLogEntrySchema,
          UrgencyChangeLogEntrySchema,
          FieldValueChangeLogEntrySchema,
          CustomFieldValueChangeLogEntrySchema,
        ]),
      ),
    }),
  ]),
  listIncidentLogEntriesResponse400: t.Unknown(),
  listIncidentLogEntriesResponse401: t.Unknown(),
  listIncidentLogEntriesResponse403: t.Unknown(),
  listIncidentLogEntriesResponse404: t.Unknown(),
  listIncidentLogEntriesResponse429: t.Unknown(),
  mergeIncidentsParams: t.Object({ id: t.String() }),
  mergeIncidentsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  mergeIncidentsBody: t.Object({
    source_incidents: t.Array(IncidentReferenceSchema, {
      description:
        'The source incidents that will be merged into the target incident and resolved.',
    }),
  }),
  mergeIncidentsResponse200: t.Object({ incident: IncidentReferenceSchema }),
  mergeIncidentsResponse400: t.Unknown(),
  mergeIncidentsResponse401: t.Unknown(),
  mergeIncidentsResponse403: t.Unknown(),
  mergeIncidentsResponse404: t.Unknown(),
  mergeIncidentsResponse429: t.Unknown(),
  listIncidentNotesParams: t.Object({ id: t.String() }),
  listIncidentNotesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentNotesResponse200: t.Object({ notes: t.Array(IncidentNoteSchema) }),
  listIncidentNotesResponse400: t.Unknown(),
  listIncidentNotesResponse401: t.Unknown(),
  listIncidentNotesResponse403: t.Unknown(),
  listIncidentNotesResponse404: t.Unknown(),
  listIncidentNotesResponse429: t.Unknown(),
  createIncidentNoteParams: t.Object({ id: t.String() }),
  createIncidentNoteHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  createIncidentNoteBody: t.Object({
    note: t.Object({ content: t.String({ description: 'The note content' }) }),
  }),
  createIncidentNoteResponse200: t.Object({ note: IncidentNoteSchema }),
  createIncidentNoteResponse400: t.Unknown(),
  createIncidentNoteResponse401: t.Unknown(),
  createIncidentNoteResponse403: t.Unknown(),
  createIncidentNoteResponse404: t.Unknown(),
  createIncidentNoteResponse429: t.Unknown(),
  updateIncidentNoteParams: t.Object({ id: t.String(), note_id: t.String() }),
  updateIncidentNoteHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  updateIncidentNoteBody: t.Object({
    note: t.Object({ content: t.String({ description: 'The note content' }) }),
  }),
  updateIncidentNoteResponse200: t.Object({ note: IncidentNoteSchema }),
  updateIncidentNoteResponse400: t.Unknown(),
  updateIncidentNoteResponse401: t.Unknown(),
  updateIncidentNoteResponse403: t.Unknown(),
  updateIncidentNoteResponse404: t.Unknown(),
  deleteIncidentNoteParams: t.Object({ id: t.String(), note_id: t.String() }),
  deleteIncidentNoteHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteIncidentNoteResponse400: t.Unknown(),
  deleteIncidentNoteResponse401: t.Unknown(),
  deleteIncidentNoteResponse403: t.Unknown(),
  deleteIncidentNoteResponse404: t.Unknown(),
  getOutlierIncidentParams: t.Object({ id: t.String() }),
  getOutlierIncidentQuery: t.Object({
    since: t.Optional(t.Date()),
    'additional_details[]': t.Optional(t.Literal('incident')),
  }),
  getOutlierIncidentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getOutlierIncidentResponse200: t.Object(
    {
      outlier_incident: t.Optional(
        t.Object(
          {
            incident: t.Optional(IncidentSchema),
            incident_template: t.Optional(
              t.Object({
                id: t.ReadonlyOptional(t.String({ readOnly: true })),
                cluster_id: t.ReadonlyOptional(
                  t.String({
                    description: 'The cluster the Incident Template pattern belongs to',
                    readOnly: true,
                  }),
                ),
                mined_text: t.ReadonlyOptional(
                  t.String({
                    description: 'The Incident Template mined pattern text',
                    readOnly: true,
                  }),
                ),
              }),
            ),
          },
          {
            description:
              'Outlier Incident information calculated over the same Service as the given Incident.',
          },
        ),
      ),
    },
    { description: '' },
  ),
  getOutlierIncidentResponse400: t.Unknown(),
  getOutlierIncidentResponse403: t.Unknown(),
  getOutlierIncidentResponse404: t.Unknown(),
  getOutlierIncidentResponse429: t.Unknown(),
  getOutlierIncidentResponse500: t.Unknown(),
  getPastIncidentsParams: t.Object({ id: t.String() }),
  getPastIncidentsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 999, default: 5 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  getPastIncidentsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getPastIncidentsResponse200: t.Object(
    {
      past_incidents: t.Optional(
        t.Array(
          t.Object({
            incident: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({ description: 'The globally unique identifier of the incident' }),
                  ),
                  created_at: t.Optional(
                    t.String({ description: 'The date/time the incident was first triggered' }),
                  ),
                  self: t.Optional(
                    t.String({ description: 'The URL at which the object is accessible' }),
                  ),
                  title: t.Optional(
                    t.String({
                      description:
                        'The description of the nature, symptoms, cause, or effect of the incident',
                    }),
                  ),
                },
                { description: 'Incident model reference' },
              ),
            ),
            score: t.Optional(
              t.Number({
                description:
                  'The computed similarity score associated with the incident and parent incident ',
              }),
            ),
          }),
          { description: 'Aggregate of past incidents' },
        ),
      ),
      total: t.Optional(
        t.Number({
          description:
            'The total number of Past Incidents if the total parameter was set in the request',
        }),
      ),
      limit: t.Optional(t.Number({ description: 'The maximum number of Incidents requested' })),
    },
    { description: '' },
  ),
  getPastIncidentsResponse400: t.Unknown(),
  getPastIncidentsResponse403: t.Unknown(),
  getPastIncidentsResponse404: t.Unknown(),
  getPastIncidentsResponse500: t.Unknown(),
  listIncidentRelatedChangeEventsParams: t.Object({ id: t.String() }),
  listIncidentRelatedChangeEventsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listIncidentRelatedChangeEventsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentRelatedChangeEventsResponse200: t.Object({
    change_events: t.Optional(
      t.Array(
        t.Intersect([
          ChangeEventSchema,
          t.Object({
            correlation_reason: t.Optional(
              t.Object({
                reason: t.ReadonlyOptional(
                  t.UnionEnum(['most_recent', 'related_service', 'intelligent'], {
                    description:
                      'The reason a change event was determined to be related to the given incident.',
                    readOnly: true,
                    default: undefined,
                  }),
                ),
              }),
            ),
          }),
        ]),
      ),
    ),
  }),
  listIncidentRelatedChangeEventsResponse400: t.Unknown(),
  listIncidentRelatedChangeEventsResponse401: t.Unknown(),
  listIncidentRelatedChangeEventsResponse403: t.Unknown(),
  listIncidentRelatedChangeEventsResponse404: t.Unknown(),
  getRelatedIncidentsParams: t.Object({ id: t.String() }),
  getRelatedIncidentsQuery: t.Object({ 'additional_details[]': t.Optional(t.Literal('incident')) }),
  getRelatedIncidentsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getRelatedIncidentsResponse200: t.Object(
    {
      related_incidents: t.Optional(
        t.Array(
          t.Object({
            incident: t.Optional(IncidentSchema),
            relationships: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(
                    t.UnionEnum(['machine_learning_inferred', 'service_dependency'], {
                      description:
                        'The type of relationship. A relationship outlines the reason why two Incidents are considered related.',
                      default: undefined,
                    }),
                  ),
                  metadata: t.Optional(
                    t.Union([
                      RelatedIncidentMachineLearningRelationshipSchema,
                      RelatedIncidentServiceDependencyRelationshipSchema,
                    ]),
                  ),
                }),
                { description: 'A list of reasons for why the Incident is considered related.' },
              ),
            ),
          }),
          { description: 'A list of Related Incidents and their relationships.' },
        ),
      ),
    },
    { description: '' },
  ),
  getRelatedIncidentsResponse400: t.Unknown(),
  getRelatedIncidentsResponse403: t.Unknown(),
  getRelatedIncidentsResponse404: t.Unknown(),
  getRelatedIncidentsResponse429: t.Unknown(),
  getRelatedIncidentsResponse500: t.Unknown(),
  createIncidentResponderRequestParams: t.Object({ id: t.String() }),
  createIncidentResponderRequestHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createIncidentResponderRequestBody: t.Object({
    requester_id: t.String({ description: 'The user id of the requester.' }),
    message: t.String({ description: 'The message sent with the responder request.' }),
    responder_request_targets: t.Array(ResponderRequestTargetReferenceSchema, {
      description: 'The array of targets the responder request is sent to.',
    }),
  }),
  createIncidentResponderRequestResponse200: t.Object({
    responder_request: ResponderRequestSchema,
  }),
  createIncidentResponderRequestResponse400: t.Unknown(),
  createIncidentResponderRequestResponse401: t.Unknown(),
  createIncidentResponderRequestResponse403: t.Unknown(),
  createIncidentResponderRequestResponse404: t.Unknown(),
  createIncidentResponderRequestResponse429: t.Unknown(),
  cancelIncidentResponderRequestParams: t.Object({ id: t.String() }),
  cancelIncidentResponderRequestHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  cancelIncidentResponderRequestBody: t.Object({
    requester_id: t.String({ description: 'The user id of the requester.' }),
    responder_request_targets: t.Array(
      t.Object({
        type: t.UnionEnum(['user_reference', 'escalation_policy_reference'], {
          description: 'The type of target (either a user or an escalation policy)',
          default: undefined,
        }),
        id: t.String({ description: 'The id of the user or escalation policy' }),
      }),
      { description: 'The array of targets to cancel.' },
    ),
  }),
  cancelIncidentResponderRequestResponse200: t.Object({
    responder_request_targets: t.Array(
      t.Object({
        type: t.UnionEnum(['user_reference', 'escalation_policy_reference'], {
          description: 'The type of target (either a user or an escalation policy)',
          default: undefined,
        }),
        id: t.String({ description: 'The id of the user or escalation policy' }),
        result: t.UnionEnum(['cancelled', 'joined', 'declined', 'not_found'], {
          description: 'The result of the cancellation attempt',
          default: undefined,
        }),
      }),
      { description: 'The array of targets with their cancellation results.' },
    ),
  }),
  cancelIncidentResponderRequestResponse400: t.Unknown(),
  cancelIncidentResponderRequestResponse401: t.Unknown(),
  cancelIncidentResponderRequestResponse402: t.Unknown(),
  cancelIncidentResponderRequestResponse403: t.Unknown(),
  cancelIncidentResponderRequestResponse404: t.Unknown(),
  cancelIncidentResponderRequestResponse429: t.Unknown(),
  listIncidentReviewsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    cursor: t.Optional(t.String()),
    status: t.Optional(
      t.Array(t.UnionEnum(['started', 'in_review', 'completed'], { default: undefined })),
    ),
    status_not: t.Optional(
      t.Array(t.UnionEnum(['started', 'in_review', 'completed'], { default: undefined })),
    ),
    status_not_empty: t.Optional(t.Boolean()),
    created_since: t.Optional(t.Date()),
    created_until: t.Optional(t.Date()),
    has_open_action_items: t.Optional(t.Boolean()),
  }),
  listIncidentReviewsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentReviewsResponse200: t.Object({
    incident_reviews: t.Array(IncidentReviewListItemSchema),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of results per page requested.',
      }),
    ),
    more: t.Optional(
      t.Boolean({ description: 'Whether more Post-Incident Reviews exist after this page.' }),
    ),
    next_cursor: t.Optional(
      t.Union([
        t.String({
          description:
            'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  listIncidentReviewsResponse400: t.Unknown(),
  listIncidentReviewsResponse401: t.Unknown(),
  listIncidentReviewsResponse403: t.Unknown(),
  listIncidentReviewsResponse429: t.Unknown(),
  listAccountIncidentReviewActionItemsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    cursor: t.Optional(t.String()),
    assignee: t.Optional(t.Array(t.String())),
    assignee_not: t.Optional(t.Array(t.String())),
    assignee_not_empty: t.Optional(t.Boolean()),
    status: t.Optional(t.Array(t.String())),
    status_not: t.Optional(t.Array(t.String())),
    status_not_empty: t.Optional(t.Boolean()),
    created_since: t.Optional(t.Date()),
    created_until: t.Optional(t.Date()),
  }),
  listAccountIncidentReviewActionItemsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listAccountIncidentReviewActionItemsResponse200: t.Object({
    action_items: t.Array(IncidentReviewActionItemSchema),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of results per page requested.',
      }),
    ),
    more: t.Optional(
      t.Boolean({ description: 'Whether more action items exist after this page.' }),
    ),
    next_cursor: t.Optional(
      t.Union([
        t.String({
          description:
            'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  listAccountIncidentReviewActionItemsResponse400: t.Unknown(),
  listAccountIncidentReviewActionItemsResponse401: t.Unknown(),
  listAccountIncidentReviewActionItemsResponse403: t.Unknown(),
  listAccountIncidentReviewActionItemsResponse429: t.Unknown(),
  getIncidentReviewParams: t.Object({ id: t.String() }),
  getIncidentReviewHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getIncidentReviewResponse200: t.Object({ incident_review: IncidentReviewSchema }),
  getIncidentReviewResponse401: t.Unknown(),
  getIncidentReviewResponse403: t.Unknown(),
  getIncidentReviewResponse404: t.Unknown(),
  getIncidentReviewResponse429: t.Unknown(),
  updateIncidentReviewParams: t.Object({ id: t.String() }),
  updateIncidentReviewHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateIncidentReviewBody: t.Object({
    title: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The updated title of the Post-Incident Review.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['started', 'in_review', 'completed'], {
        description: 'The updated status of the Post-Incident Review.',
        default: undefined,
      }),
    ),
  }),
  updateIncidentReviewResponse200: t.Object({ incident_review: IncidentReviewSchema }),
  updateIncidentReviewResponse400: t.Unknown(),
  updateIncidentReviewResponse401: t.Unknown(),
  updateIncidentReviewResponse403: t.Unknown(),
  updateIncidentReviewResponse404: t.Unknown(),
  updateIncidentReviewResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  updateIncidentReviewResponse429: t.Unknown(),
  createIncidentReviewParams: t.Object({ id: t.String() }),
  createIncidentReviewHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createIncidentReviewBody: t.Object({
    title: t.String({ maxLength: 255, description: 'The title of the Post-Incident Review.' }),
    owner_user_id: t.Optional(
      t.String({
        description:
          'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
      }),
    ),
  }),
  createIncidentReviewResponse201: t.Object({ incident_review: IncidentReviewSchema }),
  createIncidentReviewResponse400: t.Unknown(),
  createIncidentReviewResponse401: t.Unknown(),
  createIncidentReviewResponse403: t.Unknown(),
  createIncidentReviewResponse429: t.Unknown(),
  listIncidentReviewActionItemsParams: t.Object({ id: t.String() }),
  listIncidentReviewActionItemsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    cursor: t.Optional(t.String()),
  }),
  listIncidentReviewActionItemsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentReviewActionItemsResponse200: t.Object({
    action_items: t.Array(IncidentReviewActionItemSchema),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of results per page requested.',
      }),
    ),
    more: t.Optional(
      t.Boolean({ description: 'Whether more action items exist after this page.' }),
    ),
    next_cursor: t.Optional(
      t.Union([
        t.String({
          description:
            'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  listIncidentReviewActionItemsResponse400: t.Unknown(),
  listIncidentReviewActionItemsResponse401: t.Unknown(),
  listIncidentReviewActionItemsResponse403: t.Unknown(),
  listIncidentReviewActionItemsResponse404: t.Unknown(),
  listIncidentReviewActionItemsResponse429: t.Unknown(),
  createIncidentReviewMarkerParams: t.Object({ id: t.String() }),
  createIncidentReviewMarkerHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createIncidentReviewMarkerBody: t.Object({
    title: t.String({ maxLength: 255, description: 'The title of the marker.' }),
    type: t.Optional(
      t.String({
        description: 'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
      }),
    ),
    notes: t.Array(t.String({ minLength: 1 }), {
      minItems: 1,
      description:
        'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
    }),
  }),
  createIncidentReviewMarkerResponse201: t.Object({ marker: IncidentReviewMarkerSchema }),
  createIncidentReviewMarkerResponse400: t.Unknown(),
  createIncidentReviewMarkerResponse401: t.Unknown(),
  createIncidentReviewMarkerResponse403: t.Unknown(),
  createIncidentReviewMarkerResponse404: t.Unknown(),
  createIncidentReviewMarkerResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  createIncidentReviewMarkerResponse429: t.Unknown(),
  getIncidentScribeTranscriptsParams: t.Object({ id: t.String() }),
  getIncidentScribeTranscriptsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['enhanced', 'raw'], { default: 'enhanced' })),
  }),
  getIncidentScribeTranscriptsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getIncidentScribeTranscriptsResponse200: t.Object({
    scribe_transcripts: t.Array(
      t.Object({
        scribe_id: t.String({ description: 'The ID of the Scribe.' }),
        format: t.UnionEnum(['enhanced', 'raw'], {
          description: 'The transcript format that `download_url` corresponds to.',
          default: undefined,
        }),
        started_at: t.Optional(t.Date({ description: 'The time the Scribe started.' })),
        ended_at: t.Optional(
          t.Union([t.Date({ description: 'The time the Scribe ended.' }), t.Null()]),
        ),
        download_url: t.Union([
          t.String({
            description:
              'A presigned URL to download the transcript. Expires after one hour. `null` if the transcript is not available.',
          }),
          t.Null(),
        ]),
      }),
      { description: 'The Scribe transcripts associated with the incident.' },
    ),
  }),
  getIncidentScribeTranscriptsResponse400: t.Unknown(),
  getIncidentScribeTranscriptsResponse401: t.Unknown(),
  getIncidentScribeTranscriptsResponse403: t.Unknown(),
  getIncidentScribeTranscriptsResponse404: t.Unknown(),
  getIncidentScribeTranscriptsResponse429: t.Unknown(),
  createIncidentSnoozeParams: t.Object({ id: t.String() }),
  createIncidentSnoozeHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  createIncidentSnoozeBody: t.Object({
    duration: t.Integer({
      minimum: 1,
      maximum: 604800,
      description:
        'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
    }),
  }),
  createIncidentSnoozeResponse201: t.Object({ incident: IncidentSchema }),
  createIncidentSnoozeResponse400: t.Unknown(),
  createIncidentSnoozeResponse401: t.Unknown(),
  createIncidentSnoozeResponse403: t.Unknown(),
  createIncidentSnoozeResponse404: t.Unknown(),
  createIncidentSnoozeResponse429: t.Unknown(),
  createIncidentStatusUpdateParams: t.Object({ id: t.String() }),
  createIncidentStatusUpdateHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  createIncidentStatusUpdateBody: t.Object({
    message: t.String({ description: 'The message to be posted as a status update.' }),
    subject: t.Optional(
      t.String({
        description:
          'The subject to be sent for the custom html email status update. Required if sending custom html email.',
      }),
    ),
    html_message: t.Optional(
      t.String({
        description:
          'The html content to be sent for the custom html email status update. Required if sending custom html email.',
      }),
    ),
  }),
  createIncidentStatusUpdateResponse200: t.Object({ status_update: StatusUpdateSchema }),
  createIncidentStatusUpdateResponse400: t.Unknown(),
  createIncidentStatusUpdateResponse401: t.Unknown(),
  createIncidentStatusUpdateResponse403: t.Unknown(),
  createIncidentStatusUpdateResponse404: t.Unknown(),
  createIncidentStatusUpdateResponse429: t.Unknown(),
  getIncidentNotificationSubscribersParams: t.Object({ id: t.String() }),
  getIncidentNotificationSubscribersHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getIncidentNotificationSubscribersResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ subscribers: t.Optional(t.Array(NotificationSubscriberWithContextSchema)) }),
    t.Object({
      account_id: t.Optional(
        t.String({ description: 'The ID of the account belonging to the subscriber entity' }),
      ),
    }),
  ]),
  getIncidentNotificationSubscribersResponse400: t.Unknown(),
  getIncidentNotificationSubscribersResponse401: t.Unknown(),
  getIncidentNotificationSubscribersResponse403: t.Unknown(),
  getIncidentNotificationSubscribersResponse422: t.Unknown(),
  getIncidentNotificationSubscribersResponse429: t.Unknown(),
  createIncidentNotificationSubscribersParams: t.Object({ id: t.String() }),
  createIncidentNotificationSubscribersHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  createIncidentNotificationSubscribersBody: t.Object({
    subscribers: t.Array(NotificationSubscriberSchema, { minItems: 1, uniqueItems: true }),
  }),
  createIncidentNotificationSubscribersResponse200: t.Object({
    subscriptions: t.Optional(t.Array(NotificationSubscriptionWithContextSchema)),
  }),
  createIncidentNotificationSubscribersResponse400: t.Unknown(),
  createIncidentNotificationSubscribersResponse401: t.Unknown(),
  createIncidentNotificationSubscribersResponse403: t.Unknown(),
  createIncidentNotificationSubscribersResponse422: t.Unknown(),
  removeIncidentNotificationSubscribersParams: t.Object({ id: t.String() }),
  removeIncidentNotificationSubscribersHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  removeIncidentNotificationSubscribersBody: t.Object({
    subscribers: t.Array(NotificationSubscriberSchema, { minItems: 1, uniqueItems: true }),
  }),
  removeIncidentNotificationSubscribersResponse200: t.Object({
    deleted_count: t.Number(),
    unauthorized_count: t.Number(),
    non_existent_count: t.Number(),
  }),
  removeIncidentNotificationSubscribersResponse401: t.Unknown(),
  removeIncidentNotificationSubscribersResponse403: t.Unknown(),
  removeIncidentNotificationSubscribersResponse404: t.Unknown(),
  removeIncidentNotificationSubscribersResponse422: t.Unknown(),
  listIncidentTypesQuery: t.Object({
    filter: t.Optional(t.UnionEnum(['enabled', 'disabled', 'all'], { default: 'enabled' })),
  }),
  listIncidentTypesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentTypesResponse200: t.Object({ incident_types: t.Array(IncidentTypeSchema) }),
  listIncidentTypesResponse400: t.Unknown(),
  listIncidentTypesResponse401: t.Unknown(),
  listIncidentTypesResponse402: t.Unknown(),
  listIncidentTypesResponse403: t.Unknown(),
  listIncidentTypesResponse404: t.Unknown(),
  listIncidentTypesResponse500: t.Unknown(),
  createIncidentTypeHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createIncidentTypeBody: t.Object({
    incident_type: t.Object(
      {
        name: t.String({
          maxLength: 50,
          description:
            'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
        }),
        display_name: t.String({
          maxLength: 50,
          description:
            'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
        }),
        parent_type: t.String({
          description:
            'The parent type of the Incident Type. Either name or id of the parent type can be used.',
        }),
        enabled: t.Optional(
          t.Boolean({
            description: 'Whether the Incident Type is enabled. Defaults to true if not provided.',
          }),
        ),
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'The description of the Incident Type.' }),
        ),
      },
      { description: 'Details of the incident type to be created.' },
    ),
  }),
  createIncidentTypeResponse201: t.Object({ incident_type: IncidentTypeSchema }),
  createIncidentTypeResponse400: t.Unknown(),
  createIncidentTypeResponse401: t.Unknown(),
  createIncidentTypeResponse403: t.Unknown(),
  createIncidentTypeResponse404: t.Unknown(),
  createIncidentTypeResponse500: t.Unknown(),
  getIncidentTypeParams: t.Object({ type_id_or_name: t.String() }),
  getIncidentTypeHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getIncidentTypeResponse200: t.Object({ incident_type: IncidentTypeSchema }),
  getIncidentTypeResponse400: t.Unknown(),
  getIncidentTypeResponse401: t.Unknown(),
  getIncidentTypeResponse402: t.Unknown(),
  getIncidentTypeResponse403: t.Unknown(),
  getIncidentTypeResponse404: t.Unknown(),
  getIncidentTypeResponse500: t.Unknown(),
  updateIncidentTypeParams: t.Object({ type_id_or_name: t.String() }),
  updateIncidentTypeHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateIncidentTypeBody: t.Object({
    incident_type: t.Object(
      {
        display_name: t.Optional(
          t.String({ maxLength: 50, description: 'The display name of the Incident Type.' }),
        ),
        enabled: t.Optional(
          t.Boolean({
            description: 'Whether the Incident Type is enabled. Defaults to true if not provided.',
          }),
        ),
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'The description of the Incident Type.' }),
        ),
      },
      { description: 'Details of the incident type to be created.' },
    ),
  }),
  updateIncidentTypeResponse200: t.Object({ incident_type: IncidentTypeSchema }),
  updateIncidentTypeResponse400: t.Unknown(),
  updateIncidentTypeResponse401: t.Unknown(),
  updateIncidentTypeResponse403: t.Unknown(),
  updateIncidentTypeResponse404: t.Unknown(),
  updateIncidentTypeResponse500: t.Unknown(),
  listIncidentTypeCustomFieldsParams: t.Object({ type_id_or_name: t.String() }),
  listIncidentTypeCustomFieldsQuery: t.Object({
    'include[]': t.Optional(t.Literal('field_options')),
  }),
  listIncidentTypeCustomFieldsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentTypeCustomFieldsResponse200: t.Object({
    fields: t.Array(IncidentTypeCustomFieldWithOptionsSchema),
  }),
  listIncidentTypeCustomFieldsResponse400: t.Unknown(),
  listIncidentTypeCustomFieldsResponse401: t.Unknown(),
  listIncidentTypeCustomFieldsResponse402: t.Unknown(),
  listIncidentTypeCustomFieldsResponse403: t.Unknown(),
  listIncidentTypeCustomFieldsResponse404: t.Unknown(),
  listIncidentTypeCustomFieldsResponse500: t.Unknown(),
  createIncidentTypeCustomFieldParams: t.Object({ type_id_or_name: t.String() }),
  createIncidentTypeCustomFieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createIncidentTypeCustomFieldBody: t.Object({
    field: t.Object(
      {
        name: t.String({ maxLength: 50, description: 'The name of the custom field.' }),
        display_name: t.String({
          maxLength: 50,
          description: 'The display name of the Incident Type.',
        }),
        data_type: t.String({ description: 'The data type of the custom field.' }),
        field_type: t.UnionEnum(
          ['single_value', 'single_value_fixed', 'multi_value', 'multi_value_fixed'],
          { description: 'The field type of the custom field.', default: undefined },
        ),
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'The description of the custom field.' }),
        ),
        enabled: t.Optional(t.Boolean({ description: 'Whether the custom field is enabled.' })),
        default_value: t.Optional(
          t.String({ description: 'The default value of the custom field.' }),
        ),
        field_options: t.Optional(
          t.Array(CustomFieldsFieldOptionSchema, {
            description:
              'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
          }),
        ),
      },
      { description: 'Details of the custom field to be created.' },
    ),
  }),
  createIncidentTypeCustomFieldResponse201: t.Object({ field: IncidentTypeCustomFieldsSchema }),
  createIncidentTypeCustomFieldResponse400: t.Unknown(),
  createIncidentTypeCustomFieldResponse401: t.Unknown(),
  createIncidentTypeCustomFieldResponse403: t.Unknown(),
  createIncidentTypeCustomFieldResponse404: t.Unknown(),
  createIncidentTypeCustomFieldResponse500: t.Unknown(),
  getIncidentTypeCustomFieldParams: t.Object({ type_id_or_name: t.String(), field_id: t.String() }),
  getIncidentTypeCustomFieldQuery: t.Object({
    'include[]': t.Optional(t.Literal('field_options')),
  }),
  getIncidentTypeCustomFieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getIncidentTypeCustomFieldResponse200: t.Object({
    field: IncidentTypeCustomFieldWithOptionsSchema,
  }),
  getIncidentTypeCustomFieldResponse400: t.Unknown(),
  getIncidentTypeCustomFieldResponse401: t.Unknown(),
  getIncidentTypeCustomFieldResponse402: t.Unknown(),
  getIncidentTypeCustomFieldResponse403: t.Unknown(),
  getIncidentTypeCustomFieldResponse404: t.Unknown(),
  getIncidentTypeCustomFieldResponse500: t.Unknown(),
  updateIncidentTypeCustomFieldParams: t.Object({
    type_id_or_name: t.String(),
    field_id: t.String(),
  }),
  updateIncidentTypeCustomFieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateIncidentTypeCustomFieldBody: t.Object({
    field: t.Object(
      {
        display_name: t.Optional(
          t.String({ maxLength: 50, description: 'The display name of the Incident Type.' }),
        ),
        enabled: t.Optional(t.Boolean({ description: 'Whether the Incident Type is enabled.' })),
        default_value: t.Optional(
          t.String({ description: 'The default value of the custom field.' }),
        ),
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'The description of the custom field.' }),
        ),
        field_options: t.Optional(
          t.Array(CustomFieldsFieldOptionSchema, {
            description:
              'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
          }),
        ),
      },
      { description: 'Details of the custom field to be updated.' },
    ),
  }),
  updateIncidentTypeCustomFieldResponse200: t.Object({
    field: IncidentTypeCustomFieldWithOptionsSchema,
  }),
  updateIncidentTypeCustomFieldResponse400: t.Unknown(),
  updateIncidentTypeCustomFieldResponse401: t.Unknown(),
  updateIncidentTypeCustomFieldResponse403: t.Unknown(),
  updateIncidentTypeCustomFieldResponse404: t.Unknown(),
  updateIncidentTypeCustomFieldResponse500: t.Unknown(),
  deleteIncidentTypeCustomFieldParams: t.Object({
    type_id_or_name: t.String(),
    field_id: t.String(),
  }),
  deleteIncidentTypeCustomFieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteIncidentTypeCustomFieldResponse400: t.Unknown(),
  deleteIncidentTypeCustomFieldResponse401: t.Unknown(),
  deleteIncidentTypeCustomFieldResponse403: t.Unknown(),
  deleteIncidentTypeCustomFieldResponse404: t.Unknown(),
  deleteIncidentTypeCustomFieldResponse500: t.Unknown(),
  listIncidentTypeCustomFieldParams: t.Object({
    type_id_or_name: t.String(),
    field_id: t.String(),
  }),
  listIncidentTypeCustomFieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentTypeCustomFieldResponse200: t.Object({
    field_options: t.Array(CustomFieldsFieldOptionSchema),
  }),
  listIncidentTypeCustomFieldResponse401: t.Unknown(),
  listIncidentTypeCustomFieldResponse403: t.Unknown(),
  listIncidentTypeCustomFieldResponse404: t.Unknown(),
  listIncidentTypeCustomFieldResponse500: t.Unknown(),
  createIncidentTypeCustomFieldFieldOptionsParams: t.Object({
    type_id_or_name: t.String(),
    field_id: t.String(),
  }),
  createIncidentTypeCustomFieldFieldOptionsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createIncidentTypeCustomFieldFieldOptionsBody: t.Object({
    field_option: t.Object(
      {
        data: t.Object({
          data_type: t.String({
            description: 'The data type of the Field Option for the Custom Field.',
          }),
          value: t.String({ description: 'The value of the Field Option for the Custom Field.' }),
        }),
      },
      { description: 'Details of the field option to be created.' },
    ),
  }),
  createIncidentTypeCustomFieldFieldOptionsResponse201: t.Object({
    field_option: CustomFieldsEditableFieldOptionSchema,
  }),
  createIncidentTypeCustomFieldFieldOptionsResponse400: t.Unknown(),
  createIncidentTypeCustomFieldFieldOptionsResponse401: t.Unknown(),
  createIncidentTypeCustomFieldFieldOptionsResponse403: t.Unknown(),
  createIncidentTypeCustomFieldFieldOptionsResponse404: t.Unknown(),
  createIncidentTypeCustomFieldFieldOptionsResponse500: t.Unknown(),
  getIncidentTypeCustomFieldFieldOptionsParams: t.Object({
    type_id_or_name: t.String(),
    field_option_id: t.String(),
    field_id: t.String(),
  }),
  getIncidentTypeCustomFieldFieldOptionsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getIncidentTypeCustomFieldFieldOptionsResponse200: t.Object({
    field_option: CustomFieldsEditableFieldOptionSchema,
  }),
  getIncidentTypeCustomFieldFieldOptionsResponse401: t.Unknown(),
  getIncidentTypeCustomFieldFieldOptionsResponse403: t.Unknown(),
  getIncidentTypeCustomFieldFieldOptionsResponse404: t.Unknown(),
  getIncidentTypeCustomFieldFieldOptionsResponse500: t.Unknown(),
  updateIncidentTypeCustomFieldFieldOptionParams: t.Object({
    type_id_or_name: t.String(),
    field_option_id: t.String(),
    field_id: t.String(),
  }),
  updateIncidentTypeCustomFieldFieldOptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateIncidentTypeCustomFieldFieldOptionBody: t.Object({
    field_option: t.Object(
      {
        data: t.Object({
          data_type: t.String({
            description: 'The data type of the Field Option on the Custom Field.',
          }),
          value: t.String({ description: 'The value of the Field Option on the Custom Field.' }),
        }),
      },
      { description: 'Details of the field option on a custom field to be updated.' },
    ),
  }),
  updateIncidentTypeCustomFieldFieldOptionResponse200: t.Object({
    field_option: CustomFieldsEditableFieldOptionSchema,
  }),
  updateIncidentTypeCustomFieldFieldOptionResponse400: t.Unknown(),
  updateIncidentTypeCustomFieldFieldOptionResponse401: t.Unknown(),
  updateIncidentTypeCustomFieldFieldOptionResponse403: t.Unknown(),
  updateIncidentTypeCustomFieldFieldOptionResponse404: t.Unknown(),
  updateIncidentTypeCustomFieldFieldOptionResponse500: t.Unknown(),
  deleteIncidentTypeCustomFieldFieldOptionParams: t.Object({
    type_id_or_name: t.String(),
    field_option_id: t.String(),
    field_id: t.String(),
  }),
  deleteIncidentTypeCustomFieldFieldOptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteIncidentTypeCustomFieldFieldOptionResponse400: t.Unknown(),
  deleteIncidentTypeCustomFieldFieldOptionResponse401: t.Unknown(),
  deleteIncidentTypeCustomFieldFieldOptionResponse403: t.Unknown(),
  deleteIncidentTypeCustomFieldFieldOptionResponse404: t.Unknown(),
  deleteIncidentTypeCustomFieldFieldOptionResponse500: t.Unknown(),
  listCustomFieldsFieldsQuery: t.Object({ 'include[]': t.Optional(t.Literal('field_options')) }),
  listCustomFieldsFieldsResponse200: t.Object({
    fields: t.Array(CustomFieldsFieldWithOptionsSchema),
  }),
  listCustomFieldsFieldsResponse400: t.Unknown(),
  listCustomFieldsFieldsResponse500: t.Unknown(),
  createCustomFieldsFieldBody: t.Object({ field: CustomFieldsFieldWithOptionsSchema }),
  createCustomFieldsFieldResponse201: t.Object({ field: CustomFieldsFieldWithOptionsSchema }),
  createCustomFieldsFieldResponse400: t.Unknown(),
  createCustomFieldsFieldResponse403: t.Unknown(),
  createCustomFieldsFieldResponse500: t.Unknown(),
  getCustomFieldsFieldParams: t.Object({ field_id: t.String() }),
  getCustomFieldsFieldQuery: t.Object({ 'include[]': t.Optional(t.Literal('field_options')) }),
  getCustomFieldsFieldResponse200: t.Object({ field: CustomFieldsFieldWithOptionsSchema }),
  getCustomFieldsFieldResponse403: t.Unknown(),
  getCustomFieldsFieldResponse404: t.Unknown(),
  getCustomFieldsFieldResponse500: t.Unknown(),
  updateCustomFieldsFieldParams: t.Object({ field_id: t.String() }),
  updateCustomFieldsFieldBody: t.Object({ field: CustomFieldsEditableFieldSchema }),
  updateCustomFieldsFieldResponse200: t.Object({ field: CustomFieldsFieldSchema }),
  updateCustomFieldsFieldResponse400: t.Unknown(),
  updateCustomFieldsFieldResponse403: t.Unknown(),
  updateCustomFieldsFieldResponse404: t.Unknown(),
  updateCustomFieldsFieldResponse500: t.Unknown(),
  deleteCustomFieldsFieldParams: t.Object({ field_id: t.String() }),
  deleteCustomFieldsFieldResponse400: t.Unknown(),
  deleteCustomFieldsFieldResponse403: t.Unknown(),
  deleteCustomFieldsFieldResponse404: t.Unknown(),
  deleteCustomFieldsFieldResponse500: t.Unknown(),
  listCustomFieldsFieldOptionsParams: t.Object({ field_id: t.String() }),
  listCustomFieldsFieldOptionsResponse200: t.Object({
    field_options: t.Array(CustomFieldsFieldOptionSchema),
  }),
  listCustomFieldsFieldOptionsResponse404: t.Unknown(),
  listCustomFieldsFieldOptionsResponse500: t.Unknown(),
  createCustomFieldsFieldOptionParams: t.Object({ field_id: t.String() }),
  createCustomFieldsFieldOptionBody: t.Object({ field_option: CustomFieldsFieldOptionSchema }),
  createCustomFieldsFieldOptionResponse201: t.Object({
    field_option: CustomFieldsFieldOptionSchema,
  }),
  createCustomFieldsFieldOptionResponse400: t.Unknown(),
  createCustomFieldsFieldOptionResponse403: t.Unknown(),
  createCustomFieldsFieldOptionResponse404: t.Unknown(),
  createCustomFieldsFieldOptionResponse500: t.Unknown(),
  updateCustomFieldsFieldOptionParams: t.Object({
    field_id: t.String(),
    field_option_id: t.String(),
  }),
  updateCustomFieldsFieldOptionBody: t.Object({
    field_option: CustomFieldsEditableFieldOptionSchema,
  }),
  updateCustomFieldsFieldOptionResponse200: t.Object({
    field_option: CustomFieldsFieldOptionSchema,
  }),
  updateCustomFieldsFieldOptionResponse400: t.Unknown(),
  updateCustomFieldsFieldOptionResponse403: t.Unknown(),
  updateCustomFieldsFieldOptionResponse404: t.Unknown(),
  updateCustomFieldsFieldOptionResponse500: t.Unknown(),
  deleteCustomFieldsFieldOptionParams: t.Object({
    field_id: t.String(),
    field_option_id: t.String(),
  }),
  deleteCustomFieldsFieldOptionResponse400: t.Unknown(),
  deleteCustomFieldsFieldOptionResponse403: t.Unknown(),
  deleteCustomFieldsFieldOptionResponse404: t.Unknown(),
  deleteCustomFieldsFieldOptionResponse500: t.Unknown(),
} as const

export type IncidentsModel = {
  [k in keyof typeof IncidentsModel]: UnwrapSchema<(typeof IncidentsModel)[k]>
}
