import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const RequestIdSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'RequestId' })

export type RequestId = typeof RequestIdSchema.infer

export const ErrorCodeSchema = type(
  "'ResourceNotFoundException' | 'InvalidRequestException' | 'InternalFailureException' | 'ServiceUnavailableException' | 'ThrottlingException'",
).configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const BatchAlarmActionErrorEntrySchema = type({
  'requestId?': type(RequestIdSchema).and(
    type('unknown').describe('The request ID. Each ID must be unique within each batch.'),
  ),
  'errorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('A message that describes the error.'),
  ),
})
  .describe(
    '<p>Contains error messages associated with one of the following requests:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchAcknowledgeAlarm.html">BatchAcknowledgeAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDisableAlarm.html">BatchDisableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchEnableAlarm.html">BatchEnableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchResetAlarm.html">BatchResetAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchSnoozeAlarm.html">BatchSnoozeAlarm</a> </p> </li> </ul>',
  )
  .configure({ ref: 'BatchAlarmActionErrorEntry' })

export type BatchAlarmActionErrorEntry = typeof BatchAlarmActionErrorEntrySchema.infer

export const BatchAlarmActionErrorEntriesSchema = type(BatchAlarmActionErrorEntrySchema)
  .array()
  .configure({ ref: 'BatchAlarmActionErrorEntries' })

export type BatchAlarmActionErrorEntries = typeof BatchAlarmActionErrorEntriesSchema.infer

export const BatchAcknowledgeAlarmResponseSchema = type({
  'errorEntries?': type(BatchAlarmActionErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
    ),
  ),
}).configure({ ref: 'BatchAcknowledgeAlarmResponse' })

export type BatchAcknowledgeAlarmResponse = typeof BatchAcknowledgeAlarmResponseSchema.infer

export const AlarmModelNameSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AlarmModelName' })

export type AlarmModelName = typeof AlarmModelNameSchema.infer

export const KeyValueSchema = type('string')
  .and(/^[a-zA-Z0-9\-_:]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'KeyValue' })

export type KeyValue = typeof KeyValueSchema.infer

export const NoteSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Note' })

export type Note = typeof NoteSchema.infer

export const AcknowledgeAlarmActionRequestSchema = type({
  requestId: type(RequestIdSchema).and(
    type('unknown').describe('The request ID. Each ID must be unique within each batch.'),
  ),
  alarmModelName: type(AlarmModelNameSchema).and(
    type('unknown').describe('The name of the alarm model.'),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
    ),
  ),
  'note?': type(NoteSchema).and(
    type('unknown').describe('The note that you can leave when you acknowledge the alarm.'),
  ),
})
  .describe('Information needed to acknowledge the alarm.')
  .configure({ ref: 'AcknowledgeAlarmActionRequest' })

export type AcknowledgeAlarmActionRequest = typeof AcknowledgeAlarmActionRequestSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown').configure({
  ref: 'InternalFailureException',
})

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const MessageIdSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'MessageId' })

export type MessageId = typeof MessageIdSchema.infer

export const BatchDeleteDetectorErrorEntrySchema = type({
  'messageId?': type(MessageIdSchema).and(
    type('unknown').describe(
      'The ID of the message that caused the error. (See the value of the <code>"messageId"</code> in the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDeleteDetector.html#iotevents-iotevents-data_BatchDeleteDetector-request-detectors">detectors</a> object of the <code>DeleteDetectorRequest</code>.)',
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('A message that describes the error.'),
  ),
})
  .describe('Contains error messages associated with the deletion request.')
  .configure({ ref: 'BatchDeleteDetectorErrorEntry' })

export type BatchDeleteDetectorErrorEntry = typeof BatchDeleteDetectorErrorEntrySchema.infer

export const BatchDeleteDetectorErrorEntriesSchema = type(BatchDeleteDetectorErrorEntrySchema)
  .array()
  .configure({ ref: 'BatchDeleteDetectorErrorEntries' })

export type BatchDeleteDetectorErrorEntries = typeof BatchDeleteDetectorErrorEntriesSchema.infer

export const BatchDeleteDetectorResponseSchema = type({
  'batchDeleteDetectorErrorEntries?': type(BatchDeleteDetectorErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of errors associated with the request, or an empty array (<code>[]</code>) if there are no errors. Each error entry contains a <code>messageId</code> that helps you identify the entry that failed.',
    ),
  ),
}).configure({ ref: 'BatchDeleteDetectorResponse' })

export type BatchDeleteDetectorResponse = typeof BatchDeleteDetectorResponseSchema.infer

export const DetectorModelNameSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DetectorModelName' })

export type DetectorModelName = typeof DetectorModelNameSchema.infer

export const DeleteDetectorRequestSchema = type({
  messageId: type(MessageIdSchema).and(
    type('unknown').describe(
      'The ID to assign to the <code>DeleteDetectorRequest</code>. Each <code>"messageId"</code> must be unique within each batch sent.',
    ),
  ),
  detectorModelName: type(DetectorModelNameSchema).and(
    type('unknown').describe(
      'The name of the detector model that was used to create the detector instance.',
    ),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateDetectorModel.html#iotevents-CreateDetectorModel-request-key">key</a> used to identify the detector. ',
    ),
  ),
})
  .describe('Information used to delete the detector model.')
  .configure({ ref: 'DeleteDetectorRequest' })

