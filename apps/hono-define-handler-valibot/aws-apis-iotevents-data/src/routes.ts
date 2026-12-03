import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RequestIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type RequestId = v.InferOutput<typeof RequestIdSchema>

export const ErrorCodeSchema = v.picklist([
  'ResourceNotFoundException',
  'InvalidRequestException',
  'InternalFailureException',
  'ServiceUnavailableException',
  'ThrottlingException',
])

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const BatchAlarmActionErrorEntrySchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.intersect([
        RequestIdSchema,
        v.pipe(v.any(), v.description('The request ID. Each ID must be unique within each batch.')),
      ]),
      errorCode: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('A message that describes the error.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains error messages associated with one of the following requests:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchAcknowledgeAlarm.html">BatchAcknowledgeAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDisableAlarm.html">BatchDisableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchEnableAlarm.html">BatchEnableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchResetAlarm.html">BatchResetAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchSnoozeAlarm.html">BatchSnoozeAlarm</a> </p> </li> </ul>',
  ),
)

export type BatchAlarmActionErrorEntry = v.InferOutput<typeof BatchAlarmActionErrorEntrySchema>

export const BatchAlarmActionErrorEntriesSchema = v.array(BatchAlarmActionErrorEntrySchema)

export type BatchAlarmActionErrorEntries = v.InferOutput<typeof BatchAlarmActionErrorEntriesSchema>

export const BatchAcknowledgeAlarmResponseSchema = v.partial(
  v.object({
    errorEntries: v.intersect([
      BatchAlarmActionErrorEntriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        ),
      ),
    ]),
  }),
)

export type BatchAcknowledgeAlarmResponse = v.InferOutput<
  typeof BatchAcknowledgeAlarmResponseSchema
>

export const AlarmModelNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type AlarmModelName = v.InferOutput<typeof AlarmModelNameSchema>

export const KeyValueSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\-_:]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type KeyValue = v.InferOutput<typeof KeyValueSchema>

export const NoteSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type Note = v.InferOutput<typeof NoteSchema>

export const AcknowledgeAlarmActionRequestSchema = v.pipe(
  v.object({
    requestId: v.intersect([
      RequestIdSchema,
      v.pipe(v.any(), v.description('The request ID. Each ID must be unique within each batch.')),
    ]),
    alarmModelName: v.intersect([
      AlarmModelNameSchema,
      v.pipe(v.any(), v.description('The name of the alarm model.')),
    ]),
    keyValue: v.optional(
      v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          ),
        ),
      ]),
    ),
    note: v.optional(
      v.intersect([
        NoteSchema,
        v.pipe(
          v.any(),
          v.description('The note that you can leave when you acknowledge the alarm.'),
        ),
      ]),
    ),
  }),
  v.description('Information needed to acknowledge the alarm.'),
)

export type AcknowledgeAlarmActionRequest = v.InferOutput<
  typeof AcknowledgeAlarmActionRequestSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const MessageIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type MessageId = v.InferOutput<typeof MessageIdSchema>

export const BatchDeleteDetectorErrorEntrySchema = v.pipe(
  v.partial(
    v.object({
      messageId: v.intersect([
        MessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the message that caused the error. (See the value of the <code>"messageId"</code> in the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDeleteDetector.html#iotevents-iotevents-data_BatchDeleteDetector-request-detectors">detectors</a> object of the <code>DeleteDetectorRequest</code>.)',
          ),
        ),
      ]),
      errorCode: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('A message that describes the error.')),
      ]),
    }),
  ),
  v.description('Contains error messages associated with the deletion request.'),
)

export type BatchDeleteDetectorErrorEntry = v.InferOutput<
  typeof BatchDeleteDetectorErrorEntrySchema
>

export const BatchDeleteDetectorErrorEntriesSchema = v.array(BatchDeleteDetectorErrorEntrySchema)

export type BatchDeleteDetectorErrorEntries = v.InferOutput<
  typeof BatchDeleteDetectorErrorEntriesSchema
>

export const BatchDeleteDetectorResponseSchema = v.partial(
  v.object({
    batchDeleteDetectorErrorEntries: v.intersect([
      BatchDeleteDetectorErrorEntriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of errors associated with the request, or an empty array (<code>[]</code>) if there are no errors. Each error entry contains a <code>messageId</code> that helps you identify the entry that failed.',
        ),
      ),
    ]),
  }),
)

export type BatchDeleteDetectorResponse = v.InferOutput<typeof BatchDeleteDetectorResponseSchema>

export const DetectorModelNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DetectorModelName = v.InferOutput<typeof DetectorModelNameSchema>

export const DeleteDetectorRequestSchema = v.pipe(
  v.object({
    messageId: v.intersect([
      MessageIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID to assign to the <code>DeleteDetectorRequest</code>. Each <code>"messageId"</code> must be unique within each batch sent.',
        ),
      ),
    ]),
    detectorModelName: v.intersect([
      DetectorModelNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the detector model that was used to create the detector instance.',
        ),
      ),
    ]),
    keyValue: v.optional(
      v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateDetectorModel.html#iotevents-CreateDetectorModel-request-key">key</a> used to identify the detector. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information used to delete the detector model.'),
)

export type DeleteDetectorRequest = v.InferOutput<typeof DeleteDetectorRequestSchema>

export const BatchDisableAlarmResponseSchema = v.partial(
  v.object({
    errorEntries: v.intersect([
      BatchAlarmActionErrorEntriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        ),
      ),
    ]),
  }),
)

