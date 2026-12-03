import { t } from 'elysia'

export const RequestIdSchema = t.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 64,
})

export const ErrorCodeSchema = t.UnionEnum(
  [
    'ResourceNotFoundException',
    'InvalidRequestException',
    'InternalFailureException',
    'ServiceUnavailableException',
    'ThrottlingException',
  ],
  { default: undefined },
)

export const ErrorMessageSchema = t.String()

export const BatchAlarmActionErrorEntrySchema = t.Object(
  {
    requestId: t.Optional(t.Intersect([RequestIdSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains error messages associated with one of the following requests:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchAcknowledgeAlarm.html">BatchAcknowledgeAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDisableAlarm.html">BatchDisableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchEnableAlarm.html">BatchEnableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchResetAlarm.html">BatchResetAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchSnoozeAlarm.html">BatchSnoozeAlarm</a> </p> </li> </ul>',
  },
)

export const BatchAlarmActionErrorEntriesSchema = t.Array(BatchAlarmActionErrorEntrySchema)

export const BatchAcknowledgeAlarmResponseSchema = t.Object({
  errorEntries: t.Optional(t.Intersect([BatchAlarmActionErrorEntriesSchema, t.Unknown()])),
})

export const AlarmModelNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export const KeyValueSchema = t.String({
  pattern: '^[a-zA-Z0-9\\-_:]+$',
  minLength: 1,
  maxLength: 128,
})

export const NoteSchema = t.String({ maxLength: 256 })

export const AcknowledgeAlarmActionRequestSchema = t.Object(
  {
    requestId: t.Intersect([RequestIdSchema, t.Unknown()]),
    alarmModelName: t.Intersect([AlarmModelNameSchema, t.Unknown()]),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
    note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])),
  },
  { description: 'Information needed to acknowledge the alarm.' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const MessageIdSchema = t.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 64,
})

export const BatchDeleteDetectorErrorEntrySchema = t.Object(
  {
    messageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Contains error messages associated with the deletion request.' },
)

export const BatchDeleteDetectorErrorEntriesSchema = t.Array(BatchDeleteDetectorErrorEntrySchema)

export const BatchDeleteDetectorResponseSchema = t.Object({
  batchDeleteDetectorErrorEntries: t.Optional(
    t.Intersect([BatchDeleteDetectorErrorEntriesSchema, t.Unknown()]),
  ),
})

export const DetectorModelNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export const DeleteDetectorRequestSchema = t.Object(
  {
    messageId: t.Intersect([MessageIdSchema, t.Unknown()]),
    detectorModelName: t.Intersect([DetectorModelNameSchema, t.Unknown()]),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
  },
  { description: 'Information used to delete the detector model.' },
)

export const BatchDisableAlarmResponseSchema = t.Object({
  errorEntries: t.Optional(t.Intersect([BatchAlarmActionErrorEntriesSchema, t.Unknown()])),
})

export const DisableAlarmActionRequestSchema = t.Object(
  {
    requestId: t.Intersect([RequestIdSchema, t.Unknown()]),
    alarmModelName: t.Intersect([AlarmModelNameSchema, t.Unknown()]),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
    note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])),
  },
  { description: 'Information used to disable the alarm.' },
)

export const BatchEnableAlarmResponseSchema = t.Object({
  errorEntries: t.Optional(t.Intersect([BatchAlarmActionErrorEntriesSchema, t.Unknown()])),
})

export const EnableAlarmActionRequestSchema = t.Object(
  {
    requestId: t.Intersect([RequestIdSchema, t.Unknown()]),
    alarmModelName: t.Intersect([AlarmModelNameSchema, t.Unknown()]),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
    note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])),
  },
  { description: 'Information needed to enable the alarm.' },
)