export type DeleteDetectorRequest = typeof DeleteDetectorRequestSchema.infer

export const BatchDisableAlarmResponseSchema = type({
  'errorEntries?': type(BatchAlarmActionErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
    ),
  ),
}).configure({ ref: 'BatchDisableAlarmResponse' })

export type BatchDisableAlarmResponse = typeof BatchDisableAlarmResponseSchema.infer

export const DisableAlarmActionRequestSchema = type({
  requestId: type(RequestIdSchema).and(
    type('unknown').describe('The request ID. Each ID must be unique within each batch.'),
  ),
  alarmModelName: type(AlarmModelNameSchema).and(
    type('unknown').describe('The name of the alarm model.'),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
    ),
  ),
  'note?': type(NoteSchema).and(
    type('unknown').describe('The note that you can leave when you disable the alarm.'),
  ),
})
  .describe('Information used to disable the alarm.')
  .configure({ ref: 'DisableAlarmActionRequest' })

export type DisableAlarmActionRequest = typeof DisableAlarmActionRequestSchema.infer

export const BatchEnableAlarmResponseSchema = type({
  'errorEntries?': type(BatchAlarmActionErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
    ),
  ),
}).configure({ ref: 'BatchEnableAlarmResponse' })

export type BatchEnableAlarmResponse = typeof BatchEnableAlarmResponseSchema.infer

export const EnableAlarmActionRequestSchema = type({
  requestId: type(RequestIdSchema).and(
    type('unknown').describe('The request ID. Each ID must be unique within each batch.'),
  ),
  alarmModelName: type(AlarmModelNameSchema).and(
    type('unknown').describe('The name of the alarm model.'),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
    ),
  ),
  'note?': type(NoteSchema).and(
    type('unknown').describe('The note that you can leave when you enable the alarm.'),
  ),
})
  .describe('Information needed to enable the alarm.')
  .configure({ ref: 'EnableAlarmActionRequest' })

export type EnableAlarmActionRequest = typeof EnableAlarmActionRequestSchema.infer

export const BatchPutMessageErrorEntrySchema = type({
  'messageId?': type(MessageIdSchema).and(
    type('unknown').describe(
      'The ID of the message that caused the error. (See the value corresponding to the <code>"messageId"</code> key in the <code>"message"</code> object.)',
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('A message that describes the error.'),
  ),
})
  .describe('Contains information about the errors encountered.')
  .configure({ ref: 'BatchPutMessageErrorEntry' })

export type BatchPutMessageErrorEntry = typeof BatchPutMessageErrorEntrySchema.infer

export const BatchPutMessageErrorEntriesSchema = type(BatchPutMessageErrorEntrySchema)
  .array()
  .configure({ ref: 'BatchPutMessageErrorEntries' })

export type BatchPutMessageErrorEntries = typeof BatchPutMessageErrorEntriesSchema.infer

export const BatchPutMessageResponseSchema = type({
  'BatchPutMessageErrorEntries?': type(BatchPutMessageErrorEntriesSchema).and(
    type('unknown').describe('A list of any errors encountered when sending the messages.'),
  ),
}).configure({ ref: 'BatchPutMessageResponse' })

export type BatchPutMessageResponse = typeof BatchPutMessageResponseSchema.infer

export const EphemeralInputNameSchema = type('string')
  .and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'EphemeralInputName' })

export type EphemeralInputName = typeof EphemeralInputNameSchema.infer

export const PayloadSchema = type('string').configure({ ref: 'Payload' })

export type Payload = typeof PayloadSchema.infer

export const EpochMilliTimestampSchema = type(
  'number.integer >= 1 & number.integer <= 9223372036854776000',
).configure({ ref: 'EpochMilliTimestamp' })

export type EpochMilliTimestamp = typeof EpochMilliTimestampSchema.infer

export const TimestampValueSchema = type({
  'timeInMillis?': type(EpochMilliTimestampSchema).and(
    type('unknown').describe('The value of the timestamp, in the Unix epoch format.'),
  ),
})
  .describe('Contains information about a timestamp.')
  .configure({ ref: 'TimestampValue' })

export type TimestampValue = typeof TimestampValueSchema.infer

export const MessageSchema = type({
  messageId: type(MessageIdSchema).and(
    type('unknown').describe(
      'The ID to assign to the message. Within each batch sent, each <code>"messageId"</code> must be unique.',
    ),
  ),
  inputName: type(EphemeralInputNameSchema).and(
    type('unknown').describe(
      'The name of the input into which the message payload is transformed.',
    ),
  ),
  payload: type(PayloadSchema).and(
    type('unknown').describe(
      'The payload of the message. This can be a JSON string or a Base-64-encoded string representing binary data (in which case you must decode it).',
    ),
  ),
  'timestamp?': type(TimestampValueSchema).and(
    type('unknown').describe('The timestamp associated with the message.'),
  ),
})
  .describe('Information about a message.')
  .configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const BatchResetAlarmResponseSchema = type({
  'errorEntries?': type(BatchAlarmActionErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
    ),
  ),
}).configure({ ref: 'BatchResetAlarmResponse' })