export type BatchDisableAlarmResponse = v.InferOutput<typeof BatchDisableAlarmResponseSchema>

export const DisableAlarmActionRequestSchema = v.pipe(
  v.object({
    requestId: v.intersect([
      RequestIdSchema,
      v.pipe(v.any(), v.description('The request ID. Each ID must be unique within each batch.')),
    ]),
    alarmModelName: v.intersect([
      AlarmModelNameSchema,
      v.pipe(v.any(), v.description('The name of the alarm model.')),
    ]),
    keyValue: v.optional(
      v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          ),
        ),
      ]),
    ),
    note: v.optional(
      v.intersect([
        NoteSchema,
        v.pipe(v.any(), v.description('The note that you can leave when you disable the alarm.')),
      ]),
    ),
  }),
  v.description('Information used to disable the alarm.'),
)

export type DisableAlarmActionRequest = v.InferOutput<typeof DisableAlarmActionRequestSchema>

export const BatchEnableAlarmResponseSchema = v.partial(
  v.object({
    errorEntries: v.intersect([
      BatchAlarmActionErrorEntriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        ),
      ),
    ]),
  }),
)

export type BatchEnableAlarmResponse = v.InferOutput<typeof BatchEnableAlarmResponseSchema>

export const EnableAlarmActionRequestSchema = v.pipe(
  v.object({
    requestId: v.intersect([
      RequestIdSchema,
      v.pipe(v.any(), v.description('The request ID. Each ID must be unique within each batch.')),
    ]),
    alarmModelName: v.intersect([
      AlarmModelNameSchema,
      v.pipe(v.any(), v.description('The name of the alarm model.')),
    ]),
    keyValue: v.optional(
      v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          ),
        ),
      ]),
    ),
    note: v.optional(
      v.intersect([
        NoteSchema,
        v.pipe(v.any(), v.description('The note that you can leave when you enable the alarm.')),
      ]),
    ),
  }),
  v.description('Information needed to enable the alarm.'),
)

export type EnableAlarmActionRequest = v.InferOutput<typeof EnableAlarmActionRequestSchema>

export const BatchPutMessageErrorEntrySchema = v.pipe(
  v.partial(
    v.object({
      messageId: v.intersect([
        MessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the message that caused the error. (See the value corresponding to the <code>"messageId"</code> key in the <code>"message"</code> object.)',
          ),
        ),
      ]),
      errorCode: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('A message that describes the error.')),
      ]),
    }),
  ),
  v.description('Contains information about the errors encountered.'),
)

export type BatchPutMessageErrorEntry = v.InferOutput<typeof BatchPutMessageErrorEntrySchema>

export const BatchPutMessageErrorEntriesSchema = v.array(BatchPutMessageErrorEntrySchema)

export type BatchPutMessageErrorEntries = v.InferOutput<typeof BatchPutMessageErrorEntriesSchema>

export const BatchPutMessageResponseSchema = v.partial(
  v.object({
    BatchPutMessageErrorEntries: v.intersect([
      BatchPutMessageErrorEntriesSchema,
      v.pipe(v.any(), v.description('A list of any errors encountered when sending the messages.')),
    ]),
  }),
)

export type BatchPutMessageResponse = v.InferOutput<typeof BatchPutMessageResponseSchema>

export const EphemeralInputNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type EphemeralInputName = v.InferOutput<typeof EphemeralInputNameSchema>

export const PayloadSchema = v.string()

export type Payload = v.InferOutput<typeof PayloadSchema>

export const EpochMilliTimestampSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(9223372036854776000),
)

export type EpochMilliTimestamp = v.InferOutput<typeof EpochMilliTimestampSchema>

export const TimestampValueSchema = v.pipe(
  v.partial(
    v.object({
      timeInMillis: v.intersect([
        EpochMilliTimestampSchema,
        v.pipe(v.any(), v.description('The value of the timestamp, in the Unix epoch format.')),
      ]),
    }),
  ),
  v.description('Contains information about a timestamp.'),
)

export type TimestampValue = v.InferOutput<typeof TimestampValueSchema>

export const MessageSchema = v.pipe(
  v.object({
    messageId: v.intersect([
      MessageIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID to assign to the message. Within each batch sent, each <code>"messageId"</code> must be unique.',
        ),
      ),
    ]),
    inputName: v.intersect([
      EphemeralInputNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the input into which the message payload is transformed.'),
      ),
    ]),
    payload: v.intersect([
      PayloadSchema,
      v.pipe(
        v.any(),
        v.description(
          'The payload of the message. This can be a JSON string or a Base-64-encoded string representing binary data (in which case you must decode it).',
        ),
      ),
    ]),
    timestamp: v.optional(
      v.intersect([
        TimestampValueSchema,
        v.pipe(v.any(), v.description('The timestamp associated with the message.')),
      ]),
    ),
  }),
  v.description('Information about a message.'),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const BatchResetAlarmResponseSchema = v.partial(
  v.object({
    errorEntries: v.intersect([
      BatchAlarmActionErrorEntriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        ),
      ),
    ]),
  }),
)

export type BatchResetAlarmResponse = v.InferOutput<typeof BatchResetAlarmResponseSchema>