export const BatchPutMessageErrorEntrySchema = t.Object(
  {
    messageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Contains information about the errors encountered.' },
)

export const BatchPutMessageErrorEntriesSchema = t.Array(BatchPutMessageErrorEntrySchema)

export const BatchPutMessageResponseSchema = t.Object({
  BatchPutMessageErrorEntries: t.Optional(
    t.Intersect([BatchPutMessageErrorEntriesSchema, t.Unknown()]),
  ),
})

export const EphemeralInputNameSchema = t.String({
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9_.-]*$',
  minLength: 1,
  maxLength: 128,
})

export const PayloadSchema = t.String()

export const EpochMilliTimestampSchema = t.Integer({ minimum: 1, maximum: 9223372036854776000 })

export const TimestampValueSchema = t.Object(
  { timeInMillis: t.Optional(t.Intersect([EpochMilliTimestampSchema, t.Unknown()])) },
  { description: 'Contains information about a timestamp.' },
)

export const MessageSchema = t.Object(
  {
    messageId: t.Intersect([MessageIdSchema, t.Unknown()]),
    inputName: t.Intersect([EphemeralInputNameSchema, t.Unknown()]),
    payload: t.Intersect([PayloadSchema, t.Unknown()]),
    timestamp: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
  },
  { description: 'Information about a message.' },
)

export const BatchResetAlarmResponseSchema = t.Object({
  errorEntries: t.Optional(t.Intersect([BatchAlarmActionErrorEntriesSchema, t.Unknown()])),
})

export const ResetAlarmActionRequestSchema = t.Object(
  {
    requestId: t.Intersect([RequestIdSchema, t.Unknown()]),
    alarmModelName: t.Intersect([AlarmModelNameSchema, t.Unknown()]),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
    note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])),
  },
  { description: 'Information needed to reset the alarm.' },
)

export const BatchSnoozeAlarmResponseSchema = t.Object({
  errorEntries: t.Optional(t.Intersect([BatchAlarmActionErrorEntriesSchema, t.Unknown()])),
})

export const SnoozeDurationSchema = t.Integer({ maximum: 9007199254740991 })

export const SnoozeAlarmActionRequestSchema = t.Object(
  {
    requestId: t.Intersect([RequestIdSchema, t.Unknown()]),
    alarmModelName: t.Intersect([AlarmModelNameSchema, t.Unknown()]),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
    note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])),
    snoozeDuration: t.Intersect([SnoozeDurationSchema, t.Unknown()]),
  },
  { description: 'Information needed to snooze the alarm.' },
)

export const BatchUpdateDetectorErrorEntrySchema = t.Object(
  {
    messageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description: 'Information about the error that occurred when attempting to update a detector.',
  },
)

export const BatchUpdateDetectorErrorEntriesSchema = t.Array(BatchUpdateDetectorErrorEntrySchema)

export const BatchUpdateDetectorResponseSchema = t.Object({
  batchUpdateDetectorErrorEntries: t.Optional(
    t.Intersect([BatchUpdateDetectorErrorEntriesSchema, t.Unknown()]),
  ),
})

export const StateNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const VariableNameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 128,
})

export const VariableValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const VariableDefinitionSchema = t.Object(
  {
    name: t.Intersect([VariableNameSchema, t.Unknown()]),
    value: t.Intersect([VariableValueSchema, t.Unknown()]),
  },
  { description: 'The new value of the variable.' },
)

export const VariableDefinitionsSchema = t.Array(VariableDefinitionSchema)

export const TimerNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const SecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const TimerDefinitionSchema = t.Object(
  {
    name: t.Intersect([TimerNameSchema, t.Unknown()]),
    seconds: t.Intersect([SecondsSchema, t.Unknown()]),
  },
  { description: 'The new setting of a timer.' },
)

export const TimerDefinitionsSchema = t.Array(TimerDefinitionSchema)

export const DetectorStateDefinitionSchema = t.Object(
  {
    stateName: t.Intersect([StateNameSchema, t.Unknown()]),
    variables: t.Intersect([VariableDefinitionsSchema, t.Unknown()]),
    timers: t.Intersect([TimerDefinitionsSchema, t.Unknown()]),
  },
  { description: 'The new state, variable values, and timer settings of the detector (instance).' },
)