export type BatchResetAlarmResponse = typeof BatchResetAlarmResponseSchema.infer

export const ResetAlarmActionRequestSchema = type({
  requestId: type(RequestIdSchema).and(
    type('unknown').describe('The request ID. Each ID must be unique within each batch.'),
  ),
  alarmModelName: type(AlarmModelNameSchema).and(
    type('unknown').describe('The name of the alarm model.'),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
    ),
  ),
  'note?': type(NoteSchema).and(
    type('unknown').describe('The note that you can leave when you reset the alarm.'),
  ),
})
  .describe('Information needed to reset the alarm.')
  .configure({ ref: 'ResetAlarmActionRequest' })

export type ResetAlarmActionRequest = typeof ResetAlarmActionRequestSchema.infer

export const BatchSnoozeAlarmResponseSchema = type({
  'errorEntries?': type(BatchAlarmActionErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
    ),
  ),
}).configure({ ref: 'BatchSnoozeAlarmResponse' })

export type BatchSnoozeAlarmResponse = typeof BatchSnoozeAlarmResponseSchema.infer

export const SnoozeDurationSchema = type('number.integer').configure({ ref: 'SnoozeDuration' })

export type SnoozeDuration = typeof SnoozeDurationSchema.infer

export const SnoozeAlarmActionRequestSchema = type({
  requestId: type(RequestIdSchema).and(
    type('unknown').describe('The request ID. Each ID must be unique within each batch.'),
  ),
  alarmModelName: type(AlarmModelNameSchema).and(
    type('unknown').describe('The name of the alarm model.'),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
    ),
  ),
  'note?': type(NoteSchema).and(
    type('unknown').describe('The note that you can leave when you snooze the alarm.'),
  ),
  snoozeDuration: type(SnoozeDurationSchema).and(
    type('unknown').describe(
      'The snooze time in seconds. The alarm automatically changes to the <code>NORMAL</code> state after this duration.',
    ),
  ),
})
  .describe('Information needed to snooze the alarm.')
  .configure({ ref: 'SnoozeAlarmActionRequest' })

export type SnoozeAlarmActionRequest = typeof SnoozeAlarmActionRequestSchema.infer

export const BatchUpdateDetectorErrorEntrySchema = type({
  'messageId?': type(MessageIdSchema).and(
    type('unknown').describe(
      'The <code>"messageId"</code> of the update request that caused the error. (The value of the <code>"messageId"</code> in the update request <code>"Detector"</code> object.)',
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('A message that describes the error.'),
  ),
})
  .describe('Information about the error that occurred when attempting to update a detector.')
  .configure({ ref: 'BatchUpdateDetectorErrorEntry' })

export type BatchUpdateDetectorErrorEntry = typeof BatchUpdateDetectorErrorEntrySchema.infer

export const BatchUpdateDetectorErrorEntriesSchema = type(BatchUpdateDetectorErrorEntrySchema)
  .array()
  .configure({ ref: 'BatchUpdateDetectorErrorEntries' })

export type BatchUpdateDetectorErrorEntries = typeof BatchUpdateDetectorErrorEntriesSchema.infer

export const BatchUpdateDetectorResponseSchema = type({
  'batchUpdateDetectorErrorEntries?': type(BatchUpdateDetectorErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of those detector updates that resulted in errors. (If an error is listed here, the specific update did not occur.)',
    ),
  ),
}).configure({ ref: 'BatchUpdateDetectorResponse' })

export type BatchUpdateDetectorResponse = typeof BatchUpdateDetectorResponseSchema.infer

export const StateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'StateName' })

export type StateName = typeof StateNameSchema.infer

export const VariableNameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'VariableName' })

export type VariableName = typeof VariableNameSchema.infer

export const VariableValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'VariableValue' })

export type VariableValue = typeof VariableValueSchema.infer

export const VariableDefinitionSchema = type({
  name: type(VariableNameSchema).and(type('unknown').describe('The name of the variable.')),
  value: type(VariableValueSchema).and(type('unknown').describe('The new value of the variable.')),
})
  .describe('The new value of the variable.')
  .configure({ ref: 'VariableDefinition' })

export type VariableDefinition = typeof VariableDefinitionSchema.infer

export const VariableDefinitionsSchema = type(VariableDefinitionSchema)
  .array()
  .configure({ ref: 'VariableDefinitions' })

export type VariableDefinitions = typeof VariableDefinitionsSchema.infer

export const TimerNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TimerName' })

export type TimerName = typeof TimerNameSchema.infer

export const SecondsSchema = type('number.integer').configure({ ref: 'Seconds' })

export type Seconds = typeof SecondsSchema.infer

export const TimerDefinitionSchema = type({
  name: type(TimerNameSchema).and(type('unknown').describe('The name of the timer.')),
  seconds: type(SecondsSchema).and(
    type('unknown').describe(
      'The new setting of the timer (the number of seconds before the timer elapses).',
    ),
  ),
})
  .describe('The new setting of a timer.')
  .configure({ ref: 'TimerDefinition' })

export type TimerDefinition = typeof TimerDefinitionSchema.infer