export const ResetAlarmActionRequestSchema = v.pipe(
  v.object({
    requestId: v.intersect([
      RequestIdSchema,
      v.pipe(v.any(), v.description('The request ID. Each ID must be unique within each batch.')),
    ]),
    alarmModelName: v.intersect([
      AlarmModelNameSchema,
      v.pipe(v.any(), v.description('The name of the alarm model.')),
    ]),
    keyValue: v.optional(
      v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          ),
        ),
      ]),
    ),
    note: v.optional(
      v.intersect([
        NoteSchema,
        v.pipe(v.any(), v.description('The note that you can leave when you reset the alarm.')),
      ]),
    ),
  }),
  v.description('Information needed to reset the alarm.'),
)

export type ResetAlarmActionRequest = v.InferOutput<typeof ResetAlarmActionRequestSchema>

export const BatchSnoozeAlarmResponseSchema = v.partial(
  v.object({
    errorEntries: v.intersect([
      BatchAlarmActionErrorEntriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        ),
      ),
    ]),
  }),
)

export type BatchSnoozeAlarmResponse = v.InferOutput<typeof BatchSnoozeAlarmResponseSchema>

export const SnoozeDurationSchema = v.pipe(v.number(), v.integer())

export type SnoozeDuration = v.InferOutput<typeof SnoozeDurationSchema>

export const SnoozeAlarmActionRequestSchema = v.pipe(
  v.object({
    requestId: v.intersect([
      RequestIdSchema,
      v.pipe(v.any(), v.description('The request ID. Each ID must be unique within each batch.')),
    ]),
    alarmModelName: v.intersect([
      AlarmModelNameSchema,
      v.pipe(v.any(), v.description('The name of the alarm model.')),
    ]),
    keyValue: v.optional(
      v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          ),
        ),
      ]),
    ),
    note: v.optional(
      v.intersect([
        NoteSchema,
        v.pipe(v.any(), v.description('The note that you can leave when you snooze the alarm.')),
      ]),
    ),
    snoozeDuration: v.intersect([
      SnoozeDurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The snooze time in seconds. The alarm automatically changes to the <code>NORMAL</code> state after this duration.',
        ),
      ),
    ]),
  }),
  v.description('Information needed to snooze the alarm.'),
)

export type SnoozeAlarmActionRequest = v.InferOutput<typeof SnoozeAlarmActionRequestSchema>

export const BatchUpdateDetectorErrorEntrySchema = v.pipe(
  v.partial(
    v.object({
      messageId: v.intersect([
        MessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>"messageId"</code> of the update request that caused the error. (The value of the <code>"messageId"</code> in the update request <code>"Detector"</code> object.)',
          ),
        ),
      ]),
      errorCode: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('A message that describes the error.')),
      ]),
    }),
  ),
  v.description('Information about the error that occurred when attempting to update a detector.'),
)

export type BatchUpdateDetectorErrorEntry = v.InferOutput<
  typeof BatchUpdateDetectorErrorEntrySchema
>

export const BatchUpdateDetectorErrorEntriesSchema = v.array(BatchUpdateDetectorErrorEntrySchema)

export type BatchUpdateDetectorErrorEntries = v.InferOutput<
  typeof BatchUpdateDetectorErrorEntriesSchema
>

export const BatchUpdateDetectorResponseSchema = v.partial(
  v.object({
    batchUpdateDetectorErrorEntries: v.intersect([
      BatchUpdateDetectorErrorEntriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of those detector updates that resulted in errors. (If an error is listed here, the specific update did not occur.)',
        ),
      ),
    ]),
  }),
)

export type BatchUpdateDetectorResponse = v.InferOutput<typeof BatchUpdateDetectorResponseSchema>

export const StateNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type StateName = v.InferOutput<typeof StateNameSchema>

export const VariableNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type VariableName = v.InferOutput<typeof VariableNameSchema>

export const VariableValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type VariableValue = v.InferOutput<typeof VariableValueSchema>

export const VariableDefinitionSchema = v.pipe(
  v.object({
    name: v.intersect([
      VariableNameSchema,
      v.pipe(v.any(), v.description('The name of the variable.')),
    ]),
    value: v.intersect([
      VariableValueSchema,
      v.pipe(v.any(), v.description('The new value of the variable.')),
    ]),
  }),
  v.description('The new value of the variable.'),
)

export type VariableDefinition = v.InferOutput<typeof VariableDefinitionSchema>

export const VariableDefinitionsSchema = v.array(VariableDefinitionSchema)

export type VariableDefinitions = v.InferOutput<typeof VariableDefinitionsSchema>

export const TimerNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TimerName = v.InferOutput<typeof TimerNameSchema>

export const SecondsSchema = v.pipe(v.number(), v.integer())

export type Seconds = v.InferOutput<typeof SecondsSchema>

export const TimerDefinitionSchema = v.pipe(
  v.object({
    name: v.intersect([TimerNameSchema, v.pipe(v.any(), v.description('The name of the timer.'))]),
    seconds: v.intersect([
      SecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new setting of the timer (the number of seconds before the timer elapses).',
        ),
      ),
    ]),
  }),
  v.description('The new setting of a timer.'),
)

export type TimerDefinition = v.InferOutput<typeof TimerDefinitionSchema>

export const TimerDefinitionsSchema = v.array(TimerDefinitionSchema)

export type TimerDefinitions = v.InferOutput<typeof TimerDefinitionsSchema>

export const DetectorStateDefinitionSchema = v.pipe(
  v.object({
    stateName: v.intersect([
      StateNameSchema,
      v.pipe(v.any(), v.description('The name of the new state of the detector (instance).')),
    ]),
    variables: v.intersect([
      VariableDefinitionsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The new values of the detector's variables. Any variable whose value isn't specified is cleared.",
        ),
      ),
    ]),
    timers: v.intersect([
      TimerDefinitionsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The new values of the detector's timers. Any timer whose value isn't specified is cleared, and its timeout event won't occur.",
        ),
      ),
    ]),
  }),
  v.description('The new state, variable values, and timer settings of the detector (instance).'),
)

