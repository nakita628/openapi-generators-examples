import { Elysia, t } from 'elysia'
import {
  AcknowledgeLogEntrySchema,
  AcknowledgementSchema,
  AcknowledgerReferenceSchema,
  AddonReferenceSchema,
  AgentReferenceSchema,
  AlertSchema,
  AlertCountSchema,
  AlertGroupingParametersSchema,
  AlertUpdateSchema,
  AlertUpdateIncidentReferenceSchema,
  AnnotateLogEntrySchema,
  AssignLogEntrySchema,
  AssignmentSchema,
  AutoPauseNotificationsParametersSchema,
  ChangeEventSchema,
  ChannelSchema,
  ConferenceBridgeSchema,
  ContactMethodReferenceSchema,
  ContentBasedAlertGroupingConfigurationSchema,
  ContextSchema,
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
  EscalationPolicySchema,
  EscalationPolicyReferenceSchema,
  EscalationRuleSchema,
  EscalationTargetReferenceSchema,
  ExhaustEscalationPathLogEntrySchema,
  FieldValueChangeLogEntrySchema,
  FlexibleTimeWindowIntelligentAlertGroupingConfigSchema,
  ImpactSchema,
  IncidentSchema,
  IncidentActionSchema,
  IncidentBodySchema,
  IncidentNoteSchema,
  IncidentReferenceSchema,
  IncidentReviewSchema,
  IncidentReviewActionItemSchema,
  IncidentReviewListItemSchema,
  IncidentReviewMarkerSchema,
  IncidentReviewMarkerEventSchema,
  IncidentReviewSectionSchema,
  IncidentTypeSchema,
  IncidentTypeCustomFieldWithOptionsSchema,
  IncidentTypeCustomFieldsSchema,
  IncidentTypeReferenceSchema,
  IncidentUrgencyRuleSchema,
  IncidentUrgencyTypeSchema,
  IncidentsRespondersReferenceSchema,
  IntegrationReferenceSchema,
  LogEntrySchema,
  LogEntryReferenceSchema,
  NotificationSchema,
  NotificationRuleReferenceSchema,
  NotificationSubscriberSchema,
  NotificationSubscriberWithContextSchema,
  NotificationSubscriptionWithContextSchema,
  NotifyLogEntrySchema,
  PaginationSchema,
  PrioritySchema,
  PriorityReferenceSchema,
  ReachAckLimitLogEntrySchema,
  ReachTriggerLimitLogEntrySchema,
  ReferenceSchema,
  RelatedIncidentMachineLearningRelationshipSchema,
  RelatedIncidentServiceDependencyBaseSchema,
  RelatedIncidentServiceDependencyRelationshipSchema,
  RepeatEscalationPathLogEntrySchema,
  ResolveLogEntrySchema,
  ResolveReasonSchema,
  ResponderRequestSchema,
  ResponderRequestTargetReferenceSchema,
  ScheduledActionSchema,
  ServiceSchema,
  ServiceReferenceSchema,
  SnoozeLogEntrySchema,
  StatusUpdateSchema,
  SupportHoursSchema,
  TeamSchema,
  TeamReferenceSchema,
  TimeBasedAlertGroupingConfigurationSchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
  UserSchema,
  UserReferenceSchema,
} from '../../components/schemas'
import { IncidentsModel } from './model'