export const TimerDefinitionsSchema = type(TimerDefinitionSchema)
  .array()
  .configure({ ref: 'TimerDefinitions' })

export type TimerDefinitions = typeof TimerDefinitionsSchema.infer

export const DetectorStateDefinitionSchema = type({
  stateName: type(StateNameSchema).and(
    type('unknown').describe('The name of the new state of the detector (instance).'),
  ),
  variables: type(VariableDefinitionsSchema).and(
    type('unknown').describe(
      "The new values of the detector's variables. Any variable whose value isn't specified is cleared.",
    ),
  ),
  timers: type(TimerDefinitionsSchema).and(
    type('unknown').describe(
      "The new values of the detector's timers. Any timer whose value isn't specified is cleared, and its timeout event won't occur.",
    ),
  ),
})
  .describe('The new state, variable values, and timer settings of the detector (instance).')
  .configure({ ref: 'DetectorStateDefinition' })

export type DetectorStateDefinition = typeof DetectorStateDefinitionSchema.infer

export const UpdateDetectorRequestSchema = type({
  messageId: type(MessageIdSchema).and(
    type('unknown').describe(
      'The ID to assign to the detector update <code>"message"</code>. Each <code>"messageId"</code> must be unique within each batch sent.',
    ),
  ),
  detectorModelName: type(DetectorModelNameSchema).and(
    type('unknown').describe(
      'The name of the detector model that created the detectors (instances).',
    ),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the input key attribute (identifying the device or system) that caused the creation of this detector (instance).',
    ),
  ),
  state: type(DetectorStateDefinitionSchema).and(
    type('unknown').describe(
      'The new state, variable values, and timer settings of the detector (instance).',
    ),
  ),
})
  .describe('Information used to update the detector (instance).')
  .configure({ ref: 'UpdateDetectorRequest' })

export type UpdateDetectorRequest = typeof UpdateDetectorRequestSchema.infer

export const AlarmModelVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AlarmModelVersion' })

export type AlarmModelVersion = typeof AlarmModelVersionSchema.infer

export const AlarmStateNameSchema = type(
  "'DISABLED' | 'NORMAL' | 'ACTIVE' | 'ACKNOWLEDGED' | 'SNOOZE_DISABLED' | 'LATCHED'",
).configure({ ref: 'AlarmStateName' })

export type AlarmStateName = typeof AlarmStateNameSchema.infer

export const InputPropertyValueSchema = type('string').configure({ ref: 'InputPropertyValue' })

export type InputPropertyValue = typeof InputPropertyValueSchema.infer

export const ComparisonOperatorSchema = type(
  "'GREATER' | 'GREATER_OR_EQUAL' | 'LESS' | 'LESS_OR_EQUAL' | 'EQUAL' | 'NOT_EQUAL'",
).configure({ ref: 'ComparisonOperator' })

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const ThresholdValueSchema = type('string').configure({ ref: 'ThresholdValue' })

export type ThresholdValue = typeof ThresholdValueSchema.infer

export const SimpleRuleEvaluationSchema = type({
  'inputPropertyValue?': type(InputPropertyValueSchema).and(
    type('unknown').describe(
      'The value of the input property, on the left side of the comparison operator.',
    ),
  ),
  'operator?': type(ComparisonOperatorSchema).and(
    type('unknown').describe('The comparison operator.'),
  ),
  'thresholdValue?': type(ThresholdValueSchema).and(
    type('unknown').describe('The threshold value, on the right side of the comparison operator.'),
  ),
})
  .describe('Information needed to compare two values with a comparison operator.')
  .configure({ ref: 'SimpleRuleEvaluation' })

export type SimpleRuleEvaluation = typeof SimpleRuleEvaluationSchema.infer

export const RuleEvaluationSchema = type({
  'simpleRuleEvaluation?': type(SimpleRuleEvaluationSchema).and(
    type('unknown').describe(
      'Information needed to compare two values with a comparison operator.',
    ),
  ),
})
  .describe('Information needed to evaluate data.')
  .configure({ ref: 'RuleEvaluation' })

export type RuleEvaluation = typeof RuleEvaluationSchema.infer

export const CustomerActionNameSchema = type(
  "'SNOOZE' | 'ENABLE' | 'DISABLE' | 'ACKNOWLEDGE' | 'RESET'",
).configure({ ref: 'CustomerActionName' })

export type CustomerActionName = typeof CustomerActionNameSchema.infer

export const SnoozeActionConfigurationSchema = type({
  'snoozeDuration?': type(SnoozeDurationSchema).and(
    type('unknown').describe(
      'The snooze time in seconds. The alarm automatically changes to the <code>NORMAL</code> state after this duration.',
    ),
  ),
  'note?': type(NoteSchema).and(
    type('unknown').describe('The note that you can leave when you snooze the alarm.'),
  ),
})
  .describe('Contains the configuration information of a snooze action.')
  .configure({ ref: 'SnoozeActionConfiguration' })

export type SnoozeActionConfiguration = typeof SnoozeActionConfigurationSchema.infer

export const EnableActionConfigurationSchema = type({
  'note?': type(NoteSchema).and(
    type('unknown').describe('The note that you can leave when you enable the alarm.'),
  ),
})
  .describe('Contains the configuration information of an enable action.')
  .configure({ ref: 'EnableActionConfiguration' })