export type DetectorStateDefinition = v.InferOutput<typeof DetectorStateDefinitionSchema>

export const UpdateDetectorRequestSchema = v.pipe(
  v.object({
    messageId: v.intersect([
      MessageIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID to assign to the detector update <code>"message"</code>. Each <code>"messageId"</code> must be unique within each batch sent.',
        ),
      ),
    ]),
    detectorModelName: v.intersect([
      DetectorModelNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the detector model that created the detectors (instances).'),
      ),
    ]),
    keyValue: v.optional(
      v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the input key attribute (identifying the device or system) that caused the creation of this detector (instance).',
          ),
        ),
      ]),
    ),
    state: v.intersect([
      DetectorStateDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new state, variable values, and timer settings of the detector (instance).',
        ),
      ),
    ]),
  }),
  v.description('Information used to update the detector (instance).'),
)

export type UpdateDetectorRequest = v.InferOutput<typeof UpdateDetectorRequestSchema>

export const AlarmModelVersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type AlarmModelVersion = v.InferOutput<typeof AlarmModelVersionSchema>

export const AlarmStateNameSchema = v.picklist([
  'DISABLED',
  'NORMAL',
  'ACTIVE',
  'ACKNOWLEDGED',
  'SNOOZE_DISABLED',
  'LATCHED',
])

export type AlarmStateName = v.InferOutput<typeof AlarmStateNameSchema>

export const InputPropertyValueSchema = v.string()

export type InputPropertyValue = v.InferOutput<typeof InputPropertyValueSchema>

export const ComparisonOperatorSchema = v.picklist([
  'GREATER',
  'GREATER_OR_EQUAL',
  'LESS',
  'LESS_OR_EQUAL',
  'EQUAL',
  'NOT_EQUAL',
])

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const ThresholdValueSchema = v.string()

export type ThresholdValue = v.InferOutput<typeof ThresholdValueSchema>

export const SimpleRuleEvaluationSchema = v.pipe(
  v.partial(
    v.object({
      inputPropertyValue: v.intersect([
        InputPropertyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the input property, on the left side of the comparison operator.',
          ),
        ),
      ]),
      operator: v.intersect([
        ComparisonOperatorSchema,
        v.pipe(v.any(), v.description('The comparison operator.')),
      ]),
      thresholdValue: v.intersect([
        ThresholdValueSchema,
        v.pipe(
          v.any(),
          v.description('The threshold value, on the right side of the comparison operator.'),
        ),
      ]),
    }),
  ),
  v.description('Information needed to compare two values with a comparison operator.'),
)

export type SimpleRuleEvaluation = v.InferOutput<typeof SimpleRuleEvaluationSchema>

export const RuleEvaluationSchema = v.pipe(
  v.partial(
    v.object({
      simpleRuleEvaluation: v.intersect([
        SimpleRuleEvaluationSchema,
        v.pipe(
          v.any(),
          v.description('Information needed to compare two values with a comparison operator.'),
        ),
      ]),
    }),
  ),
  v.description('Information needed to evaluate data.'),
)

export type RuleEvaluation = v.InferOutput<typeof RuleEvaluationSchema>

export const CustomerActionNameSchema = v.picklist([
  'SNOOZE',
  'ENABLE',
  'DISABLE',
  'ACKNOWLEDGE',
  'RESET',
])

export type CustomerActionName = v.InferOutput<typeof CustomerActionNameSchema>

export const SnoozeActionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      snoozeDuration: v.intersect([
        SnoozeDurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The snooze time in seconds. The alarm automatically changes to the <code>NORMAL</code> state after this duration.',
          ),
        ),
      ]),
      note: v.intersect([
        NoteSchema,
        v.pipe(v.any(), v.description('The note that you can leave when you snooze the alarm.')),
      ]),
    }),
  ),
  v.description('Contains the configuration information of a snooze action.'),
)

export type SnoozeActionConfiguration = v.InferOutput<typeof SnoozeActionConfigurationSchema>

export const EnableActionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      note: v.intersect([
        NoteSchema,
        v.pipe(v.any(), v.description('The note that you can leave when you enable the alarm.')),
      ]),
    }),
  ),
  v.description('Contains the configuration information of an enable action.'),
)

export type EnableActionConfiguration = v.InferOutput<typeof EnableActionConfigurationSchema>

export const DisableActionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      note: v.intersect([
        NoteSchema,
        v.pipe(v.any(), v.description('The note that you can leave when you disable the alarm.')),
      ]),
    }),
  ),
  v.description('Contains the configuration information of a disable action.'),
)

export type DisableActionConfiguration = v.InferOutput<typeof DisableActionConfigurationSchema>

export const AcknowledgeActionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      note: v.intersect([
        NoteSchema,
        v.pipe(
          v.any(),
          v.description('The note that you can leave when you acknowledge the alarm.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the configuration information of an acknowledge action.'),
)

export type AcknowledgeActionConfiguration = v.InferOutput<
  typeof AcknowledgeActionConfigurationSchema
>

export const ResetActionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      note: v.intersect([
        NoteSchema,
        v.pipe(v.any(), v.description('The note that you can leave when you reset the alarm.')),
      ]),
    }),
  ),
  v.description('Contains the configuration information of a reset action.'),
)