export const incidents = new Elysia()
  .model({
    AcknowledgeLogEntry: AcknowledgeLogEntrySchema,
    Acknowledgement: AcknowledgementSchema,
    AcknowledgerReference: AcknowledgerReferenceSchema,
    AddonReference: AddonReferenceSchema,
    AgentReference: AgentReferenceSchema,
    Alert: AlertSchema,
    AlertCount: AlertCountSchema,
    AlertGroupingParameters: AlertGroupingParametersSchema,
    AlertUpdate: AlertUpdateSchema,
    AlertUpdateIncidentReference: AlertUpdateIncidentReferenceSchema,
    AnnotateLogEntry: AnnotateLogEntrySchema,
    AssignLogEntry: AssignLogEntrySchema,
    Assignment: AssignmentSchema,
    AutoPauseNotificationsParameters: AutoPauseNotificationsParametersSchema,
    ChangeEvent: ChangeEventSchema,
    Channel: ChannelSchema,
    ConferenceBridge: ConferenceBridgeSchema,
    ContactMethodReference: ContactMethodReferenceSchema,
    ContentBasedAlertGroupingConfiguration: ContentBasedAlertGroupingConfigurationSchema,
    Context: ContextSchema,
    CursorPagination: CursorPaginationSchema,
    CustomFieldValueChangeLogEntry: CustomFieldValueChangeLogEntrySchema,
    CustomFieldsEditableField: CustomFieldsEditableFieldSchema,
    CustomFieldsEditableFieldOption: CustomFieldsEditableFieldOptionSchema,
    CustomFieldsEditableFieldValue: CustomFieldsEditableFieldValueSchema,
    CustomFieldsField: CustomFieldsFieldSchema,
    CustomFieldsFieldOption: CustomFieldsFieldOptionSchema,
    CustomFieldsFieldValue: CustomFieldsFieldValueSchema,
    CustomFieldsFieldWithOptions: CustomFieldsFieldWithOptionsSchema,
    DelegateLogEntry: DelegateLogEntrySchema,
    EscalateLogEntry: EscalateLogEntrySchema,
    EscalationPolicy: EscalationPolicySchema,
    EscalationPolicyReference: EscalationPolicyReferenceSchema,
    EscalationRule: EscalationRuleSchema,
    EscalationTargetReference: EscalationTargetReferenceSchema,
    ExhaustEscalationPathLogEntry: ExhaustEscalationPathLogEntrySchema,
    FieldValueChangeLogEntry: FieldValueChangeLogEntrySchema,
    FlexibleTimeWindowIntelligentAlertGroupingConfig:
      FlexibleTimeWindowIntelligentAlertGroupingConfigSchema,
    Impact: ImpactSchema,
    Incident: IncidentSchema,
    IncidentAction: IncidentActionSchema,
    IncidentBody: IncidentBodySchema,
    IncidentNote: IncidentNoteSchema,
    IncidentReference: IncidentReferenceSchema,
    IncidentReview: IncidentReviewSchema,
    IncidentReviewActionItem: IncidentReviewActionItemSchema,
    IncidentReviewListItem: IncidentReviewListItemSchema,
    IncidentReviewMarker: IncidentReviewMarkerSchema,
    IncidentReviewMarkerEvent: IncidentReviewMarkerEventSchema,
    IncidentReviewSection: IncidentReviewSectionSchema,
    IncidentType: IncidentTypeSchema,
    IncidentTypeCustomFieldWithOptions: IncidentTypeCustomFieldWithOptionsSchema,
    IncidentTypeCustomFields: IncidentTypeCustomFieldsSchema,
    IncidentTypeReference: IncidentTypeReferenceSchema,
    IncidentUrgencyRule: IncidentUrgencyRuleSchema,
    IncidentUrgencyType: IncidentUrgencyTypeSchema,
    IncidentsRespondersReference: IncidentsRespondersReferenceSchema,
    IntegrationReference: IntegrationReferenceSchema,
    LogEntry: LogEntrySchema,
    LogEntryReference: LogEntryReferenceSchema,
    Notification: NotificationSchema,
    NotificationRuleReference: NotificationRuleReferenceSchema,
    NotificationSubscriber: NotificationSubscriberSchema,
    NotificationSubscriberWithContext: NotificationSubscriberWithContextSchema,
    NotificationSubscriptionWithContext: NotificationSubscriptionWithContextSchema,
    NotifyLogEntry: NotifyLogEntrySchema,
    Pagination: PaginationSchema,
    Priority: PrioritySchema,
    PriorityReference: PriorityReferenceSchema,
    ReachAckLimitLogEntry: ReachAckLimitLogEntrySchema,
    ReachTriggerLimitLogEntry: ReachTriggerLimitLogEntrySchema,
    Reference: ReferenceSchema,
    RelatedIncidentMachineLearningRelationship: RelatedIncidentMachineLearningRelationshipSchema,
    RelatedIncidentServiceDependencyBase: RelatedIncidentServiceDependencyBaseSchema,
    RelatedIncidentServiceDependencyRelationship:
      RelatedIncidentServiceDependencyRelationshipSchema,
    RepeatEscalationPathLogEntry: RepeatEscalationPathLogEntrySchema,
    ResolveLogEntry: ResolveLogEntrySchema,
    ResolveReason: ResolveReasonSchema,
    ResponderRequest: ResponderRequestSchema,
    ResponderRequestTargetReference: ResponderRequestTargetReferenceSchema,
    ScheduledAction: ScheduledActionSchema,
    Service: ServiceSchema,
    ServiceReference: ServiceReferenceSchema,
    SnoozeLogEntry: SnoozeLogEntrySchema,
    StatusUpdate: StatusUpdateSchema,
    SupportHours: SupportHoursSchema,
    Team: TeamSchema,
    TeamReference: TeamReferenceSchema,
    TimeBasedAlertGroupingConfiguration: TimeBasedAlertGroupingConfigurationSchema,
    TriggerLogEntry: TriggerLogEntrySchema,
    UnacknowledgeLogEntry: UnacknowledgeLogEntrySchema,
    UrgencyChangeLogEntry: UrgencyChangeLogEntrySchema,
    User: UserSchema,
    UserReference: UserReferenceSchema,
  })
  .get('/incidents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: IncidentsModel.listIncidentsQuery,
    headers: IncidentsModel.listIncidentsHeaders,
    response: {
      200: IncidentsModel.listIncidentsResponse200,
      400: IncidentsModel.listIncidentsResponse400,
      401: IncidentsModel.listIncidentsResponse401,
      402: IncidentsModel.listIncidentsResponse402,
      403: IncidentsModel.listIncidentsResponse403,
      429: IncidentsModel.listIncidentsResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'List incidents',
      description:
        'List existing incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'listIncidents',
    },
  })
  .put('/incidents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: IncidentsModel.updateIncidentsQuery,
    headers: IncidentsModel.updateIncidentsHeaders,
    body: IncidentsModel.updateIncidentsBody,
    response: {
      200: IncidentsModel.updateIncidentsResponse200,
      400: IncidentsModel.updateIncidentsResponse400,
      401: IncidentsModel.updateIncidentsResponse401,
      403: IncidentsModel.updateIncidentsResponse403,
      413: IncidentsModel.updateIncidentsResponse413,
      429: IncidentsModel.updateIncidentsResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Manage incidents',
      description:
        'Acknowledge, resolve, escalate or reassign one or more incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA maximum of 250 incidents may be updated at a time. If more than this number of incidents are given, the API will respond with status 413 (Request Entity Too Large).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
      operationId: 'updateIncidents',
    },
  })
  .post('/incidents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IncidentsModel.createIncidentHeaders,
    body: IncidentsModel.createIncidentBody,
    response: {
      201: IncidentsModel.createIncidentResponse201,
      400: IncidentsModel.createIncidentResponse400,
      401: IncidentsModel.createIncidentResponse401,
      403: IncidentsModel.createIncidentResponse403,
      429: IncidentsModel.createIncidentResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Create an Incident',
      description:
        'Create an incident synchronously without a corresponding event from a monitoring service.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
      operationId: 'createIncident',
    },
  })
  .get('/incidents/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getIncidentParams,
    query: IncidentsModel.getIncidentQuery,
    headers: IncidentsModel.getIncidentHeaders,
    response: {
      200: IncidentsModel.getIncidentResponse200,
      400: IncidentsModel.getIncidentResponse400,
      401: IncidentsModel.getIncidentResponse401,
      403: IncidentsModel.getIncidentResponse403,
      404: IncidentsModel.getIncidentResponse404,
      429: IncidentsModel.getIncidentResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Get an incident',
      description:
        'Show detailed information about an incident. Accepts either an incident id, or an incident number.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'getIncident',
    },
  })
  .put('/incidents/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.updateIncidentParams,
    headers: IncidentsModel.updateIncidentHeaders,
    body: IncidentsModel.updateIncidentBody,
    response: {
      200: IncidentsModel.updateIncidentResponse200,
      401: IncidentsModel.updateIncidentResponse401,
      403: IncidentsModel.updateIncidentResponse403,
      404: IncidentsModel.updateIncidentResponse404,
      429: IncidentsModel.updateIncidentResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Update an incident',
      description:
        'Acknowledge, resolve, escalate or reassign an incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'updateIncident',
    },
  })
  .get('/incidents/:id/alerts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.listIncidentAlertsParams,
    query: IncidentsModel.listIncidentAlertsQuery,
    headers: IncidentsModel.listIncidentAlertsHeaders,
    response: {
      200: IncidentsModel.listIncidentAlertsResponse200,
      400: IncidentsModel.listIncidentAlertsResponse400,
      401: IncidentsModel.listIncidentAlertsResponse401,
      403: IncidentsModel.listIncidentAlertsResponse403,
      429: IncidentsModel.listIncidentAlertsResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'List alerts for an incident',
      description:
        'List alerts for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'listIncidentAlerts',
    },
  })
  .put('/incidents/:id/alerts', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.updateIncidentAlertsParams,
    query: IncidentsModel.updateIncidentAlertsQuery,
    headers: IncidentsModel.updateIncidentAlertsHeaders,
    body: IncidentsModel.updateIncidentAlertsBody,
    response: {
      200: IncidentsModel.updateIncidentAlertsResponse200,
      400: IncidentsModel.updateIncidentAlertsResponse400,
      401: IncidentsModel.updateIncidentAlertsResponse401,
      403: IncidentsModel.updateIncidentAlertsResponse403,
      413: IncidentsModel.updateIncidentAlertsResponse413,
      429: IncidentsModel.updateIncidentAlertsResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Manage alerts',
      description:
        'Resolve multiple alerts or associate them with different incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved. An alert represents a digital signal that was emitted to PagerDuty by the monitoring systems that detected or identified the issue.\n\nA maximum of 250 alerts may be updated at a time. If more than this number of alerts are given, the API will respond with status 413 (Request Entity Too Large).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'updateIncidentAlerts',
    },
  })
  .get('/incidents/:id/alerts/:alert_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getIncidentAlertParams,
    headers: IncidentsModel.getIncidentAlertHeaders,
    response: {
      200: IncidentsModel.getIncidentAlertResponse200,
      400: IncidentsModel.getIncidentAlertResponse400,
      401: IncidentsModel.getIncidentAlertResponse401,
      403: IncidentsModel.getIncidentAlertResponse403,
      404: IncidentsModel.getIncidentAlertResponse404,
      429: IncidentsModel.getIncidentAlertResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Get an alert',
      description:
        'Show detailed information about an alert. Accepts an alert id.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nWhen a service sends an event to PagerDuty, an alert and corresponding incident is triggered in PagerDuty.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'getIncidentAlert',
    },
  })
  .put('/incidents/:id/alerts/:alert_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.updateIncidentAlertParams,
    headers: IncidentsModel.updateIncidentAlertHeaders,
    body: IncidentsModel.updateIncidentAlertBody,
    response: {
      200: IncidentsModel.updateIncidentAlertResponse200,
      401: IncidentsModel.updateIncidentAlertResponse401,
      403: IncidentsModel.updateIncidentAlertResponse403,
      404: IncidentsModel.updateIncidentAlertResponse404,
      429: IncidentsModel.updateIncidentAlertResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Update an alert',
      description:
        'Resolve an alert or associate an alert with a new parent incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nWhen a service sends an event to PagerDuty, an alert and corresponding incident is triggered in PagerDuty.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'updateIncidentAlert',
    },
  })
  .put(
    '/incidents/:id/business_services/:business_service_id/impacts',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: IncidentsModel.putIncidentManualBusinessServiceAssociationParams,
      headers: IncidentsModel.putIncidentManualBusinessServiceAssociationHeaders,
      body: IncidentsModel.putIncidentManualBusinessServiceAssociationBody,
      response: {
        200: IncidentsModel.putIncidentManualBusinessServiceAssociationResponse200,
        400: IncidentsModel.putIncidentManualBusinessServiceAssociationResponse400,
        401: IncidentsModel.putIncidentManualBusinessServiceAssociationResponse401,
        403: IncidentsModel.putIncidentManualBusinessServiceAssociationResponse403,
        422: IncidentsModel.putIncidentManualBusinessServiceAssociationResponse422,
        429: IncidentsModel.putIncidentManualBusinessServiceAssociationResponse429,
      },
      detail: {
        tags: ['Incidents'],
        summary: "Manually change an Incident's Impact on a Business Service.",
        description:
          'Change Impact of an Incident on a Business Service.\nScoped OAuth requires: `incidents.write`\n',
        operationId: 'putIncidentManualBusinessServiceAssociation',
      },
    },
  )
  .get('/incidents/:id/business_services/impacts', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getIncidentImpactedBusinessServicesParams,
    headers: IncidentsModel.getIncidentImpactedBusinessServicesHeaders,
    response: {
      200: IncidentsModel.getIncidentImpactedBusinessServicesResponse200,
      400: IncidentsModel.getIncidentImpactedBusinessServicesResponse400,
      401: IncidentsModel.getIncidentImpactedBusinessServicesResponse401,
      403: IncidentsModel.getIncidentImpactedBusinessServicesResponse403,
      422: IncidentsModel.getIncidentImpactedBusinessServicesResponse422,
      429: IncidentsModel.getIncidentImpactedBusinessServicesResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'List Business Services impacted by the given Incident',
      description:
        'Retrieve a list of Business Services that are being impacted by the given Incident.\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'getIncidentImpactedBusinessServices',
    },
  })
  .get('/incidents/:id/custom_fields/values', ({ params }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getIncidentFieldValuesParams,
    response: {
      200: IncidentsModel.getIncidentFieldValuesResponse200,
      403: IncidentsModel.getIncidentFieldValuesResponse403,
      404: IncidentsModel.getIncidentFieldValuesResponse404,
      500: IncidentsModel.getIncidentFieldValuesResponse500,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Get Custom Field Values',
      description:
        'Get custom field values for an incident.\n\n<!-- theme: warning -->\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'getIncidentFieldValues',
    },
  })
  .put('/incidents/:id/custom_fields/values', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.setIncidentFieldValuesParams,
    body: IncidentsModel.setIncidentFieldValuesBody,
    response: {
      201: IncidentsModel.setIncidentFieldValuesResponse201,
      403: IncidentsModel.setIncidentFieldValuesResponse403,
      404: IncidentsModel.setIncidentFieldValuesResponse404,
      500: IncidentsModel.setIncidentFieldValuesResponse500,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Update Custom Field Values',
      description:
        'Set custom field values for an incident.\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'setIncidentFieldValues',
    },
  })
  .get('/incidents/:id/log_entries', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.listIncidentLogEntriesParams,
    query: IncidentsModel.listIncidentLogEntriesQuery,
    headers: IncidentsModel.listIncidentLogEntriesHeaders,
    response: {
      200: IncidentsModel.listIncidentLogEntriesResponse200,
      400: IncidentsModel.listIncidentLogEntriesResponse400,
      401: IncidentsModel.listIncidentLogEntriesResponse401,
      403: IncidentsModel.listIncidentLogEntriesResponse403,
      404: IncidentsModel.listIncidentLogEntriesResponse404,
      429: IncidentsModel.listIncidentLogEntriesResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'List log entries for an incident',
      description:
        'List log entries for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA Log Entry are a record of all events on your account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'listIncidentLogEntries',
    },
  })
  .put('/incidents/:id/merge', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.mergeIncidentsParams,
    headers: IncidentsModel.mergeIncidentsHeaders,
    body: IncidentsModel.mergeIncidentsBody,
    response: {
      200: IncidentsModel.mergeIncidentsResponse200,
      400: IncidentsModel.mergeIncidentsResponse400,
      401: IncidentsModel.mergeIncidentsResponse401,
      403: IncidentsModel.mergeIncidentsResponse403,
      404: IncidentsModel.mergeIncidentsResponse404,
      429: IncidentsModel.mergeIncidentsResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Merge incidents',
      description:
        "Merge a list of source incidents into the target [incident](https://developer.pagerduty.com/api-reference/a47605517c19a-api-concepts#incidents).\n\nAfter the merge is performed the target incident will contain the source incidents' [alerts](https://developer.pagerduty.com/api-reference/a47605517c19a-api-concepts#alerts),\nand the source incidents will be resolved.\n\nOnly incidents that have alerts or incidents that were created manually in the UI can be merged.\n\nOpen incidents cannot be merged into a resolved incident. The target incident must be open.\n\nAn incident cannot have more than 1000 alerts. The server will return an error if merging the source incidents\nwill result in the target incident having more than 1000 alerts.\n\nScoped OAuth requires: `incidents.write`\n",
      operationId: 'mergeIncidents',
    },
  })
  .get('/incidents/:id/notes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.listIncidentNotesParams,
    headers: IncidentsModel.listIncidentNotesHeaders,
    response: {
      200: IncidentsModel.listIncidentNotesResponse200,
      400: IncidentsModel.listIncidentNotesResponse400,
      401: IncidentsModel.listIncidentNotesResponse401,
      403: IncidentsModel.listIncidentNotesResponse403,
      404: IncidentsModel.listIncidentNotesResponse404,
      429: IncidentsModel.listIncidentNotesResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'List notes for an incident',
      description:
        'List existing notes for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'listIncidentNotes',
    },
  })
  .post('/incidents/:id/notes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.createIncidentNoteParams,
    headers: IncidentsModel.createIncidentNoteHeaders,
    body: IncidentsModel.createIncidentNoteBody,
    response: {
      200: IncidentsModel.createIncidentNoteResponse200,
      400: IncidentsModel.createIncidentNoteResponse400,
      401: IncidentsModel.createIncidentNoteResponse401,
      403: IncidentsModel.createIncidentNoteResponse403,
      404: IncidentsModel.createIncidentNoteResponse404,
      429: IncidentsModel.createIncidentNoteResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Create a note on an incident',
      description:
        'Create a new note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA maximum of 2000 notes can be added to an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'createIncidentNote',
    },
  })
  .put('/incidents/:id/notes/:note_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.updateIncidentNoteParams,
    headers: IncidentsModel.updateIncidentNoteHeaders,
    body: IncidentsModel.updateIncidentNoteBody,
    response: {
      200: IncidentsModel.updateIncidentNoteResponse200,
      400: IncidentsModel.updateIncidentNoteResponse400,
      401: IncidentsModel.updateIncidentNoteResponse401,
      403: IncidentsModel.updateIncidentNoteResponse403,
      404: IncidentsModel.updateIncidentNoteResponse404,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Update a note on an incident',
      description:
        'Update an existing note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'updateIncidentNote',
    },
  })
  .delete('/incidents/:id/notes/:note_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.deleteIncidentNoteParams,
    headers: IncidentsModel.deleteIncidentNoteHeaders,
    response: {
      204: t.Void(),
      400: IncidentsModel.deleteIncidentNoteResponse400,
      401: IncidentsModel.deleteIncidentNoteResponse401,
      403: IncidentsModel.deleteIncidentNoteResponse403,
      404: IncidentsModel.deleteIncidentNoteResponse404,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Delete a note on an incident',
      description:
        'Delete an existing note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'deleteIncidentNote',
    },
  })
  .get('/incidents/:id/outlier_incident', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getOutlierIncidentParams,
    query: IncidentsModel.getOutlierIncidentQuery,
    headers: IncidentsModel.getOutlierIncidentHeaders,
    response: {
      200: IncidentsModel.getOutlierIncidentResponse200,
      400: IncidentsModel.getOutlierIncidentResponse400,
      403: IncidentsModel.getOutlierIncidentResponse403,
      404: IncidentsModel.getOutlierIncidentResponse404,
      429: IncidentsModel.getOutlierIncidentResponse429,
      500: IncidentsModel.getOutlierIncidentResponse500,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Get Outlier Incident',
      description:
        'Gets Outlier Incident information for a given Incident on its Service.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#outlier-incident)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'getOutlierIncident',
    },
  })
  .get('/incidents/:id/past_incidents', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getPastIncidentsParams,
    query: IncidentsModel.getPastIncidentsQuery,
    headers: IncidentsModel.getPastIncidentsHeaders,
    response: {
      200: IncidentsModel.getPastIncidentsResponse200,
      400: IncidentsModel.getPastIncidentsResponse400,
      403: IncidentsModel.getPastIncidentsResponse403,
      404: IncidentsModel.getPastIncidentsResponse404,
      500: IncidentsModel.getPastIncidentsResponse500,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Get Past Incidents',
      description:
        'Past Incidents returns Incidents within the past 6 months that have similar metadata and were generated on the same Service as the parent Incident. By default, 5 Past Incidents are returned. Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#past_incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'getPastIncidents',
    },
  })
  .get('/incidents/:id/related_change_events', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.listIncidentRelatedChangeEventsParams,
    query: IncidentsModel.listIncidentRelatedChangeEventsQuery,
    headers: IncidentsModel.listIncidentRelatedChangeEventsHeaders,
    response: {
      200: IncidentsModel.listIncidentRelatedChangeEventsResponse200,
      400: IncidentsModel.listIncidentRelatedChangeEventsResponse400,
      401: IncidentsModel.listIncidentRelatedChangeEventsResponse401,
      403: IncidentsModel.listIncidentRelatedChangeEventsResponse403,
      404: IncidentsModel.listIncidentRelatedChangeEventsResponse404,
    },
    detail: {
      tags: ['Change Events'],
      summary: 'List related Change Events for an Incident',
      description:
        'List related Change Events for an Incident, as well as the reason these changes are correlated with the incident.\n\nChange events represent service changes such as deploys, build completion, and configuration changes, providing information that is critical during incident triage or hypercare. For more information on change events, see [Change Events](https://support.pagerduty.com/docs/change-events).\n\nThe Change Correlation feature provides incident responders with recent change events that are most relevant to that incident. Change Correlation informs the responder why a particular change event was surfaced and correlated to an incident based on three key factors which include time, related service, or intelligence (machine learning).\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'listIncidentRelatedChangeEvents',
    },
  })
  .get('/incidents/:id/related_incidents', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getRelatedIncidentsParams,
    query: IncidentsModel.getRelatedIncidentsQuery,
    headers: IncidentsModel.getRelatedIncidentsHeaders,
    response: {
      200: IncidentsModel.getRelatedIncidentsResponse200,
      400: IncidentsModel.getRelatedIncidentsResponse400,
      403: IncidentsModel.getRelatedIncidentsResponse403,
      404: IncidentsModel.getRelatedIncidentsResponse404,
      429: IncidentsModel.getRelatedIncidentsResponse429,
      500: IncidentsModel.getRelatedIncidentsResponse500,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Get Related Incidents',
      description:
        'Returns the 20 most recent Related Incidents that are impacting other Responders and Services. Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#related_incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'getRelatedIncidents',
    },
  })
  .post('/incidents/:id/responder_requests', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.createIncidentResponderRequestParams,
    headers: IncidentsModel.createIncidentResponderRequestHeaders,
    body: IncidentsModel.createIncidentResponderRequestBody,
    response: {
      200: IncidentsModel.createIncidentResponderRequestResponse200,
      400: IncidentsModel.createIncidentResponderRequestResponse400,
      401: IncidentsModel.createIncidentResponderRequestResponse401,
      403: IncidentsModel.createIncidentResponderRequestResponse403,
      404: IncidentsModel.createIncidentResponderRequestResponse404,
      429: IncidentsModel.createIncidentResponderRequestResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Create a responder request for an incident',
      description:
        'Send a new responder request for the specified incident. This endpoint requires the account to have access to the [responder requests](https://support.pagerduty.com/main/docs/add-responders) feature.\n\n**Account Ability Requirement**: The account must have the `coordinated_responding` ability. Returns 402 Payment Required if the ability is missing. You can use the [List Abilities API](openapiv3.json/paths/~1abilities/get) to check account abilities.\n\nA user or an escalation policy can be requested. The responder targets will be notified via their high urgency notification rules, until the target user has either accepted or declined the request.\nPrevious responder requests for a given target can be cancelled (preventing them from further notifying or escalating), with the [Cancel Responder Requests](openapiv3.json/paths/~1incidents~1{id}~1responder_requests~1cancel/put) endpoint.\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'createIncidentResponderRequest',
    },
  })
  .put('/incidents/:id/responder_requests/cancel', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.cancelIncidentResponderRequestParams,
    headers: IncidentsModel.cancelIncidentResponderRequestHeaders,
    body: IncidentsModel.cancelIncidentResponderRequestBody,
    response: {
      200: IncidentsModel.cancelIncidentResponderRequestResponse200,
      400: IncidentsModel.cancelIncidentResponderRequestResponse400,
      401: IncidentsModel.cancelIncidentResponderRequestResponse401,
      402: IncidentsModel.cancelIncidentResponderRequestResponse402,
      403: IncidentsModel.cancelIncidentResponderRequestResponse403,
      404: IncidentsModel.cancelIncidentResponderRequestResponse404,
      429: IncidentsModel.cancelIncidentResponderRequestResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Cancel responder requests for an incident',
      description:
        'Cancel pending responder requests for the specified incident.\n\nThis endpoint allows you to cancel responder requests for specified targets that are in a pending state. Only responders who have not yet joined or declined can be cancelled. This endpoint requires the account to have access to the [responder requests](https://support.pagerduty.com/main/docs/add-responders) feature.\n\n**Account Ability Requirement**: The account must have the `coordinated_responding` ability. Returns 402 Payment Required if the ability is missing. You can use the [List Abilities API](openapiv3.json/paths/~1abilities/get) to check account abilities.\n\n**State Constraints**: Only responders in the `pending` state can be cancelled. Responders who have already `joined` or `declined` are not affected (the result will indicate their current state).\n\n**User vs Escalation Policy Behavior**:\n- **Users**: Direct cancellation, updates state to `user_cancelled`, stops notifications\n- **Escalation Policies**: Stops the escalation process, updates state of all pending users from that escalation policy to `user_cancelled` and stops notifications\n\n**Result Values**:\n- `cancelled`: Successfully cancelled\n- `joined`: User already joined (not cancelled)\n- `declined`: User already declined (not cancelled)\n- `not_found`: Target not found or not part of any responder request\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'cancelIncidentResponderRequest',
    },
  })
  .get('/incidents/reviews', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: IncidentsModel.listIncidentReviewsQuery,
    headers: IncidentsModel.listIncidentReviewsHeaders,
    response: {
      200: IncidentsModel.listIncidentReviewsResponse200,
      400: IncidentsModel.listIncidentReviewsResponse400,
      401: IncidentsModel.listIncidentReviewsResponse401,
      403: IncidentsModel.listIncidentReviewsResponse403,
      429: IncidentsModel.listIncidentReviewsResponse429,
    },
    detail: {
      tags: ['Post-Incident Reviews'],
      summary: 'List Post-Incident Reviews',
      description:
        'List the Post-Incident Reviews on the account, newest first by creation time.\n\nOnly Post-Incident Reviews on Incidents the caller can see are returned. Each entry is a summary; fetch the Post-Incident Review by its Incident to get its sections.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n',
      operationId: 'listIncidentReviews',
    },
  })
  .get('/incidents/reviews/action_items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: IncidentsModel.listAccountIncidentReviewActionItemsQuery,
    headers: IncidentsModel.listAccountIncidentReviewActionItemsHeaders,
    response: {
      200: IncidentsModel.listAccountIncidentReviewActionItemsResponse200,
      400: IncidentsModel.listAccountIncidentReviewActionItemsResponse400,
      401: IncidentsModel.listAccountIncidentReviewActionItemsResponse401,
      403: IncidentsModel.listAccountIncidentReviewActionItemsResponse403,
      429: IncidentsModel.listAccountIncidentReviewActionItemsResponse429,
    },
    detail: {
      tags: ['Post-Incident Reviews'],
      summary: 'List action items across all Post-Incident Reviews',
      description:
        "List the action items across every Post-Incident Review on the account, oldest first by creation time.\n\nOnly action items on Post-Incident Reviews the caller can see are returned. Each action item's `incident_id` identifies the Post-Incident Review it belongs to.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n",
      operationId: 'listAccountIncidentReviewActionItems',
    },
  })
  .get('/incidents/:id/review', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getIncidentReviewParams,
    headers: IncidentsModel.getIncidentReviewHeaders,
    response: {
      200: IncidentsModel.getIncidentReviewResponse200,
      401: IncidentsModel.getIncidentReviewResponse401,
      403: IncidentsModel.getIncidentReviewResponse403,
      404: IncidentsModel.getIncidentReviewResponse404,
      429: IncidentsModel.getIncidentReviewResponse429,
    },
    detail: {
      tags: ['Post-Incident Reviews'],
      summary: 'Get a Post-Incident Review',
      description:
        'Get the Post-Incident Review for the specified Incident.\n\nA Post-Incident Review is a structured, post-resolution record of what happened during an Incident. Each Incident has at most one Post-Incident Review.\n\nReturns `404` if the Incident has no Post-Incident Review, or if the caller cannot see it.\n\nScoped OAuth requires: `incident_reviews.read`\n',
      operationId: 'getIncidentReview',
    },
  })
  .put('/incidents/:id/review', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.updateIncidentReviewParams,
    headers: IncidentsModel.updateIncidentReviewHeaders,
    body: IncidentsModel.updateIncidentReviewBody,
    response: {
      200: IncidentsModel.updateIncidentReviewResponse200,
      400: IncidentsModel.updateIncidentReviewResponse400,
      401: IncidentsModel.updateIncidentReviewResponse401,
      403: IncidentsModel.updateIncidentReviewResponse403,
      404: IncidentsModel.updateIncidentReviewResponse404,
      409: IncidentsModel.updateIncidentReviewResponse409,
      429: IncidentsModel.updateIncidentReviewResponse429,
    },
    detail: {
      tags: ['Post-Incident Reviews'],
      summary: 'Update a Post-Incident Review',
      description:
        'Update the Post-Incident Review for the specified Incident.\n\nThis is a partial update: an omitted field leaves the current value unchanged.\n\nMoving `status` to `completed` is rejected with `409` while any required section is still unfilled.\n\nOn accounts where completed Post-Incident Reviews are read-only, any other change to a `completed` Post-Incident Review is rejected with `409` until it is reopened by setting `status` to another value. Completing or reopening a Post-Incident Review requires permission to complete it, or the request is rejected with `403`.\n\n`409` is also returned if the Post-Incident Review is locked, or if it uses a format this version of the API cannot edit.\n\nScoped OAuth requires: `incident_reviews.write`\n',
      operationId: 'updateIncidentReview',
    },
  })
  .post('/incidents/:id/review', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.createIncidentReviewParams,
    headers: IncidentsModel.createIncidentReviewHeaders,
    body: IncidentsModel.createIncidentReviewBody,
    response: {
      201: IncidentsModel.createIncidentReviewResponse201,
      400: IncidentsModel.createIncidentReviewResponse400,
      401: IncidentsModel.createIncidentReviewResponse401,
      403: IncidentsModel.createIncidentReviewResponse403,
      429: IncidentsModel.createIncidentReviewResponse429,
    },
    detail: {
      tags: ['Post-Incident Reviews'],
      summary: 'Create a Post-Incident Review',
      description:
        "Create a Post-Incident Review for the specified Incident.\n\nAn Incident can have at most one Post-Incident Review, so this returns `400` if the Incident already has one. A caller that wants create-or-fetch behaviour should fall back to `GET` on failure.\n\nThe new Post-Incident Review follows the account's default template, which determines its sections.\n\nWhen called with a User API token, the caller owns the new Post-Incident Review. An account API key may name an owner with `owner_user_id`.\n\nReturns `400` if `owner_user_id` is not a User on the account, or if a User API token names someone other than the caller.\n\nScoped OAuth requires: `incident_reviews.write`\n",
      operationId: 'createIncidentReview',
    },
  })
  .get('/incidents/:id/review/action_items', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.listIncidentReviewActionItemsParams,
    query: IncidentsModel.listIncidentReviewActionItemsQuery,
    headers: IncidentsModel.listIncidentReviewActionItemsHeaders,
    response: {
      200: IncidentsModel.listIncidentReviewActionItemsResponse200,
      400: IncidentsModel.listIncidentReviewActionItemsResponse400,
      401: IncidentsModel.listIncidentReviewActionItemsResponse401,
      403: IncidentsModel.listIncidentReviewActionItemsResponse403,
      404: IncidentsModel.listIncidentReviewActionItemsResponse404,
      429: IncidentsModel.listIncidentReviewActionItemsResponse429,
    },
    detail: {
      tags: ['Post-Incident Reviews'],
      summary: 'List action items for a Post-Incident Review',
      description:
        'List the action items on the Post-Incident Review for the specified Incident, oldest first by creation time.\n\nReturns an empty list for a Post-Incident Review that has no action items, and `404` when the Incident has no Post-Incident Review, or if the caller cannot see it.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n',
      operationId: 'listIncidentReviewActionItems',
    },
  })
  .post('/incidents/:id/review/markers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.createIncidentReviewMarkerParams,
    headers: IncidentsModel.createIncidentReviewMarkerHeaders,
    body: IncidentsModel.createIncidentReviewMarkerBody,
    response: {
      201: IncidentsModel.createIncidentReviewMarkerResponse201,
      400: IncidentsModel.createIncidentReviewMarkerResponse400,
      401: IncidentsModel.createIncidentReviewMarkerResponse401,
      403: IncidentsModel.createIncidentReviewMarkerResponse403,
      404: IncidentsModel.createIncidentReviewMarkerResponse404,
      409: IncidentsModel.createIncidentReviewMarkerResponse409,
      429: IncidentsModel.createIncidentReviewMarkerResponse429,
    },
    detail: {
      tags: ['Post-Incident Reviews'],
      summary: 'Add a marker to a Post-Incident Review timeline',
      description:
        'Add a marker to the timeline of the Post-Incident Review for the specified Incident.\n\nA marker highlights a point of interest on the timeline. Each entry in `notes` is added as its own event attached to the new marker.\n\nReturns `404` when the Incident has no Post-Incident Review, or if the caller cannot see it, and `409` when the Post-Incident Review is `completed` and must be reopened first.\n\n`409` is also returned if the Post-Incident Review is locked, or if it uses a format this version of the API cannot edit.\n\nScoped OAuth requires: `incident_reviews.write`\n',
      operationId: 'createIncidentReviewMarker',
    },
  })
  .get('/incidents/:id/scribe_transcripts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getIncidentScribeTranscriptsParams,
    query: IncidentsModel.getIncidentScribeTranscriptsQuery,
    headers: IncidentsModel.getIncidentScribeTranscriptsHeaders,
    response: {
      200: IncidentsModel.getIncidentScribeTranscriptsResponse200,
      400: IncidentsModel.getIncidentScribeTranscriptsResponse400,
      401: IncidentsModel.getIncidentScribeTranscriptsResponse401,
      403: IncidentsModel.getIncidentScribeTranscriptsResponse403,
      404: IncidentsModel.getIncidentScribeTranscriptsResponse404,
      429: IncidentsModel.getIncidentScribeTranscriptsResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Get Scribe transcripts for an incident',
      description:
        'Get download links for the Scribe transcripts of the specified incident. Only Scribes that have completed are returned; a Scribe that is still in progress does not appear in the response.\n\nEach entry contains a presigned `download_url` for a single transcript format, selected with the `format` query parameter (`enhanced` by default, or `raw`). \n\nThe `download_url` is time-limited and expires after one hour, so request a new one if it has expired. `download_url` is `null` when the transcript is not available for the requested format.\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'getIncidentScribeTranscripts',
    },
  })
  .post('/incidents/:id/snooze', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.createIncidentSnoozeParams,
    headers: IncidentsModel.createIncidentSnoozeHeaders,
    body: IncidentsModel.createIncidentSnoozeBody,
    response: {
      201: IncidentsModel.createIncidentSnoozeResponse201,
      400: IncidentsModel.createIncidentSnoozeResponse400,
      401: IncidentsModel.createIncidentSnoozeResponse401,
      403: IncidentsModel.createIncidentSnoozeResponse403,
      404: IncidentsModel.createIncidentSnoozeResponse404,
      429: IncidentsModel.createIncidentSnoozeResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Snooze an incident',
      description:
        'Snooze an incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'createIncidentSnooze',
    },
  })
  .post('/incidents/:id/status_updates', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.createIncidentStatusUpdateParams,
    headers: IncidentsModel.createIncidentStatusUpdateHeaders,
    body: IncidentsModel.createIncidentStatusUpdateBody,
    response: {
      200: IncidentsModel.createIncidentStatusUpdateResponse200,
      400: IncidentsModel.createIncidentStatusUpdateResponse400,
      401: IncidentsModel.createIncidentStatusUpdateResponse401,
      403: IncidentsModel.createIncidentStatusUpdateResponse403,
      404: IncidentsModel.createIncidentStatusUpdateResponse404,
      429: IncidentsModel.createIncidentStatusUpdateResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Create a status update on an incident',
      description:
        'Create a new status update for the specified incident. Optionally pass `subject` and `html_message` properties in the request body to override the email notification that gets sent.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      operationId: 'createIncidentStatusUpdate',
    },
  })
  .get('/incidents/:id/status_updates/subscribers', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getIncidentNotificationSubscribersParams,
    headers: IncidentsModel.getIncidentNotificationSubscribersHeaders,
    response: {
      200: IncidentsModel.getIncidentNotificationSubscribersResponse200,
      400: IncidentsModel.getIncidentNotificationSubscribersResponse400,
      401: IncidentsModel.getIncidentNotificationSubscribersResponse401,
      403: IncidentsModel.getIncidentNotificationSubscribersResponse403,
      422: IncidentsModel.getIncidentNotificationSubscribersResponse422,
      429: IncidentsModel.getIncidentNotificationSubscribersResponse429,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'List Notification Subscribers',
      description:
        'Retrieve a list of Notification Subscribers on the Incident.\n\n<!-- theme: warning -->\n> Users must be added through `POST /incident/{id}/status_updates/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
      operationId: 'getIncidentNotificationSubscribers',
    },
  })
  .post('/incidents/:id/status_updates/subscribers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.createIncidentNotificationSubscribersParams,
    headers: IncidentsModel.createIncidentNotificationSubscribersHeaders,
    body: IncidentsModel.createIncidentNotificationSubscribersBody,
    response: {
      200: IncidentsModel.createIncidentNotificationSubscribersResponse200,
      400: IncidentsModel.createIncidentNotificationSubscribersResponse400,
      401: IncidentsModel.createIncidentNotificationSubscribersResponse401,
      403: IncidentsModel.createIncidentNotificationSubscribersResponse403,
      422: IncidentsModel.createIncidentNotificationSubscribersResponse422,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Add Notification Subscribers',
      description:
        'Subscribe the given entities to Incident Status Update Notifications.\n\nScoped OAuth requires: `subscribers.write`\n',
      operationId: 'createIncidentNotificationSubscribers',
    },
  })
  .post('/incidents/:id/status_updates/unsubscribe', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.removeIncidentNotificationSubscribersParams,
    headers: IncidentsModel.removeIncidentNotificationSubscribersHeaders,
    body: IncidentsModel.removeIncidentNotificationSubscribersBody,
    response: {
      200: IncidentsModel.removeIncidentNotificationSubscribersResponse200,
      401: IncidentsModel.removeIncidentNotificationSubscribersResponse401,
      403: IncidentsModel.removeIncidentNotificationSubscribersResponse403,
      404: IncidentsModel.removeIncidentNotificationSubscribersResponse404,
      422: IncidentsModel.removeIncidentNotificationSubscribersResponse422,
    },
    detail: {
      tags: ['Incidents'],
      summary: 'Remove Notification Subscriber',
      description:
        'Unsubscribes the matching Subscribers from Incident Status Update Notifications.\n\nScoped OAuth requires: `subscribers.write`\n',
      operationId: 'removeIncidentNotificationSubscribers',
    },
  })
  .get('/incidents/types', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: IncidentsModel.listIncidentTypesQuery,
    headers: IncidentsModel.listIncidentTypesHeaders,
    response: {
      200: IncidentsModel.listIncidentTypesResponse200,
      400: IncidentsModel.listIncidentTypesResponse400,
      401: IncidentsModel.listIncidentTypesResponse401,
      402: IncidentsModel.listIncidentTypesResponse402,
      403: IncidentsModel.listIncidentTypesResponse403,
      404: IncidentsModel.listIncidentTypesResponse404,
      500: IncidentsModel.listIncidentTypesResponse500,
    },
    detail: {
      tags: ['Incident Types'],
      summary: 'List incident types',
      description:
        'List the available incident types\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\nThese can be filtered by enabled or disabled types.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidentType)\n\nScoped OAuth requires: `incident_types.read`\n',
      operationId: 'listIncidentTypes',
    },
  })
  .post('/incidents/types', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IncidentsModel.createIncidentTypeHeaders,
    body: IncidentsModel.createIncidentTypeBody,
    response: {
      201: IncidentsModel.createIncidentTypeResponse201,
      400: IncidentsModel.createIncidentTypeResponse400,
      401: IncidentsModel.createIncidentTypeResponse401,
      403: IncidentsModel.createIncidentTypeResponse403,
      404: IncidentsModel.createIncidentTypeResponse404,
      500: IncidentsModel.createIncidentTypeResponse500,
    },
    detail: {
      tags: ['Incident Types'],
      summary: 'Create an Incident Type',
      description:
        'Create a new incident type.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidentType)\n\nScoped OAuth requires: `incident_types.write`\n',
      operationId: 'createIncidentType',
    },
  })
  .get('/incidents/types/:type_id_or_name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getIncidentTypeParams,
    headers: IncidentsModel.getIncidentTypeHeaders,
    response: {
      200: IncidentsModel.getIncidentTypeResponse200,
      400: IncidentsModel.getIncidentTypeResponse400,
      401: IncidentsModel.getIncidentTypeResponse401,
      402: IncidentsModel.getIncidentTypeResponse402,
      403: IncidentsModel.getIncidentTypeResponse403,
      404: IncidentsModel.getIncidentTypeResponse404,
      500: IncidentsModel.getIncidentTypeResponse500,
    },
    detail: {
      tags: ['Incident Types'],
      summary: 'Get an Incident Type',
      description:
        'Get detailed information about a single incident type. Accepts either an incident type id, or an incident type name.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incident)\n\nScoped OAuth requires: `incident_types.read`\n',
      operationId: 'getIncidentType',
    },
  })
  .put('/incidents/types/:type_id_or_name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.updateIncidentTypeParams,
    headers: IncidentsModel.updateIncidentTypeHeaders,
    body: IncidentsModel.updateIncidentTypeBody,
    response: {
      200: IncidentsModel.updateIncidentTypeResponse200,
      400: IncidentsModel.updateIncidentTypeResponse400,
      401: IncidentsModel.updateIncidentTypeResponse401,
      403: IncidentsModel.updateIncidentTypeResponse403,
      404: IncidentsModel.updateIncidentTypeResponse404,
      500: IncidentsModel.updateIncidentTypeResponse500,
    },
    detail: {
      tags: ['Incident Types'],
      summary: 'Update an Incident Type',
      description:
        'Update an Incident Type.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incident)\n\nScoped OAuth requires: `incident_types.write`\n',
      operationId: 'updateIncidentType',
    },
  })
  .get('/incidents/types/:type_id_or_name/custom_fields', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.listIncidentTypeCustomFieldsParams,
    query: IncidentsModel.listIncidentTypeCustomFieldsQuery,
    headers: IncidentsModel.listIncidentTypeCustomFieldsHeaders,
    response: {
      200: IncidentsModel.listIncidentTypeCustomFieldsResponse200,
      400: IncidentsModel.listIncidentTypeCustomFieldsResponse400,
      401: IncidentsModel.listIncidentTypeCustomFieldsResponse401,
      402: IncidentsModel.listIncidentTypeCustomFieldsResponse402,
      403: IncidentsModel.listIncidentTypeCustomFieldsResponse403,
      404: IncidentsModel.listIncidentTypeCustomFieldsResponse404,
      500: IncidentsModel.listIncidentTypeCustomFieldsResponse500,
    },
    detail: {
      tags: ['Incident Types'],
      summary: 'List Incident Type Custom Fields',
      description:
        'List the custom fields for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
      operationId: 'listIncidentTypeCustomFields',
    },
  })
  .post('/incidents/types/:type_id_or_name/custom_fields', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.createIncidentTypeCustomFieldParams,
    headers: IncidentsModel.createIncidentTypeCustomFieldHeaders,
    body: IncidentsModel.createIncidentTypeCustomFieldBody,
    response: {
      201: IncidentsModel.createIncidentTypeCustomFieldResponse201,
      400: IncidentsModel.createIncidentTypeCustomFieldResponse400,
      401: IncidentsModel.createIncidentTypeCustomFieldResponse401,
      403: IncidentsModel.createIncidentTypeCustomFieldResponse403,
      404: IncidentsModel.createIncidentTypeCustomFieldResponse404,
      500: IncidentsModel.createIncidentTypeCustomFieldResponse500,
    },
    detail: {
      tags: ['Incident Types'],
      summary: 'Create a Custom Field for an Incident Type',
      description:
        'Create a Custom Field for an Incident Type\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      operationId: 'createIncidentTypeCustomField',
    },
  })
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: IncidentsModel.getIncidentTypeCustomFieldParams,
      query: IncidentsModel.getIncidentTypeCustomFieldQuery,
      headers: IncidentsModel.getIncidentTypeCustomFieldHeaders,
      response: {
        200: IncidentsModel.getIncidentTypeCustomFieldResponse200,
        400: IncidentsModel.getIncidentTypeCustomFieldResponse400,
        401: IncidentsModel.getIncidentTypeCustomFieldResponse401,
        402: IncidentsModel.getIncidentTypeCustomFieldResponse402,
        403: IncidentsModel.getIncidentTypeCustomFieldResponse403,
        404: IncidentsModel.getIncidentTypeCustomFieldResponse404,
        500: IncidentsModel.getIncidentTypeCustomFieldResponse500,
      },
      detail: {
        tags: ['Incident Types'],
        summary: 'Get an Incident Type Custom Field',
        description:
          'Get a custom field for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
        operationId: 'getIncidentTypeCustomField',
      },
    },
  )
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: IncidentsModel.updateIncidentTypeCustomFieldParams,
      headers: IncidentsModel.updateIncidentTypeCustomFieldHeaders,
      body: IncidentsModel.updateIncidentTypeCustomFieldBody,
      response: {
        200: IncidentsModel.updateIncidentTypeCustomFieldResponse200,
        400: IncidentsModel.updateIncidentTypeCustomFieldResponse400,
        401: IncidentsModel.updateIncidentTypeCustomFieldResponse401,
        403: IncidentsModel.updateIncidentTypeCustomFieldResponse403,
        404: IncidentsModel.updateIncidentTypeCustomFieldResponse404,
        500: IncidentsModel.updateIncidentTypeCustomFieldResponse500,
      },
      detail: {
        tags: ['Incident Types'],
        summary: 'Update a Custom Field for an Incident Type',
        description:
          'Update a custom field for an incident type. Field Options can also be updated within the same call.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
        operationId: 'updateIncidentTypeCustomField',
      },
    },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: IncidentsModel.deleteIncidentTypeCustomFieldParams,
      headers: IncidentsModel.deleteIncidentTypeCustomFieldHeaders,
      response: {
        204: t.Void(),
        400: IncidentsModel.deleteIncidentTypeCustomFieldResponse400,
        401: IncidentsModel.deleteIncidentTypeCustomFieldResponse401,
        403: IncidentsModel.deleteIncidentTypeCustomFieldResponse403,
        404: IncidentsModel.deleteIncidentTypeCustomFieldResponse404,
        500: IncidentsModel.deleteIncidentTypeCustomFieldResponse500,
      },
      detail: {
        tags: ['Incident Types'],
        summary: 'Delete a Custom Field for an Incident Type',
        description:
          'Delete a custom field for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
        operationId: 'deleteIncidentTypeCustomField',
      },
    },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: IncidentsModel.listIncidentTypeCustomFieldParams,
      headers: IncidentsModel.listIncidentTypeCustomFieldHeaders,
      response: {
        200: IncidentsModel.listIncidentTypeCustomFieldResponse200,
        401: IncidentsModel.listIncidentTypeCustomFieldResponse401,
        403: IncidentsModel.listIncidentTypeCustomFieldResponse403,
        404: IncidentsModel.listIncidentTypeCustomFieldResponse404,
        500: IncidentsModel.listIncidentTypeCustomFieldResponse500,
      },
      detail: {
        tags: ['Incident Types'],
        summary: 'List Field Options on a Custom Field',
        description:
          'List field options for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
        operationId: 'listIncidentTypeCustomField',
      },
    },
  )
  .post(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: IncidentsModel.createIncidentTypeCustomFieldFieldOptionsParams,
      headers: IncidentsModel.createIncidentTypeCustomFieldFieldOptionsHeaders,
      body: IncidentsModel.createIncidentTypeCustomFieldFieldOptionsBody,
      response: {
        201: IncidentsModel.createIncidentTypeCustomFieldFieldOptionsResponse201,
        400: IncidentsModel.createIncidentTypeCustomFieldFieldOptionsResponse400,
        401: IncidentsModel.createIncidentTypeCustomFieldFieldOptionsResponse401,
        403: IncidentsModel.createIncidentTypeCustomFieldFieldOptionsResponse403,
        404: IncidentsModel.createIncidentTypeCustomFieldFieldOptionsResponse404,
        500: IncidentsModel.createIncidentTypeCustomFieldFieldOptionsResponse500,
      },
      detail: {
        tags: ['Incident Types'],
        summary: 'Create a Field Option for a Custom Field',
        description:
          'Create a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
        operationId: 'createIncidentTypeCustomFieldFieldOptions',
      },
    },
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: IncidentsModel.getIncidentTypeCustomFieldFieldOptionsParams,
      headers: IncidentsModel.getIncidentTypeCustomFieldFieldOptionsHeaders,
      response: {
        200: IncidentsModel.getIncidentTypeCustomFieldFieldOptionsResponse200,
        401: IncidentsModel.getIncidentTypeCustomFieldFieldOptionsResponse401,
        403: IncidentsModel.getIncidentTypeCustomFieldFieldOptionsResponse403,
        404: IncidentsModel.getIncidentTypeCustomFieldFieldOptionsResponse404,
        500: IncidentsModel.getIncidentTypeCustomFieldFieldOptionsResponse500,
      },
      detail: {
        tags: ['Incident Types'],
        summary: 'Get a Field Option on a Custom Field',
        description:
          'Get a field option on a custom field\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
        operationId: 'getIncidentTypeCustomFieldFieldOptions',
      },
    },
  )
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: IncidentsModel.updateIncidentTypeCustomFieldFieldOptionParams,
      headers: IncidentsModel.updateIncidentTypeCustomFieldFieldOptionHeaders,
      body: IncidentsModel.updateIncidentTypeCustomFieldFieldOptionBody,
      response: {
        200: IncidentsModel.updateIncidentTypeCustomFieldFieldOptionResponse200,
        400: IncidentsModel.updateIncidentTypeCustomFieldFieldOptionResponse400,
        401: IncidentsModel.updateIncidentTypeCustomFieldFieldOptionResponse401,
        403: IncidentsModel.updateIncidentTypeCustomFieldFieldOptionResponse403,
        404: IncidentsModel.updateIncidentTypeCustomFieldFieldOptionResponse404,
        500: IncidentsModel.updateIncidentTypeCustomFieldFieldOptionResponse500,
      },
      detail: {
        tags: ['Incident Types'],
        summary: 'Update a Field Option for a Custom Field',
        description:
          'Update a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
        operationId: 'updateIncidentTypeCustomFieldFieldOption',
      },
    },
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: IncidentsModel.deleteIncidentTypeCustomFieldFieldOptionParams,
      headers: IncidentsModel.deleteIncidentTypeCustomFieldFieldOptionHeaders,
      response: {
        204: t.Void(),
        400: IncidentsModel.deleteIncidentTypeCustomFieldFieldOptionResponse400,
        401: IncidentsModel.deleteIncidentTypeCustomFieldFieldOptionResponse401,
        403: IncidentsModel.deleteIncidentTypeCustomFieldFieldOptionResponse403,
        404: IncidentsModel.deleteIncidentTypeCustomFieldFieldOptionResponse404,
        500: IncidentsModel.deleteIncidentTypeCustomFieldFieldOptionResponse500,
      },
      detail: {
        tags: ['Incident Types'],
        summary: 'Delete a Field Option for a Custom Field',
        description:
          'Delete a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
        operationId: 'deleteIncidentTypeCustomFieldFieldOption',
      },
    },
  )
  .get('/incidents/custom_fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: IncidentsModel.listCustomFieldsFieldsQuery,
    response: {
      200: IncidentsModel.listCustomFieldsFieldsResponse200,
      400: IncidentsModel.listCustomFieldsFieldsResponse400,
      500: IncidentsModel.listCustomFieldsFieldsResponse500,
    },
    detail: {
      tags: ['Incident Custom Fields'],
      summary: 'List Fields',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields/get)\n\nList Custom Fields on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
      operationId: 'listCustomFieldsFields',
    },
  })
  .post('/incidents/custom_fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: IncidentsModel.createCustomFieldsFieldBody,
    response: {
      201: IncidentsModel.createCustomFieldsFieldResponse201,
      400: IncidentsModel.createCustomFieldsFieldResponse400,
      403: IncidentsModel.createCustomFieldsFieldResponse403,
      500: IncidentsModel.createCustomFieldsFieldResponse500,
    },
    detail: {
      tags: ['Incident Custom Fields'],
      summary: 'Create a Field',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields/post)\n\nCreates a new Custom Field on the Base Incident Type, along with the Field Options if provided. \\\nAn account may have up to 10 Fields.\n\nScoped OAuth requires: `custom_fields.write`\n',
      operationId: 'createCustomFieldsField',
    },
  })
  .get('/incidents/custom_fields/:field_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.getCustomFieldsFieldParams,
    query: IncidentsModel.getCustomFieldsFieldQuery,
    response: {
      200: IncidentsModel.getCustomFieldsFieldResponse200,
      403: IncidentsModel.getCustomFieldsFieldResponse403,
      404: IncidentsModel.getCustomFieldsFieldResponse404,
      500: IncidentsModel.getCustomFieldsFieldResponse500,
    },
    detail: {
      tags: ['Incident Custom Fields'],
      summary: 'Get a Field',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/get)\n\nShow detailed information about a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
      operationId: 'getCustomFieldsField',
    },
  })
  .put('/incidents/custom_fields/:field_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.updateCustomFieldsFieldParams,
    body: IncidentsModel.updateCustomFieldsFieldBody,
    response: {
      200: IncidentsModel.updateCustomFieldsFieldResponse200,
      400: IncidentsModel.updateCustomFieldsFieldResponse400,
      403: IncidentsModel.updateCustomFieldsFieldResponse403,
      404: IncidentsModel.updateCustomFieldsFieldResponse404,
      500: IncidentsModel.updateCustomFieldsFieldResponse500,
    },
    detail: {
      tags: ['Incident Custom Fields'],
      summary: 'Update a Field',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/put)\n\nUpdate a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      operationId: 'updateCustomFieldsField',
    },
  })
  .delete('/incidents/custom_fields/:field_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.deleteCustomFieldsFieldParams,
    response: {
      204: t.Void(),
      400: IncidentsModel.deleteCustomFieldsFieldResponse400,
      403: IncidentsModel.deleteCustomFieldsFieldResponse403,
      404: IncidentsModel.deleteCustomFieldsFieldResponse404,
      500: IncidentsModel.deleteCustomFieldsFieldResponse500,
    },
    detail: {
      tags: ['Incident Custom Fields'],
      summary: 'Delete a Field',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/delete)\n\nDelete a Custom Field from the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      operationId: 'deleteCustomFieldsField',
    },
  })
  .get('/incidents/custom_fields/:field_id/field_options', ({ params }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.listCustomFieldsFieldOptionsParams,
    response: {
      200: IncidentsModel.listCustomFieldsFieldOptionsResponse200,
      404: IncidentsModel.listCustomFieldsFieldOptionsResponse404,
      500: IncidentsModel.listCustomFieldsFieldOptionsResponse500,
    },
    detail: {
      tags: ['Incident Custom Fields'],
      summary: 'List Field Options',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options/get)\n\nList all enabled Field Options for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
      operationId: 'listCustomFieldsFieldOptions',
    },
  })
  .post('/incidents/custom_fields/:field_id/field_options', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.createCustomFieldsFieldOptionParams,
    body: IncidentsModel.createCustomFieldsFieldOptionBody,
    response: {
      201: IncidentsModel.createCustomFieldsFieldOptionResponse201,
      400: IncidentsModel.createCustomFieldsFieldOptionResponse400,
      403: IncidentsModel.createCustomFieldsFieldOptionResponse403,
      404: IncidentsModel.createCustomFieldsFieldOptionResponse404,
      500: IncidentsModel.createCustomFieldsFieldOptionResponse500,
    },
    detail: {
      tags: ['Incident Custom Fields'],
      summary: 'Create a Field Option',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options/post)\n\nCreate a new Field Option for a Custom Field on the Base Incident Type. Field Options may only be created for Fields that have `field_options`. A Field may have no more than 10 enabled options.\n\nScoped OAuth requires: `custom_fields.write`\n',
      operationId: 'createCustomFieldsFieldOption',
    },
  })
  .put(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: IncidentsModel.updateCustomFieldsFieldOptionParams,
      body: IncidentsModel.updateCustomFieldsFieldOptionBody,
      response: {
        200: IncidentsModel.updateCustomFieldsFieldOptionResponse200,
        400: IncidentsModel.updateCustomFieldsFieldOptionResponse400,
        403: IncidentsModel.updateCustomFieldsFieldOptionResponse403,
        404: IncidentsModel.updateCustomFieldsFieldOptionResponse404,
        500: IncidentsModel.updateCustomFieldsFieldOptionResponse500,
      },
      detail: {
        tags: ['Incident Custom Fields'],
        summary: 'Update a Field Option',
        description:
          '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options~1{field_option_id}/put)\n\nUpdate a Field Option for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
        operationId: 'updateCustomFieldsFieldOption',
      },
    },
  )
  .delete('/incidents/custom_fields/:field_id/field_options/:field_option_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IncidentsModel.deleteCustomFieldsFieldOptionParams,
    response: {
      204: t.Void(),
      400: IncidentsModel.deleteCustomFieldsFieldOptionResponse400,
      403: IncidentsModel.deleteCustomFieldsFieldOptionResponse403,
      404: IncidentsModel.deleteCustomFieldsFieldOptionResponse404,
      500: IncidentsModel.deleteCustomFieldsFieldOptionResponse500,
    },
    detail: {
      tags: ['Incident Custom Fields'],
      summary: 'Delete a Field Option',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options~1{field_option_id}/delete)\n\nDelete a Field Option for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      operationId: 'deleteCustomFieldsFieldOption',
    },
  })