export type EnableActionConfiguration = typeof EnableActionConfigurationSchema.infer

export const DisableActionConfigurationSchema = type({
  'note?': type(NoteSchema).and(
    type('unknown').describe('The note that you can leave when you disable the alarm.'),
  ),
})
  .describe('Contains the configuration information of a disable action.')
  .configure({ ref: 'DisableActionConfiguration' })

export type DisableActionConfiguration = typeof DisableActionConfigurationSchema.infer

export const AcknowledgeActionConfigurationSchema = type({
  'note?': type(NoteSchema).and(
    type('unknown').describe('The note that you can leave when you acknowledge the alarm.'),
  ),
})
  .describe('Contains the configuration information of an acknowledge action.')
  .configure({ ref: 'AcknowledgeActionConfiguration' })

export type AcknowledgeActionConfiguration = typeof AcknowledgeActionConfigurationSchema.infer

export const ResetActionConfigurationSchema = type({
  'note?': type(NoteSchema).and(
    type('unknown').describe('The note that you can leave when you reset the alarm.'),
  ),
})
  .describe('Contains the configuration information of a reset action.')
  .configure({ ref: 'ResetActionConfiguration' })

export type ResetActionConfiguration = typeof ResetActionConfigurationSchema.infer

export const CustomerActionSchema = type({
  'actionName?': type(CustomerActionNameSchema).and(
    type('unknown').describe(
      '<p>The name of the action. The action name can be one of the following values:</p> <ul> <li> <p> <code>SNOOZE</code> - When you snooze the alarm, the alarm state changes to <code>SNOOZE_DISABLED</code>.</p> </li> <li> <p> <code>ENABLE</code> - When you enable the alarm, the alarm state changes to <code>NORMAL</code>.</p> </li> <li> <p> <code>DISABLE</code> - When you disable the alarm, the alarm state changes to <code>DISABLED</code>.</p> </li> <li> <p> <code>ACKNOWLEDGE</code> - When you acknowledge the alarm, the alarm state changes to <code>ACKNOWLEDGED</code>.</p> </li> <li> <p> <code>RESET</code> - When you reset the alarm, the alarm state changes to <code>NORMAL</code>.</p> </li> </ul> <p>For more information, see the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_AlarmState.html">AlarmState</a> API.</p>',
    ),
  ),
  'snoozeActionConfiguration?': type(SnoozeActionConfigurationSchema).and(
    type('unknown').describe('Contains the configuration information of a snooze action.'),
  ),
  'enableActionConfiguration?': type(EnableActionConfigurationSchema).and(
    type('unknown').describe('Contains the configuration information of an enable action.'),
  ),
  'disableActionConfiguration?': type(DisableActionConfigurationSchema).and(
    type('unknown').describe('Contains the configuration information of a disable action.'),
  ),
  'acknowledgeActionConfiguration?': type(AcknowledgeActionConfigurationSchema).and(
    type('unknown').describe('Contains the configuration information of an acknowledge action.'),
  ),
  'resetActionConfiguration?': type(ResetActionConfigurationSchema).and(
    type('unknown').describe('Contains the configuration information of a reset action.'),
  ),
})
  .describe('Contains information about the action that you can take to respond to the alarm.')
  .configure({ ref: 'CustomerAction' })

export type CustomerAction = typeof CustomerActionSchema.infer

export const EventTypeSchema = type("'STATE_CHANGE'").configure({ ref: 'EventType' })

export type EventType = typeof EventTypeSchema.infer

export const TriggerTypeSchema = type("'SNOOZE_TIMEOUT'").configure({ ref: 'TriggerType' })

export type TriggerType = typeof TriggerTypeSchema.infer

export const StateChangeConfigurationSchema = type({
  'triggerType?': type(TriggerTypeSchema).and(
    type('unknown').describe(
      'The trigger type. If the value is <code>SNOOZE_TIMEOUT</code>, the snooze duration ends and the alarm automatically changes to the <code>NORMAL</code> state.',
    ),
  ),
})
  .describe('Contains the configuration information of alarm state changes.')
  .configure({ ref: 'StateChangeConfiguration' })

export type StateChangeConfiguration = typeof StateChangeConfigurationSchema.infer

export const SystemEventSchema = type({
  'eventType?': type(EventTypeSchema).and(
    type('unknown').describe(
      'The event type. If the value is <code>STATE_CHANGE</code>, the event contains information about alarm state changes.',
    ),
  ),
  'stateChangeConfiguration?': type(StateChangeConfigurationSchema).and(
    type('unknown').describe('Contains the configuration information of alarm state changes.'),
  ),
})
  .describe('Contains information about alarm state changes.')
  .configure({ ref: 'SystemEvent' })

export type SystemEvent = typeof SystemEventSchema.infer