export type ResetActionConfiguration = v.InferOutput<typeof ResetActionConfigurationSchema>

export const CustomerActionSchema = v.pipe(
  v.partial(
    v.object({
      actionName: v.intersect([
        CustomerActionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the action. The action name can be one of the following values:</p> <ul> <li> <p> <code>SNOOZE</code> - When you snooze the alarm, the alarm state changes to <code>SNOOZE_DISABLED</code>.</p> </li> <li> <p> <code>ENABLE</code> - When you enable the alarm, the alarm state changes to <code>NORMAL</code>.</p> </li> <li> <p> <code>DISABLE</code> - When you disable the alarm, the alarm state changes to <code>DISABLED</code>.</p> </li> <li> <p> <code>ACKNOWLEDGE</code> - When you acknowledge the alarm, the alarm state changes to <code>ACKNOWLEDGED</code>.</p> </li> <li> <p> <code>RESET</code> - When you reset the alarm, the alarm state changes to <code>NORMAL</code>.</p> </li> </ul> <p>For more information, see the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_AlarmState.html">AlarmState</a> API.</p>',
          ),
        ),
      ]),
      snoozeActionConfiguration: v.intersect([
        SnoozeActionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of a snooze action.'),
        ),
      ]),
      enableActionConfiguration: v.intersect([
        EnableActionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of an enable action.'),
        ),
      ]),
      disableActionConfiguration: v.intersect([
        DisableActionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of a disable action.'),
        ),
      ]),
      acknowledgeActionConfiguration: v.intersect([
        AcknowledgeActionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of an acknowledge action.'),
        ),
      ]),
      resetActionConfiguration: v.intersect([
        ResetActionConfigurationSchema,
        v.pipe(v.any(), v.description('Contains the configuration information of a reset action.')),
      ]),
    }),
  ),
  v.description('Contains information about the action that you can take to respond to the alarm.'),
)

export type CustomerAction = v.InferOutput<typeof CustomerActionSchema>

export const EventTypeSchema = v.literal('STATE_CHANGE')

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const TriggerTypeSchema = v.literal('SNOOZE_TIMEOUT')

export type TriggerType = v.InferOutput<typeof TriggerTypeSchema>

export const StateChangeConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      triggerType: v.intersect([
        TriggerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The trigger type. If the value is <code>SNOOZE_TIMEOUT</code>, the snooze duration ends and the alarm automatically changes to the <code>NORMAL</code> state.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the configuration information of alarm state changes.'),
)

export type StateChangeConfiguration = v.InferOutput<typeof StateChangeConfigurationSchema>

export const SystemEventSchema = v.pipe(
  v.partial(
    v.object({
      eventType: v.intersect([
        EventTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The event type. If the value is <code>STATE_CHANGE</code>, the event contains information about alarm state changes.',
          ),
        ),
      ]),
      stateChangeConfiguration: v.intersect([
        StateChangeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of alarm state changes.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about alarm state changes.'),
)

export type SystemEvent = v.InferOutput<typeof SystemEventSchema>

export const AlarmStateSchema = v.pipe(
  v.partial(
    v.object({
      stateName: v.intersect([
        AlarmStateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the alarm state. The state name can be one of the following values:</p> <ul> <li> <p> <code>DISABLED</code> - When the alarm is in the <code>DISABLED</code> state, it isn't ready to evaluate data. To enable the alarm, you must change the alarm to the <code>NORMAL</code> state.</p> </li> <li> <p> <code>NORMAL</code> - When the alarm is in the <code>NORMAL</code> state, it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVE</code> - If the alarm is in the <code>ACTIVE</code> state, the alarm is invoked.</p> </li> <li> <p> <code>ACKNOWLEDGED</code> - When the alarm is in the <code>ACKNOWLEDGED</code> state, the alarm was invoked and you acknowledged the alarm.</p> </li> <li> <p> <code>SNOOZE_DISABLED</code> - When the alarm is in the <code>SNOOZE_DISABLED</code> state, the alarm is disabled for a specified period of time. After the snooze time, the alarm automatically changes to the <code>NORMAL</code> state. </p> </li> <li> <p> <code>LATCHED</code> - When the alarm is in the <code>LATCHED</code> state, the alarm was invoked. However, the data that the alarm is currently evaluating is within the specified range. To change the alarm to the <code>NORMAL</code> state, you must acknowledge the alarm.</p> </li> </ul>",
          ),
        ),
      ]),
      ruleEvaluation: v.intersect([
        RuleEvaluationSchema,
        v.pipe(v.any(), v.description('Information needed to evaluate data.')),
      ]),
      customerAction: v.intersect([
        CustomerActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the action that you can take to respond to the alarm.',
          ),
        ),
      ]),
      systemEvent: v.intersect([
        SystemEventSchema,
        v.pipe(v.any(), v.description('Contains information about alarm state changes.')),
      ]),
    }),
  ),
  v.description('Contains information about the current state of the alarm.'),
)

export type AlarmState = v.InferOutput<typeof AlarmStateSchema>

export const SeveritySchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))