export const UpdateDetectorRequestSchema = t.Object(
  {
    messageId: t.Intersect([MessageIdSchema, t.Unknown()]),
    detectorModelName: t.Intersect([DetectorModelNameSchema, t.Unknown()]),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
    state: t.Intersect([DetectorStateDefinitionSchema, t.Unknown()]),
  },
  { description: 'Information used to update the detector (instance).' },
)

export const AlarmModelVersionSchema = t.String({ minLength: 1, maxLength: 128 })

export const AlarmStateNameSchema = t.UnionEnum(
  ['DISABLED', 'NORMAL', 'ACTIVE', 'ACKNOWLEDGED', 'SNOOZE_DISABLED', 'LATCHED'],
  { default: undefined },
)

export const InputPropertyValueSchema = t.String()

export const ComparisonOperatorSchema = t.UnionEnum(
  ['GREATER', 'GREATER_OR_EQUAL', 'LESS', 'LESS_OR_EQUAL', 'EQUAL', 'NOT_EQUAL'],
  { default: undefined },
)

export const ThresholdValueSchema = t.String()

export const SimpleRuleEvaluationSchema = t.Object(
  {
    inputPropertyValue: t.Optional(t.Intersect([InputPropertyValueSchema, t.Unknown()])),
    operator: t.Optional(t.Intersect([ComparisonOperatorSchema, t.Unknown()])),
    thresholdValue: t.Optional(t.Intersect([ThresholdValueSchema, t.Unknown()])),
  },
  { description: 'Information needed to compare two values with a comparison operator.' },
)

export const RuleEvaluationSchema = t.Object(
  { simpleRuleEvaluation: t.Optional(t.Intersect([SimpleRuleEvaluationSchema, t.Unknown()])) },
  { description: 'Information needed to evaluate data.' },
)

export const CustomerActionNameSchema = t.UnionEnum(
  ['SNOOZE', 'ENABLE', 'DISABLE', 'ACKNOWLEDGE', 'RESET'],
  { default: undefined },
)

export const SnoozeActionConfigurationSchema = t.Object(
  {
    snoozeDuration: t.Optional(t.Intersect([SnoozeDurationSchema, t.Unknown()])),
    note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])),
  },
  { description: 'Contains the configuration information of a snooze action.' },
)

export const EnableActionConfigurationSchema = t.Object(
  { note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])) },
  { description: 'Contains the configuration information of an enable action.' },
)

export const DisableActionConfigurationSchema = t.Object(
  { note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])) },
  { description: 'Contains the configuration information of a disable action.' },
)

export const AcknowledgeActionConfigurationSchema = t.Object(
  { note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])) },
  { description: 'Contains the configuration information of an acknowledge action.' },
)

export const ResetActionConfigurationSchema = t.Object(
  { note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])) },
  { description: 'Contains the configuration information of a reset action.' },
)

