import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  CustomFieldsEditableFieldOptionSchema,
  CustomFieldsEditableFieldSchema,
  CustomFieldsEditableFieldValueSchema,
  CustomFieldsFieldOptionSchema,
  CustomFieldsFieldSchema,
  CustomFieldsFieldValueSchema,
  CustomFieldsFieldWithOptionsSchema,
  DelegateLogEntrySchema,
  EscalateLogEntrySchema,
  EscalationPolicyReferenceSchema,
  ExhaustEscalationPathLogEntrySchema,
  FieldValueChangeLogEntrySchema,
  ImpactSchema,
  IncidentBodySchema,
  IncidentNoteSchema,
  IncidentReferenceSchema,
  IncidentReviewActionItemSchema,
  IncidentReviewListItemSchema,
  IncidentReviewMarkerSchema,
  IncidentReviewSchema,
  IncidentSchema,
  IncidentTypeCustomFieldWithOptionsSchema,
  IncidentTypeCustomFieldsSchema,
  IncidentTypeReferenceSchema,
  IncidentTypeSchema,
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
  ServiceReferenceSchema,
  SnoozeLogEntrySchema,
  StatusUpdateSchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
  UserReferenceSchema,
} from '../components'

const t = initTRPC.create()

export const incidentsRouter = t.router({
  getIncidents: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'date_range?': "'all'",
        'incident_key?': 'string',
        'service_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'team_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'user_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'urgencies[]?': "'high' | 'low'",
        'time_zone?': 'string',
        'statuses[]?': "'triggered' | 'acknowledged' | 'resolved'",
        'sort_by?': type('string[]')
          .and(type('unknown[] <= 2'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'include[]?':
          "'acknowledgers' | 'agents' | 'assignees' | 'conference_bridge' | 'escalation_policies' | 'first_trigger_log_entries' | 'priorities' | 'services' | 'teams' | 'users'",
        'since?': 'string',
        'until?': 'string',
      }),
    )
    .output(type(PaginationSchema).and(type({ incidents: type(IncidentSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidents: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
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
    )
    .output(type(PaginationSchema).and(type({ incidents: type(IncidentSchema).array() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidents: t.procedure
    .input(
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
    )
    .output(type({ incident: IncidentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsId: t.procedure
    .input(
      type({
        id: 'string',
        'include[]?':
          "'acknowledgers' | 'agents' | 'assignees' | 'conference_bridge' | 'custom_fields' | 'escalation_policies' | 'first_trigger_log_entries' | 'priorities' | 'services' | 'teams' | 'users'",
      }),
    )
    .output(type({ incident: IncidentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsId: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .output(type({ incident: IncidentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdAlerts: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        id: 'string',
        'alert_key?': 'string',
        'statuses[]?': "'triggered' | 'resolved'",
        'sort_by?':
          "'created_at' | 'resolved_at' | 'created_at:asc' | 'created_at:desc' | 'resolved_at:asc' | 'resolved_at:desc'",
        'include[]?': "'services' | 'first_trigger_log_entries' | 'incidents'",
      }),
    )
    .output(type(PaginationSchema).and(type({ alerts: type(AlertSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdAlerts: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        id: 'string',
        alerts: type(AlertUpdateSchema)
          .array()
          .describe('An array of alerts, including the parameters to update for each alert.'),
      }),
    )
    .output(type(PaginationSchema).and(type({ alerts: type(AlertSchema).array() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdAlertsAlertId: t.procedure
    .input(type({ id: 'string', alert_id: 'string' }))
    .output(type({ alert: AlertSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdAlertsAlertId: t.procedure
    .input(type({ id: 'string', alert_id: 'string', alert: AlertUpdateSchema }))
    .output(type({ alert: AlertSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdBusinessServicesBusinessServiceIdImpacts: t.procedure
    .input(
      type({
        id: 'string',
        business_service_id: 'string',
        relation: "'impacted' | 'not_impacted'",
      }),
    )
    .output(type({ 'relation?': "'impacted' | 'not_impacted'" }).describe(''))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdBusinessServicesImpacts: t.procedure
    .input(type({ id: 'string' }))
    .output(type(CursorPaginationSchema).and(type({ 'services?': type(ImpactSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdCustomFieldsValues: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ custom_fields: type(CustomFieldsFieldValueSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdCustomFieldsValues: t.procedure
    .input(
      type({ id: 'string', custom_fields: type(CustomFieldsEditableFieldValueSchema).array() }),
    )
    .output(type({ custom_fields: type(CustomFieldsFieldValueSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdLogEntries: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        id: 'string',
        'time_zone?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_overview?': 'boolean',
        'include[]?': "'incidents' | 'services' | 'channels' | 'teams'",
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          log_entries: type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(AcknowledgeLogEntrySchema).or(
                                            AnnotateLogEntrySchema,
                                          ),
                                        ).or(AssignLogEntrySchema),
                                      ).or(DelegateLogEntrySchema),
                                    ).or(EscalateLogEntrySchema),
                                  ).or(ExhaustEscalationPathLogEntrySchema),
                                ).or(NotifyLogEntrySchema),
                              ).or(ReachAckLimitLogEntrySchema),
                            ).or(ReachTriggerLimitLogEntrySchema),
                          ).or(RepeatEscalationPathLogEntrySchema),
                        ).or(ResolveLogEntrySchema),
                      ).or(SnoozeLogEntrySchema),
                    ).or(TriggerLogEntrySchema),
                  ).or(UnacknowledgeLogEntrySchema),
                ).or(UrgencyChangeLogEntrySchema),
              ).or(FieldValueChangeLogEntrySchema),
            ).or(CustomFieldValueChangeLogEntrySchema),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdMerge: t.procedure
    .input(
      type({
        id: 'string',
        source_incidents: type(IncidentReferenceSchema)
          .array()
          .describe(
            'The source incidents that will be merged into the target incident and resolved.',
          ),
      }),
    )
    .output(type({ incident: IncidentReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdNotes: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ notes: type(IncidentNoteSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdNotes: t.procedure
    .input(
      type({ id: 'string', note: type({ content: type('string').describe('The note content') }) }),
    )
    .output(type({ note: IncidentNoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdNotesNoteId: t.procedure
    .input(
      type({
        id: 'string',
        note_id: 'string',
        note: type({ content: type('string').describe('The note content') }),
      }),
    )
    .output(type({ note: IncidentNoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsIdNotesNoteId: t.procedure
    .input(type({ id: 'string', note_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdOutlierIncident: t.procedure
    .input(
      type({
        id: 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'additional_details[]?': "'incident'",
      }),
    )
    .output(
      type({
        'outlier_incident?': type({
          'incident?': IncidentSchema,
          'incident_template?': type({
            'id?': 'string',
            'cluster_id?': type('string').describe(
              'The cluster the Incident Template pattern belongs to',
            ),
            'mined_text?': type('string').describe('The Incident Template mined pattern text'),
          }),
        }).describe(
          'Outlier Incident information calculated over the same Service as the given Incident.',
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdPastIncidents: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 999',
        'total?': 'boolean',
      }),
    )
    .output(
      type({
        'past_incidents?': type(
          type({
            'incident?': type({
              'id?': type('string').describe('The globally unique identifier of the incident'),
              'created_at?': type('string').describe(
                'The date/time the incident was first triggered',
              ),
              'self?': type('string').describe('The URL at which the object is accessible'),
              'title?': type('string').describe(
                'The description of the nature, symptoms, cause, or effect of the incident',
              ),
            }).describe('Incident model reference'),
            'score?': type('number').describe(
              'The computed similarity score associated with the incident and parent incident ',
            ),
          }),
        )
          .array()
          .describe('Aggregate of past incidents'),
        'total?': type('number').describe(
          'The total number of Past Incidents if the total parameter was set in the request',
        ),
        'limit?': type('number').describe('The maximum number of Incidents requested'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdRelatedChangeEvents: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer' }))
    .output(
      type({
        'change_events?': type(
          type(ChangeEventSchema).and(
            type({
              'correlation_reason?': type({
                'reason?': type("'most_recent' | 'related_service' | 'intelligent'").describe(
                  'The reason a change event was determined to be related to the given incident.',
                ),
              }),
            }),
          ),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdRelatedIncidents: t.procedure
    .input(type({ id: 'string', 'additional_details[]?': "'incident'" }))
    .output(
      type({
        'related_incidents?': type(
          type({
            'incident?': IncidentSchema,
            'relationships?': type(
              type({
                'type?': type("'machine_learning_inferred' | 'service_dependency'").describe(
                  'The type of relationship. A relationship outlines the reason why two Incidents are considered related.',
                ),
                'metadata?': type(RelatedIncidentMachineLearningRelationshipSchema).or(
                  RelatedIncidentServiceDependencyRelationshipSchema,
                ),
              }),
            )
              .array()
              .describe('A list of reasons for why the Incident is considered related.'),
          }),
        )
          .array()
          .describe('A list of Related Incidents and their relationships.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdResponderRequests: t.procedure
    .input(
      type({
        id: 'string',
        requester_id: type('string').describe('The user id of the requester.'),
        message: type('string').describe('The message sent with the responder request.'),
        responder_request_targets: type('unknown').describe(
          'The array of targets the responder request is sent to.',
        ),
      }),
    )
    .output(type({ responder_request: ResponderRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdResponderRequestsCancel: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .output(
      type({
        responder_request_targets: type(
          type({
            type: type("'user_reference' | 'escalation_policy_reference'").describe(
              'The type of target (either a user or an escalation policy)',
            ),
            id: type('string').describe('The id of the user or escalation policy'),
            result: type("'cancelled' | 'joined' | 'declined' | 'not_found'").describe(
              'The result of the cancellation attempt',
            ),
          }),
        )
          .array()
          .describe('The array of targets with their cancellation results.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsReviews: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'cursor?': 'string',
        'status?': type("'started' | 'in_review' | 'completed'").array(),
        'status_not?': type("'started' | 'in_review' | 'completed'").array(),
        'status_not_empty?': 'boolean',
        'created_since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'has_open_action_items?': 'boolean',
      }),
    )
    .output(
      type({
        incident_reviews: type(IncidentReviewListItemSchema).array(),
        'limit?': type('number.integer').describe('The number of results per page requested.'),
        'more?': type('boolean').describe(
          'Whether more Post-Incident Reviews exist after this page.',
        ),
        'next_cursor?': type('string | null').describe(
          'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsReviewsActionItems: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'cursor?': 'string',
        'assignee?': 'string[]',
        'assignee_not?': 'string[]',
        'assignee_not_empty?': 'boolean',
        'status?': 'string[]',
        'status_not?': 'string[]',
        'status_not_empty?': 'boolean',
        'created_since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        action_items: type(IncidentReviewActionItemSchema).array(),
        'limit?': type('number.integer').describe('The number of results per page requested.'),
        'more?': type('boolean').describe('Whether more action items exist after this page.'),
        'next_cursor?': type('string | null').describe(
          'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdReview: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ incident_review: IncidentReviewSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdReview: t.procedure
    .input(
      type({
        id: 'string',
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The updated title of the Post-Incident Review.'),
        'status?': type("'started' | 'in_review' | 'completed'").describe(
          'The updated status of the Post-Incident Review.',
        ),
      }),
    )
    .output(type({ incident_review: IncidentReviewSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdReview: t.procedure
    .input(
      type({
        id: 'string',
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The title of the Post-Incident Review.'),
        'owner_user_id?': type('string').describe(
          'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
        ),
      }),
    )
    .output(type({ incident_review: IncidentReviewSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdReviewActionItems: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        action_items: type(IncidentReviewActionItemSchema).array(),
        'limit?': type('number.integer').describe('The number of results per page requested.'),
        'more?': type('boolean').describe('Whether more action items exist after this page.'),
        'next_cursor?': type('string | null').describe(
          'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdReviewMarkers: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .output(type({ marker: IncidentReviewMarkerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdScribeTranscripts: t.procedure
    .input(type({ id: 'string', 'format?': "'enhanced' | 'raw'" }))
    .output(
      type({
        scribe_transcripts: type(
          type({
            scribe_id: type('string').describe('The ID of the Scribe.'),
            format: type("'enhanced' | 'raw'").describe(
              'The transcript format that `download_url` corresponds to.',
            ),
            'started_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time the Scribe started.'),
            'ended_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('The time the Scribe ended.'),
            download_url: type('string | null').describe(
              'A presigned URL to download the transcript. Expires after one hour. `null` if the transcript is not available.',
            ),
          }),
        )
          .array()
          .describe('The Scribe transcripts associated with the incident.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdSnooze: t.procedure
    .input(
      type({
        id: 'string',
        duration: type('number.integer >= 1 & number.integer <= 604800').describe(
          'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
        ),
      }),
    )
    .output(type({ incident: IncidentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdates: t.procedure
    .input(
      type({
        id: 'string',
        message: type('string').describe('The message to be posted as a status update.'),
        'subject?': type('string').describe(
          'The subject to be sent for the custom html email status update. Required if sending custom html email.',
        ),
        'html_message?': type('string').describe(
          'The html content to be sent for the custom html email status update. Required if sending custom html email.',
        ),
      }),
    )
    .output(type({ status_update: StatusUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdStatusUpdatesSubscribers: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type(
        type(PaginationSchema).and(
          type({ 'subscribers?': type(NotificationSubscriberWithContextSchema).array() }),
        ),
      ).and(
        type({
          'account_id?': type('string').describe(
            'The ID of the account belonging to the subscriber entity',
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdatesSubscribers: t.procedure
    .input(
      type({
        id: 'string',
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(type({ 'subscriptions?': type(NotificationSubscriptionWithContextSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdatesUnsubscribe: t.procedure
    .input(
      type({
        id: 'string',
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({ deleted_count: 'number', unauthorized_count: 'number', non_existent_count: 'number' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypes: t.procedure
    .input(type({ 'filter?': "'enabled' | 'disabled' | 'all'" }))
    .output(type({ incident_types: type(IncidentTypeSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypes: t.procedure
    .input(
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
    )
    .output(type({ incident_type: IncidentTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrName: t.procedure
    .input(type({ type_id_or_name: 'string' }))
    .output(type({ incident_type: IncidentTypeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrName: t.procedure
    .input(
      type({
        type_id_or_name: 'string',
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
    )
    .output(type({ incident_type: IncidentTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFields: t.procedure
    .input(type({ type_id_or_name: 'string', 'include[]?': "'field_options'" }))
    .output(type({ fields: type(IncidentTypeCustomFieldWithOptionsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypesTypeIdOrNameCustomFields: t.procedure
    .input(
      type({
        type_id_or_name: 'string',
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
    )
    .output(type({ field: IncidentTypeCustomFieldsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(type({ type_id_or_name: 'string', field_id: 'string', 'include[]?': "'field_options'" }))
    .output(type({ field: IncidentTypeCustomFieldWithOptionsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(
      type({
        type_id_or_name: 'string',
        field_id: 'string',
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
    )
    .output(type({ field: IncidentTypeCustomFieldWithOptionsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(type({ type_id_or_name: 'string', field_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions: t.procedure
    .input(type({ type_id_or_name: 'string', field_id: 'string' }))
    .output(type({ field_options: type(CustomFieldsFieldOptionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions: t.procedure
    .input(
      type({
        type_id_or_name: 'string',
        field_id: 'string',
        field_option: type({
          data: type({
            data_type: type('string').describe(
              'The data type of the Field Option for the Custom Field.',
            ),
            value: type('string').describe('The value of the Field Option for the Custom Field.'),
          }),
        }).describe('Details of the field option to be created.'),
      }),
    )
    .output(type({ field_option: CustomFieldsEditableFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(type({ type_id_or_name: 'string', field_option_id: 'string', field_id: 'string' }))
    .output(type({ field_option: CustomFieldsEditableFieldOptionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      type({
        type_id_or_name: 'string',
        field_option_id: 'string',
        field_id: 'string',
        field_option: type({
          data: type({
            data_type: type('string').describe(
              'The data type of the Field Option on the Custom Field.',
            ),
            value: type('string').describe('The value of the Field Option on the Custom Field.'),
          }),
        }).describe('Details of the field option on a custom field to be updated.'),
      }),
    )
    .output(type({ field_option: CustomFieldsEditableFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(type({ type_id_or_name: 'string', field_option_id: 'string', field_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFields: t.procedure
    .input(type({ 'include[]?': "'field_options'" }))
    .output(type({ fields: type(CustomFieldsFieldWithOptionsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsCustomFields: t.procedure
    .input(type({ field: CustomFieldsFieldWithOptionsSchema }))
    .output(type({ field: CustomFieldsFieldWithOptionsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFieldsFieldId: t.procedure
    .input(type({ field_id: 'string', 'include[]?': "'field_options'" }))
    .output(type({ field: CustomFieldsFieldWithOptionsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsCustomFieldsFieldId: t.procedure
    .input(type({ field_id: 'string', field: CustomFieldsEditableFieldSchema }))
    .output(type({ field: CustomFieldsFieldSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsCustomFieldsFieldId: t.procedure
    .input(type({ field_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFieldsFieldIdFieldOptions: t.procedure
    .input(type({ field_id: 'string' }))
    .output(type({ field_options: type(CustomFieldsFieldOptionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsCustomFieldsFieldIdFieldOptions: t.procedure
    .input(type({ field_id: 'string', field_option: CustomFieldsFieldOptionSchema }))
    .output(type({ field_option: CustomFieldsFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      type({
        field_id: 'string',
        field_option_id: 'string',
        field_option: CustomFieldsEditableFieldOptionSchema,
      }),
    )
    .output(type({ field_option: CustomFieldsFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(type({ field_id: 'string', field_option_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