export type Severity = v.InferOutput<typeof SeveritySchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AlarmSchema = v.pipe(
  v.partial(
    v.object({
      alarmModelName: v.intersect([
        AlarmModelNameSchema,
        v.pipe(v.any(), v.description('The name of the alarm model.')),
      ]),
      alarmModelVersion: v.intersect([
        AlarmModelVersionSchema,
        v.pipe(v.any(), v.description('The version of the alarm model.')),
      ]),
      keyValue: v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          ),
        ),
      ]),
      alarmState: v.intersect([
        AlarmStateSchema,
        v.pipe(
          v.any(),
          v.description('Contains information about the current state of the alarm.'),
        ),
      ]),
      severity: v.intersect([
        SeveritySchema,
        v.pipe(
          v.any(),
          v.description('A non-negative integer that reflects the severity level of the alarm.'),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the alarm was created, in the Unix epoch format.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm was last updated, in the Unix epoch format.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about an alarm.'),
)

export type Alarm = v.InferOutput<typeof AlarmSchema>

export const DescribeAlarmResponseSchema = v.partial(
  v.object({
    alarm: v.intersect([
      AlarmSchema,
      v.pipe(v.any(), v.description('Contains information about an alarm.')),
    ]),
  }),
)

export type DescribeAlarmResponse = v.InferOutput<typeof DescribeAlarmResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DetectorModelVersionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DetectorModelVersion = v.InferOutput<typeof DetectorModelVersionSchema>

export const VariableSchema = v.pipe(
  v.object({
    name: v.intersect([
      VariableNameSchema,
      v.pipe(v.any(), v.description('The name of the variable.')),
    ]),
    value: v.intersect([
      VariableValueSchema,
      v.pipe(v.any(), v.description('The current value of the variable.')),
    ]),
  }),
  v.description('The current state of the variable.'),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const VariablesSchema = v.array(VariableSchema)

export type Variables = v.InferOutput<typeof VariablesSchema>

export const TimerSchema = v.pipe(
  v.object({
    name: v.intersect([TimerNameSchema, v.pipe(v.any(), v.description('The name of the timer.'))]),
    timestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The expiration time for the timer.')),
    ]),
  }),
  v.description('The current state of a timer.'),
)

export type Timer = v.InferOutput<typeof TimerSchema>

export const TimersSchema = v.array(TimerSchema)

export type Timers = v.InferOutput<typeof TimersSchema>

export const DetectorStateSchema = v.pipe(
  v.object({
    stateName: v.intersect([
      StateNameSchema,
      v.pipe(v.any(), v.description('The name of the state.')),
    ]),
    variables: v.intersect([
      VariablesSchema,
      v.pipe(v.any(), v.description("The current values of the detector's variables.")),
    ]),
    timers: v.intersect([
      TimersSchema,
      v.pipe(v.any(), v.description("The current state of the detector's timers.")),
    ]),
  }),
  v.description('Information about the current state of the detector instance.'),
)

export type DetectorState = v.InferOutput<typeof DetectorStateSchema>

export const DetectorSchema = v.pipe(
  v.partial(
    v.object({
      detectorModelName: v.intersect([
        DetectorModelNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the detector model that created this detector (instance).'),
        ),
      ]),
      keyValue: v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the key (identifying the device or system) that caused the creation of this detector (instance).',
          ),
        ),
      ]),
      detectorModelVersion: v.intersect([
        DetectorModelVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the detector model that created this detector (instance).'),
        ),
      ]),
      state: v.intersect([
        DetectorStateSchema,
        v.pipe(v.any(), v.description('The current state of the detector (instance).')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the detector (instance) was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the detector (instance) was last updated.')),
      ]),
    }),
  ),
  v.description('Information about the detector (instance).'),
)

export type Detector = v.InferOutput<typeof DetectorSchema>

export const DescribeDetectorResponseSchema = v.partial(
  v.object({
    detector: v.intersect([
      DetectorSchema,
      v.pipe(v.any(), v.description('Information about the detector (instance).')),
    ]),
  }),
)

export type DescribeDetectorResponse = v.InferOutput<typeof DescribeDetectorResponseSchema>

export const AlarmSummarySchema = v.pipe(
  v.partial(
    v.object({
      alarmModelName: v.intersect([
        AlarmModelNameSchema,
        v.pipe(v.any(), v.description('The name of the alarm model.')),
      ]),
      alarmModelVersion: v.intersect([
        AlarmModelVersionSchema,
        v.pipe(v.any(), v.description('The version of the alarm model.')),
      ]),
      keyValue: v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          ),
        ),
      ]),
      stateName: v.intersect([
        AlarmStateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the alarm state. The state name can be one of the following values:</p> <ul> <li> <p> <code>DISABLED</code> - When the alarm is in the <code>DISABLED</code> state, it isn't ready to evaluate data. To enable the alarm, you must change the alarm to the <code>NORMAL</code> state.</p> </li> <li> <p> <code>NORMAL</code> - When the alarm is in the <code>NORMAL</code> state, it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVE</code> - If the alarm is in the <code>ACTIVE</code> state, the alarm is invoked.</p> </li> <li> <p> <code>ACKNOWLEDGED</code> - When the alarm is in the <code>ACKNOWLEDGED</code> state, the alarm was invoked and you acknowledged the alarm.</p> </li> <li> <p> <code>SNOOZE_DISABLED</code> - When the alarm is in the <code>SNOOZE_DISABLED</code> state, the alarm is disabled for a specified period of time. After the snooze time, the alarm automatically changes to the <code>NORMAL</code> state. </p> </li> <li> <p> <code>LATCHED</code> - When the alarm is in the <code>LATCHED</code> state, the alarm was invoked. However, the data that the alarm is currently evaluating is within the specified range. To change the alarm to the <code>NORMAL</code> state, you must acknowledge the alarm.</p> </li> </ul>",
          ),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the alarm was created, in the Unix epoch format.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the alarm was last updated, in the Unix epoch format.'),
        ),
      ]),
    }),
  ),
  v.description('Contains a summary of an alarm.'),
)