export const AlarmStateSchema = type({
  'stateName?': type(AlarmStateNameSchema).and(
    type('unknown').describe(
      "<p>The name of the alarm state. The state name can be one of the following values:</p> <ul> <li> <p> <code>DISABLED</code> - When the alarm is in the <code>DISABLED</code> state, it isn't ready to evaluate data. To enable the alarm, you must change the alarm to the <code>NORMAL</code> state.</p> </li> <li> <p> <code>NORMAL</code> - When the alarm is in the <code>NORMAL</code> state, it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVE</code> - If the alarm is in the <code>ACTIVE</code> state, the alarm is invoked.</p> </li> <li> <p> <code>ACKNOWLEDGED</code> - When the alarm is in the <code>ACKNOWLEDGED</code> state, the alarm was invoked and you acknowledged the alarm.</p> </li> <li> <p> <code>SNOOZE_DISABLED</code> - When the alarm is in the <code>SNOOZE_DISABLED</code> state, the alarm is disabled for a specified period of time. After the snooze time, the alarm automatically changes to the <code>NORMAL</code> state. </p> </li> <li> <p> <code>LATCHED</code> - When the alarm is in the <code>LATCHED</code> state, the alarm was invoked. However, the data that the alarm is currently evaluating is within the specified range. To change the alarm to the <code>NORMAL</code> state, you must acknowledge the alarm.</p> </li> </ul>",
    ),
  ),
  'ruleEvaluation?': type(RuleEvaluationSchema).and(
    type('unknown').describe('Information needed to evaluate data.'),
  ),
  'customerAction?': type(CustomerActionSchema).and(
    type('unknown').describe(
      'Contains information about the action that you can take to respond to the alarm.',
    ),
  ),
  'systemEvent?': type(SystemEventSchema).and(
    type('unknown').describe('Contains information about alarm state changes.'),
  ),
})
  .describe('Contains information about the current state of the alarm.')
  .configure({ ref: 'AlarmState' })

export type AlarmState = typeof AlarmStateSchema.infer

export const SeveritySchema = type('number.integer >= 0 & number.integer <= 2147483647').configure({
  ref: 'Severity',
})

export type Severity = typeof SeveritySchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const AlarmSchema = type({
  'alarmModelName?': type(AlarmModelNameSchema).and(
    type('unknown').describe('The name of the alarm model.'),
  ),
  'alarmModelVersion?': type(AlarmModelVersionSchema).and(
    type('unknown').describe('The version of the alarm model.'),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
    ),
  ),
  'alarmState?': type(AlarmStateSchema).and(
    type('unknown').describe('Contains information about the current state of the alarm.'),
  ),
  'severity?': type(SeveritySchema).and(
    type('unknown').describe(
      'A non-negative integer that reflects the severity level of the alarm.',
    ),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the alarm was created, in the Unix epoch format.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the alarm was last updated, in the Unix epoch format.'),
  ),
})
  .describe('Contains information about an alarm.')
  .configure({ ref: 'Alarm' })

export type Alarm = typeof AlarmSchema.infer

export const DescribeAlarmResponseSchema = type({
  'alarm?': type(AlarmSchema).and(type('unknown').describe('Contains information about an alarm.')),
}).configure({ ref: 'DescribeAlarmResponse' })

export type DescribeAlarmResponse = typeof DescribeAlarmResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const DetectorModelVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DetectorModelVersion' })

export type DetectorModelVersion = typeof DetectorModelVersionSchema.infer

export const VariableSchema = type({
  name: type(VariableNameSchema).and(type('unknown').describe('The name of the variable.')),
  value: type(VariableValueSchema).and(
    type('unknown').describe('The current value of the variable.'),
  ),
})
  .describe('The current state of the variable.')
  .configure({ ref: 'Variable' })

export type Variable = typeof VariableSchema.infer

export const VariablesSchema = type(VariableSchema).array().configure({ ref: 'Variables' })

export type Variables = typeof VariablesSchema.infer

export const TimerSchema = type({
  name: type(TimerNameSchema).and(type('unknown').describe('The name of the timer.')),
  timestamp: type(TimestampSchema).and(
    type('unknown').describe('The expiration time for the timer.'),
  ),
})
  .describe('The current state of a timer.')
  .configure({ ref: 'Timer' })

export type Timer = typeof TimerSchema.infer

export const TimersSchema = type(TimerSchema).array().configure({ ref: 'Timers' })

export type Timers = typeof TimersSchema.infer

export const DetectorStateSchema = type({
  stateName: type(StateNameSchema).and(type('unknown').describe('The name of the state.')),
  variables: type(VariablesSchema).and(
    type('unknown').describe("The current values of the detector's variables."),
  ),
  timers: type(TimersSchema).and(
    type('unknown').describe("The current state of the detector's timers."),
  ),
})
  .describe('Information about the current state of the detector instance.')
  .configure({ ref: 'DetectorState' })

export type DetectorState = typeof DetectorStateSchema.infer

export const DetectorSchema = type({
  'detectorModelName?': type(DetectorModelNameSchema).and(
    type('unknown').describe(
      'The name of the detector model that created this detector (instance).',
    ),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the key (identifying the device or system) that caused the creation of this detector (instance).',
    ),
  ),
  'detectorModelVersion?': type(DetectorModelVersionSchema).and(
    type('unknown').describe(
      'The version of the detector model that created this detector (instance).',
    ),
  ),
  'state?': type(DetectorStateSchema).and(
    type('unknown').describe('The current state of the detector (instance).'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the detector (instance) was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the detector (instance) was last updated.'),
  ),
})
  .describe('Information about the detector (instance).')
  .configure({ ref: 'Detector' })