export const CustomerActionSchema = t.Object(
  {
    actionName: t.Optional(t.Intersect([CustomerActionNameSchema, t.Unknown()])),
    snoozeActionConfiguration: t.Optional(
      t.Intersect([SnoozeActionConfigurationSchema, t.Unknown()]),
    ),
    enableActionConfiguration: t.Optional(
      t.Intersect([EnableActionConfigurationSchema, t.Unknown()]),
    ),
    disableActionConfiguration: t.Optional(
      t.Intersect([DisableActionConfigurationSchema, t.Unknown()]),
    ),
    acknowledgeActionConfiguration: t.Optional(
      t.Intersect([AcknowledgeActionConfigurationSchema, t.Unknown()]),
    ),
    resetActionConfiguration: t.Optional(
      t.Intersect([ResetActionConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description: 'Contains information about the action that you can take to respond to the alarm.',
  },
)

export const EventTypeSchema = t.Literal('STATE_CHANGE')

export const TriggerTypeSchema = t.Literal('SNOOZE_TIMEOUT')

export const StateChangeConfigurationSchema = t.Object(
  { triggerType: t.Optional(t.Intersect([TriggerTypeSchema, t.Unknown()])) },
  { description: 'Contains the configuration information of alarm state changes.' },
)

export const SystemEventSchema = t.Object(
  {
    eventType: t.Optional(t.Intersect([EventTypeSchema, t.Unknown()])),
    stateChangeConfiguration: t.Optional(
      t.Intersect([StateChangeConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about alarm state changes.' },
)

export const AlarmStateSchema = t.Object(
  {
    stateName: t.Optional(t.Intersect([AlarmStateNameSchema, t.Unknown()])),
    ruleEvaluation: t.Optional(t.Intersect([RuleEvaluationSchema, t.Unknown()])),
    customerAction: t.Optional(t.Intersect([CustomerActionSchema, t.Unknown()])),
    systemEvent: t.Optional(t.Intersect([SystemEventSchema, t.Unknown()])),
  },
  { description: 'Contains information about the current state of the alarm.' },
)

export const SeveritySchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const TimestampSchema = t.Date()

export const AlarmSchema = t.Object(
  {
    alarmModelName: t.Optional(t.Intersect([AlarmModelNameSchema, t.Unknown()])),
    alarmModelVersion: t.Optional(t.Intersect([AlarmModelVersionSchema, t.Unknown()])),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
    alarmState: t.Optional(t.Intersect([AlarmStateSchema, t.Unknown()])),
    severity: t.Optional(t.Intersect([SeveritySchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information about an alarm.' },
)

export const DescribeAlarmResponseSchema = t.Object({
  alarm: t.Optional(t.Intersect([AlarmSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DetectorModelVersionSchema = t.String({ minLength: 1, maxLength: 128 })

export const VariableSchema = t.Object(
  {
    name: t.Intersect([VariableNameSchema, t.Unknown()]),
    value: t.Intersect([VariableValueSchema, t.Unknown()]),
  },
  { description: 'The current state of the variable.' },
)

export const VariablesSchema = t.Array(VariableSchema)

export const TimerSchema = t.Object(
  {
    name: t.Intersect([TimerNameSchema, t.Unknown()]),
    timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'The current state of a timer.' },
)

export const TimersSchema = t.Array(TimerSchema)

export const DetectorStateSchema = t.Object(
  {
    stateName: t.Intersect([StateNameSchema, t.Unknown()]),
    variables: t.Intersect([VariablesSchema, t.Unknown()]),
    timers: t.Intersect([TimersSchema, t.Unknown()]),
  },
  { description: 'Information about the current state of the detector instance.' },
)

export const DetectorSchema = t.Object(
  {
    detectorModelName: t.Optional(t.Intersect([DetectorModelNameSchema, t.Unknown()])),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
    detectorModelVersion: t.Optional(t.Intersect([DetectorModelVersionSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([DetectorStateSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about the detector (instance).' },
)

export const DescribeDetectorResponseSchema = t.Object({
  detector: t.Optional(t.Intersect([DetectorSchema, t.Unknown()])),
})

export const AlarmSummarySchema = t.Object(
  {
    alarmModelName: t.Optional(t.Intersect([AlarmModelNameSchema, t.Unknown()])),
    alarmModelVersion: t.Optional(t.Intersect([AlarmModelVersionSchema, t.Unknown()])),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
    stateName: t.Optional(t.Intersect([AlarmStateNameSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains a summary of an alarm.' },
)

export const AlarmSummariesSchema = t.Array(AlarmSummarySchema)

export const NextTokenSchema = t.String()

export const ListAlarmsResponseSchema = t.Object({
  alarmSummaries: t.Optional(t.Intersect([AlarmSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DetectorStateSummarySchema = t.Object(
  { stateName: t.Optional(t.Intersect([StateNameSchema, t.Unknown()])) },
  { description: 'Information about the detector state.' },
)

export const DetectorSummarySchema = t.Object(
  {
    detectorModelName: t.Optional(t.Intersect([DetectorModelNameSchema, t.Unknown()])),
    keyValue: t.Optional(t.Intersect([KeyValueSchema, t.Unknown()])),
    detectorModelVersion: t.Optional(t.Intersect([DetectorModelVersionSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([DetectorStateSummarySchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about the detector (instance).' },
)

export const DetectorSummariesSchema = t.Array(DetectorSummarySchema)

export const ListDetectorsResponseSchema = t.Object({
  detectorSummaries: t.Optional(t.Intersect([DetectorSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AcknowledgeAlarmActionRequestsSchema = t.Array(AcknowledgeAlarmActionRequestSchema, {
  minItems: 1,
})

export const BatchAcknowledgeAlarmRequestSchema = t.Object(
  { acknowledgeActionRequests: t.Intersect([AcknowledgeAlarmActionRequestsSchema, t.Unknown()]) },
  { title: 'BatchAcknowledgeAlarmRequest' },
)

export const DeleteDetectorRequestsSchema = t.Array(DeleteDetectorRequestSchema, { minItems: 1 })

export const BatchDeleteDetectorRequestSchema = t.Object(
  { detectors: t.Intersect([DeleteDetectorRequestsSchema, t.Unknown()]) },
  { title: 'BatchDeleteDetectorRequest' },
)

export const DisableAlarmActionRequestsSchema = t.Array(DisableAlarmActionRequestSchema, {
  minItems: 1,
})

export const BatchDisableAlarmRequestSchema = t.Object(
  { disableActionRequests: t.Intersect([DisableAlarmActionRequestsSchema, t.Unknown()]) },
  { title: 'BatchDisableAlarmRequest' },
)

export const EnableAlarmActionRequestsSchema = t.Array(EnableAlarmActionRequestSchema, {
  minItems: 1,
})

export const BatchEnableAlarmRequestSchema = t.Object(
  { enableActionRequests: t.Intersect([EnableAlarmActionRequestsSchema, t.Unknown()]) },
  { title: 'BatchEnableAlarmRequest' },
)

export const MessagesSchema = t.Array(MessageSchema, { minItems: 1 })

export const BatchPutMessageRequestSchema = t.Object(
  { messages: t.Intersect([MessagesSchema, t.Unknown()]) },
  { title: 'BatchPutMessageRequest' },
)

export const ResetAlarmActionRequestsSchema = t.Array(ResetAlarmActionRequestSchema, {
  minItems: 1,
})

export const BatchResetAlarmRequestSchema = t.Object(
  { resetActionRequests: t.Intersect([ResetAlarmActionRequestsSchema, t.Unknown()]) },
  { title: 'BatchResetAlarmRequest' },
)

export const SnoozeAlarmActionRequestsSchema = t.Array(SnoozeAlarmActionRequestSchema, {
  minItems: 1,
})

export const BatchSnoozeAlarmRequestSchema = t.Object(
  { snoozeActionRequests: t.Intersect([SnoozeAlarmActionRequestsSchema, t.Unknown()]) },
  { title: 'BatchSnoozeAlarmRequest' },
)

export const UpdateDetectorRequestsSchema = t.Array(UpdateDetectorRequestSchema, { minItems: 1 })

export const BatchUpdateDetectorRequestSchema = t.Object(
  { detectors: t.Intersect([UpdateDetectorRequestsSchema, t.Unknown()]) },
  { title: 'BatchUpdateDetectorRequest' },
)

export const DescribeAlarmRequestSchema = t.Object({}, { title: 'DescribeAlarmRequest' })

export const DescribeDetectorRequestSchema = t.Object({}, { title: 'DescribeDetectorRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const ListAlarmsRequestSchema = t.Object({}, { title: 'ListAlarmsRequest' })

export const ListDetectorsRequestSchema = t.Object({}, { title: 'ListDetectorsRequest' })