export type AlarmSummary = v.InferOutput<typeof AlarmSummarySchema>

export const AlarmSummariesSchema = v.array(AlarmSummarySchema)

export type AlarmSummaries = v.InferOutput<typeof AlarmSummariesSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListAlarmsResponseSchema = v.partial(
  v.object({
    alarmSummaries: v.intersect([
      AlarmSummariesSchema,
      v.pipe(v.any(), v.description('A list that summarizes each alarm.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListAlarmsResponse = v.InferOutput<typeof ListAlarmsResponseSchema>

export const DetectorStateSummarySchema = v.pipe(
  v.partial(
    v.object({
      stateName: v.intersect([
        StateNameSchema,
        v.pipe(v.any(), v.description('The name of the state.')),
      ]),
    }),
  ),
  v.description('Information about the detector state.'),
)

export type DetectorStateSummary = v.InferOutput<typeof DetectorStateSummarySchema>

export const DetectorSummarySchema = v.pipe(
  v.partial(
    v.object({
      detectorModelName: v.intersect([
        DetectorModelNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the detector model that created this detector (instance).'),
        ),
      ]),
      keyValue: v.intersect([
        KeyValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the key (identifying the device or system) that caused the creation of this detector (instance).',
          ),
        ),
      ]),
      detectorModelVersion: v.intersect([
        DetectorModelVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the detector model that created this detector (instance).'),
        ),
      ]),
      state: v.intersect([
        DetectorStateSummarySchema,
        v.pipe(v.any(), v.description('The current state of the detector (instance).')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the detector (instance) was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the detector (instance) was last updated.')),
      ]),
    }),
  ),
  v.description('Information about the detector (instance).'),
)

export type DetectorSummary = v.InferOutput<typeof DetectorSummarySchema>

export const DetectorSummariesSchema = v.array(DetectorSummarySchema)

export type DetectorSummaries = v.InferOutput<typeof DetectorSummariesSchema>

export const ListDetectorsResponseSchema = v.partial(
  v.object({
    detectorSummaries: v.intersect([
      DetectorSummariesSchema,
      v.pipe(
        v.any(),
        v.description('A list of summary information about the detectors (instances).'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListDetectorsResponse = v.InferOutput<typeof ListDetectorsResponseSchema>

export const AcknowledgeAlarmActionRequestsSchema = v.pipe(
  v.array(AcknowledgeAlarmActionRequestSchema),
  v.minLength(1),
)

export type AcknowledgeAlarmActionRequests = v.InferOutput<
  typeof AcknowledgeAlarmActionRequestsSchema
>

export const BatchAcknowledgeAlarmRequestSchema = v.object({
  acknowledgeActionRequests: v.intersect([
    AcknowledgeAlarmActionRequestsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
      ),
    ),
  ]),
})

export type BatchAcknowledgeAlarmRequest = v.InferOutput<typeof BatchAcknowledgeAlarmRequestSchema>

export const DeleteDetectorRequestsSchema = v.pipe(
  v.array(DeleteDetectorRequestSchema),
  v.minLength(1),
)

export type DeleteDetectorRequests = v.InferOutput<typeof DeleteDetectorRequestsSchema>

export const BatchDeleteDetectorRequestSchema = v.object({
  detectors: v.intersect([
    DeleteDetectorRequestsSchema,
    v.pipe(v.any(), v.description('The list of one or more detectors to be deleted.')),
  ]),
})

export type BatchDeleteDetectorRequest = v.InferOutput<typeof BatchDeleteDetectorRequestSchema>

export const DisableAlarmActionRequestsSchema = v.pipe(
  v.array(DisableAlarmActionRequestSchema),
  v.minLength(1),
)

export type DisableAlarmActionRequests = v.InferOutput<typeof DisableAlarmActionRequestsSchema>

export const BatchDisableAlarmRequestSchema = v.object({
  disableActionRequests: v.intersect([
    DisableAlarmActionRequestsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of disable action requests. You can specify up to 10 requests per operation.',
      ),
    ),
  ]),
})

export type BatchDisableAlarmRequest = v.InferOutput<typeof BatchDisableAlarmRequestSchema>

export const EnableAlarmActionRequestsSchema = v.pipe(
  v.array(EnableAlarmActionRequestSchema),
  v.minLength(1),
)

export type EnableAlarmActionRequests = v.InferOutput<typeof EnableAlarmActionRequestsSchema>

export const BatchEnableAlarmRequestSchema = v.object({
  enableActionRequests: v.intersect([
    EnableAlarmActionRequestsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of enable action requests. You can specify up to 10 requests per operation.',
      ),
    ),
  ]),
})

export type BatchEnableAlarmRequest = v.InferOutput<typeof BatchEnableAlarmRequestSchema>

export const MessagesSchema = v.pipe(v.array(MessageSchema), v.minLength(1))

export type Messages = v.InferOutput<typeof MessagesSchema>

export const BatchPutMessageRequestSchema = v.object({
  messages: v.intersect([
    MessagesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
      ),
    ),
  ]),
})

export type BatchPutMessageRequest = v.InferOutput<typeof BatchPutMessageRequestSchema>

export const ResetAlarmActionRequestsSchema = v.pipe(
  v.array(ResetAlarmActionRequestSchema),
  v.minLength(1),
)

export type ResetAlarmActionRequests = v.InferOutput<typeof ResetAlarmActionRequestsSchema>

export const BatchResetAlarmRequestSchema = v.object({
  resetActionRequests: v.intersect([
    ResetAlarmActionRequestsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of reset action requests. You can specify up to 10 requests per operation.',
      ),
    ),
  ]),
})

export type BatchResetAlarmRequest = v.InferOutput<typeof BatchResetAlarmRequestSchema>

export const SnoozeAlarmActionRequestsSchema = v.pipe(
  v.array(SnoozeAlarmActionRequestSchema),
  v.minLength(1),
)

export type SnoozeAlarmActionRequests = v.InferOutput<typeof SnoozeAlarmActionRequestsSchema>

export const BatchSnoozeAlarmRequestSchema = v.object({
  snoozeActionRequests: v.intersect([
    SnoozeAlarmActionRequestsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of snooze action requests. You can specify up to 10 requests per operation.',
      ),
    ),
  ]),
})