export type Detector = typeof DetectorSchema.infer

export const DescribeDetectorResponseSchema = type({
  'detector?': type(DetectorSchema).and(
    type('unknown').describe('Information about the detector (instance).'),
  ),
}).configure({ ref: 'DescribeDetectorResponse' })

export type DescribeDetectorResponse = typeof DescribeDetectorResponseSchema.infer

export const AlarmSummarySchema = type({
  'alarmModelName?': type(AlarmModelNameSchema).and(
    type('unknown').describe('The name of the alarm model.'),
  ),
  'alarmModelVersion?': type(AlarmModelVersionSchema).and(
    type('unknown').describe('The version of the alarm model.'),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
    ),
  ),
  'stateName?': type(AlarmStateNameSchema).and(
    type('unknown').describe(
      "<p>The name of the alarm state. The state name can be one of the following values:</p> <ul> <li> <p> <code>DISABLED</code> - When the alarm is in the <code>DISABLED</code> state, it isn't ready to evaluate data. To enable the alarm, you must change the alarm to the <code>NORMAL</code> state.</p> </li> <li> <p> <code>NORMAL</code> - When the alarm is in the <code>NORMAL</code> state, it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVE</code> - If the alarm is in the <code>ACTIVE</code> state, the alarm is invoked.</p> </li> <li> <p> <code>ACKNOWLEDGED</code> - When the alarm is in the <code>ACKNOWLEDGED</code> state, the alarm was invoked and you acknowledged the alarm.</p> </li> <li> <p> <code>SNOOZE_DISABLED</code> - When the alarm is in the <code>SNOOZE_DISABLED</code> state, the alarm is disabled for a specified period of time. After the snooze time, the alarm automatically changes to the <code>NORMAL</code> state. </p> </li> <li> <p> <code>LATCHED</code> - When the alarm is in the <code>LATCHED</code> state, the alarm was invoked. However, the data that the alarm is currently evaluating is within the specified range. To change the alarm to the <code>NORMAL</code> state, you must acknowledge the alarm.</p> </li> </ul>",
    ),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the alarm was created, in the Unix epoch format.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the alarm was last updated, in the Unix epoch format.'),
  ),
})
  .describe('Contains a summary of an alarm.')
  .configure({ ref: 'AlarmSummary' })

export type AlarmSummary = typeof AlarmSummarySchema.infer

export const AlarmSummariesSchema = type(AlarmSummarySchema)
  .array()
  .configure({ ref: 'AlarmSummaries' })

export type AlarmSummaries = typeof AlarmSummariesSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ListAlarmsResponseSchema = type({
  'alarmSummaries?': type(AlarmSummariesSchema).and(
    type('unknown').describe('A list that summarizes each alarm.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListAlarmsResponse' })

export type ListAlarmsResponse = typeof ListAlarmsResponseSchema.infer

export const DetectorStateSummarySchema = type({
  'stateName?': type(StateNameSchema).and(type('unknown').describe('The name of the state.')),
})
  .describe('Information about the detector state.')
  .configure({ ref: 'DetectorStateSummary' })

export type DetectorStateSummary = typeof DetectorStateSummarySchema.infer

export const DetectorSummarySchema = type({
  'detectorModelName?': type(DetectorModelNameSchema).and(
    type('unknown').describe(
      'The name of the detector model that created this detector (instance).',
    ),
  ),
  'keyValue?': type(KeyValueSchema).and(
    type('unknown').describe(
      'The value of the key (identifying the device or system) that caused the creation of this detector (instance).',
    ),
  ),
  'detectorModelVersion?': type(DetectorModelVersionSchema).and(
    type('unknown').describe(
      'The version of the detector model that created this detector (instance).',
    ),
  ),
  'state?': type(DetectorStateSummarySchema).and(
    type('unknown').describe('The current state of the detector (instance).'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the detector (instance) was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the detector (instance) was last updated.'),
  ),
})
  .describe('Information about the detector (instance).')
  .configure({ ref: 'DetectorSummary' })

export type DetectorSummary = typeof DetectorSummarySchema.infer

export const DetectorSummariesSchema = type(DetectorSummarySchema)
  .array()
  .configure({ ref: 'DetectorSummaries' })

export type DetectorSummaries = typeof DetectorSummariesSchema.infer

export const ListDetectorsResponseSchema = type({
  'detectorSummaries?': type(DetectorSummariesSchema).and(
    type('unknown').describe('A list of summary information about the detectors (instances).'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListDetectorsResponse' })

export type ListDetectorsResponse = typeof ListDetectorsResponseSchema.infer

export const AcknowledgeAlarmActionRequestsSchema = type(
  type(AcknowledgeAlarmActionRequestSchema).array(),
)
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'AcknowledgeAlarmActionRequests' })

export type AcknowledgeAlarmActionRequests = typeof AcknowledgeAlarmActionRequestsSchema.infer

export const BatchAcknowledgeAlarmRequestSchema = type({
  acknowledgeActionRequests: type(AcknowledgeAlarmActionRequestsSchema).and(
    type('unknown').describe(
      'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
    ),
  ),
}).configure({ ref: 'BatchAcknowledgeAlarmRequest' })

export type BatchAcknowledgeAlarmRequest = typeof BatchAcknowledgeAlarmRequestSchema.infer

export const DeleteDetectorRequestsSchema = type(type(DeleteDetectorRequestSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'DeleteDetectorRequests' })

export type DeleteDetectorRequests = typeof DeleteDetectorRequestsSchema.infer

export const BatchDeleteDetectorRequestSchema = type({
  detectors: type(DeleteDetectorRequestsSchema).and(
    type('unknown').describe('The list of one or more detectors to be deleted.'),
  ),
}).configure({ ref: 'BatchDeleteDetectorRequest' })

export type BatchDeleteDetectorRequest = typeof BatchDeleteDetectorRequestSchema.infer

export const DisableAlarmActionRequestsSchema = type(type(DisableAlarmActionRequestSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'DisableAlarmActionRequests' })

export type DisableAlarmActionRequests = typeof DisableAlarmActionRequestsSchema.infer

export const BatchDisableAlarmRequestSchema = type({
  disableActionRequests: type(DisableAlarmActionRequestsSchema).and(
    type('unknown').describe(
      'The list of disable action requests. You can specify up to 10 requests per operation.',
    ),
  ),
}).configure({ ref: 'BatchDisableAlarmRequest' })

export type BatchDisableAlarmRequest = typeof BatchDisableAlarmRequestSchema.infer

export const EnableAlarmActionRequestsSchema = type(type(EnableAlarmActionRequestSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'EnableAlarmActionRequests' })

export type EnableAlarmActionRequests = typeof EnableAlarmActionRequestsSchema.infer

export const BatchEnableAlarmRequestSchema = type({
  enableActionRequests: type(EnableAlarmActionRequestsSchema).and(
    type('unknown').describe(
      'The list of enable action requests. You can specify up to 10 requests per operation.',
    ),
  ),
}).configure({ ref: 'BatchEnableAlarmRequest' })

export type BatchEnableAlarmRequest = typeof BatchEnableAlarmRequestSchema.infer

export const MessagesSchema = type(type(MessageSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'Messages' })

export type Messages = typeof MessagesSchema.infer

export const BatchPutMessageRequestSchema = type({
  messages: type(MessagesSchema).and(
    type('unknown').describe(
      'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
    ),
  ),
}).configure({ ref: 'BatchPutMessageRequest' })

export type BatchPutMessageRequest = typeof BatchPutMessageRequestSchema.infer

export const ResetAlarmActionRequestsSchema = type(type(ResetAlarmActionRequestSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'ResetAlarmActionRequests' })

export type ResetAlarmActionRequests = typeof ResetAlarmActionRequestsSchema.infer

export const BatchResetAlarmRequestSchema = type({
  resetActionRequests: type(ResetAlarmActionRequestsSchema).and(
    type('unknown').describe(
      'The list of reset action requests. You can specify up to 10 requests per operation.',
    ),
  ),
}).configure({ ref: 'BatchResetAlarmRequest' })

export type BatchResetAlarmRequest = typeof BatchResetAlarmRequestSchema.infer

export const SnoozeAlarmActionRequestsSchema = type(type(SnoozeAlarmActionRequestSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'SnoozeAlarmActionRequests' })

export type SnoozeAlarmActionRequests = typeof SnoozeAlarmActionRequestsSchema.infer

export const BatchSnoozeAlarmRequestSchema = type({
  snoozeActionRequests: type(SnoozeAlarmActionRequestsSchema).and(
    type('unknown').describe(
      'The list of snooze action requests. You can specify up to 10 requests per operation.',
    ),
  ),
}).configure({ ref: 'BatchSnoozeAlarmRequest' })

export type BatchSnoozeAlarmRequest = typeof BatchSnoozeAlarmRequestSchema.infer

export const UpdateDetectorRequestsSchema = type(type(UpdateDetectorRequestSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'UpdateDetectorRequests' })

export type UpdateDetectorRequests = typeof UpdateDetectorRequestsSchema.infer

export const BatchUpdateDetectorRequestSchema = type({
  detectors: type(UpdateDetectorRequestsSchema).and(
    type('unknown').describe(
      'The list of detectors (instances) to update, along with the values to update.',
    ),
  ),
}).configure({ ref: 'BatchUpdateDetectorRequest' })

export type BatchUpdateDetectorRequest = typeof BatchUpdateDetectorRequestSchema.infer

export const DescribeAlarmRequestSchema = type({}).configure({ ref: 'DescribeAlarmRequest' })

export type DescribeAlarmRequest = typeof DescribeAlarmRequestSchema.infer

export const DescribeDetectorRequestSchema = type({}).configure({ ref: 'DescribeDetectorRequest' })

export type DescribeDetectorRequest = typeof DescribeDetectorRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAlarmsRequestSchema = type({}).configure({ ref: 'ListAlarmsRequest' })

export type ListAlarmsRequest = typeof ListAlarmsRequestSchema.infer

export const ListDetectorsRequestSchema = type({}).configure({ ref: 'ListDetectorsRequest' })

export type ListDetectorsRequest = typeof ListDetectorsRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