export type BatchSnoozeAlarmRequest = v.InferOutput<typeof BatchSnoozeAlarmRequestSchema>

export const UpdateDetectorRequestsSchema = v.pipe(
  v.array(UpdateDetectorRequestSchema),
  v.minLength(1),
)

export type UpdateDetectorRequests = v.InferOutput<typeof UpdateDetectorRequestsSchema>

export const BatchUpdateDetectorRequestSchema = v.object({
  detectors: v.intersect([
    UpdateDetectorRequestsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of detectors (instances) to update, along with the values to update.',
      ),
    ),
  ]),
})

export type BatchUpdateDetectorRequest = v.InferOutput<typeof BatchUpdateDetectorRequestSchema>

export const DescribeAlarmRequestSchema = v.partial(v.object({}))

export type DescribeAlarmRequest = v.InferOutput<typeof DescribeAlarmRequestSchema>

export const DescribeDetectorRequestSchema = v.partial(v.object({}))

export type DescribeDetectorRequest = v.InferOutput<typeof DescribeDetectorRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAlarmsRequestSchema = v.partial(v.object({}))

export type ListAlarmsRequest = v.InferOutput<typeof ListAlarmsRequestSchema>

export const ListDetectorsRequestSchema = v.partial(v.object({}))

export type ListDetectorsRequest = v.InferOutput<typeof ListDetectorsRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postAlarmsAcknowledgeHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    acknowledgeActionRequests: v.pipe(
      v.pipe(v.array(AcknowledgeAlarmActionRequestSchema), v.minLength(1)),
      v.description(
        'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
      ),
    ),
  }),
  response: BatchAcknowledgeAlarmResponseSchema,
})

export const postAlarmsDisableHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    disableActionRequests: v.pipe(
      v.pipe(v.array(DisableAlarmActionRequestSchema), v.minLength(1)),
      v.description(
        'The list of disable action requests. You can specify up to 10 requests per operation.',
      ),
    ),
  }),
  response: BatchDisableAlarmResponseSchema,
})

export const postAlarmsEnableHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    enableActionRequests: v.pipe(
      v.pipe(v.array(EnableAlarmActionRequestSchema), v.minLength(1)),
      v.description(
        'The list of enable action requests. You can specify up to 10 requests per operation.',
      ),
    ),
  }),
  response: BatchEnableAlarmResponseSchema,
})

export const postAlarmsResetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resetActionRequests: v.pipe(
      v.pipe(v.array(ResetAlarmActionRequestSchema), v.minLength(1)),
      v.description(
        'The list of reset action requests. You can specify up to 10 requests per operation.',
      ),
    ),
  }),
  response: BatchResetAlarmResponseSchema,
})

export const postAlarmsSnoozeHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    snoozeActionRequests: v.pipe(
      v.pipe(v.array(SnoozeAlarmActionRequestSchema), v.minLength(1)),
      v.description(
        'The list of snooze action requests. You can specify up to 10 requests per operation.',
      ),
    ),
  }),
  response: BatchSnoozeAlarmResponseSchema,
})

export const getAlarmsAlarmModelNameKeyValuesIndexHandler = defineHandler({
  param: v.object({
    alarmModelName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      keyValue: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\-_:]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeAlarmResponseSchema,
})

export const getAlarmsAlarmModelNameHandler = defineHandler({
  param: v.object({
    alarmModelName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListAlarmsResponseSchema,
})

export const postDetectorsDeleteHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    detectors: v.pipe(
      v.pipe(v.array(DeleteDetectorRequestSchema), v.minLength(1)),
      v.description('The list of one or more detectors to be deleted.'),
    ),
  }),
  response: BatchDeleteDetectorResponseSchema,
})

export const postDetectorsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    detectors: v.pipe(
      v.pipe(v.array(UpdateDetectorRequestSchema), v.minLength(1)),
      v.description(
        'The list of detectors (instances) to update, along with the values to update.',
      ),
    ),
  }),
  response: BatchUpdateDetectorResponseSchema,
})

export const getDetectorsDetectorModelNameKeyValuesIndexHandler = defineHandler({
  param: v.object({
    detectorModelName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      keyValue: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\-_:]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeDetectorResponseSchema,
})

export const getDetectorsDetectorModelNameHandler = defineHandler({
  param: v.object({
    detectorModelName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      stateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListDetectorsResponseSchema,
})

export const postInputsMessagesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    messages: v.pipe(
      v.pipe(v.array(MessageSchema), v.minLength(1)),
      v.description(
        'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
      ),
    ),
  }),
  response: BatchPutMessageResponseSchema,
})
