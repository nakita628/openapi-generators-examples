import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const RequestIdSchema = Type.String({
  ref: 'RequestId',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 64,
})

export type RequestId = Static<typeof RequestIdSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('ResourceNotFoundException'),
    Type.Literal('InvalidRequestException'),
    Type.Literal('InternalFailureException'),
    Type.Literal('ServiceUnavailableException'),
    Type.Literal('ThrottlingException'),
  ],
  { ref: 'ErrorCode' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const BatchAlarmActionErrorEntrySchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.Intersect([
        RequestIdSchema,
        Type.Any({ description: 'The request ID. Each ID must be unique within each batch.' }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'A message that describes the error.' }),
      ]),
    ),
  },
  {
    ref: 'BatchAlarmActionErrorEntry',
    description:
      '<p>Contains error messages associated with one of the following requests:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchAcknowledgeAlarm.html">BatchAcknowledgeAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDisableAlarm.html">BatchDisableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchEnableAlarm.html">BatchEnableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchResetAlarm.html">BatchResetAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchSnoozeAlarm.html">BatchSnoozeAlarm</a> </p> </li> </ul>',
  },
)

export type BatchAlarmActionErrorEntry = Static<typeof BatchAlarmActionErrorEntrySchema>

export const BatchAlarmActionErrorEntriesSchema = Type.Array(BatchAlarmActionErrorEntrySchema, {
  ref: 'BatchAlarmActionErrorEntries',
})

export type BatchAlarmActionErrorEntries = Static<typeof BatchAlarmActionErrorEntriesSchema>

export const BatchAcknowledgeAlarmResponseSchema = Type.Object(
  {
    errorEntries: Type.Optional(
      Type.Intersect([
        BatchAlarmActionErrorEntriesSchema,
        Type.Any({
          description:
            'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        }),
      ]),
    ),
  },
  { ref: 'BatchAcknowledgeAlarmResponse' },
)

export type BatchAcknowledgeAlarmResponse = Static<typeof BatchAcknowledgeAlarmResponseSchema>

export const AlarmModelNameSchema = Type.String({
  ref: 'AlarmModelName',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type AlarmModelName = Static<typeof AlarmModelNameSchema>

export const KeyValueSchema = Type.String({
  ref: 'KeyValue',
  pattern: '^[a-zA-Z0-9\\-_:]+$',
  minLength: 1,
  maxLength: 128,
})

export type KeyValue = Static<typeof KeyValueSchema>

export const NoteSchema = Type.String({ ref: 'Note', maxLength: 256 })

export type Note = Static<typeof NoteSchema>

export const AcknowledgeAlarmActionRequestSchema = Type.Object(
  {
    requestId: Type.Intersect([
      RequestIdSchema,
      Type.Any({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ]),
    alarmModelName: Type.Intersect([
      AlarmModelNameSchema,
      Type.Any({ description: 'The name of the alarm model.' }),
    ]),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
        }),
      ]),
    ),
    note: Type.Optional(
      Type.Intersect([
        NoteSchema,
        Type.Any({ description: 'The note that you can leave when you acknowledge the alarm.' }),
      ]),
    ),
  },
  {
    ref: 'AcknowledgeAlarmActionRequest',
    description: 'Information needed to acknowledge the alarm.',
  },
)

export type AcknowledgeAlarmActionRequest = Static<typeof AcknowledgeAlarmActionRequestSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const MessageIdSchema = Type.String({
  ref: 'MessageId',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 64,
})

export type MessageId = Static<typeof MessageIdSchema>

export const BatchDeleteDetectorErrorEntrySchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({
          description:
            'The ID of the message that caused the error. (See the value of the <code>"messageId"</code> in the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDeleteDetector.html#iotevents-iotevents-data_BatchDeleteDetector-request-detectors">detectors</a> object of the <code>DeleteDetectorRequest</code>.)',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'A message that describes the error.' }),
      ]),
    ),
  },
  {
    ref: 'BatchDeleteDetectorErrorEntry',
    description: 'Contains error messages associated with the deletion request.',
  },
)

export type BatchDeleteDetectorErrorEntry = Static<typeof BatchDeleteDetectorErrorEntrySchema>

export const BatchDeleteDetectorErrorEntriesSchema = Type.Array(
  BatchDeleteDetectorErrorEntrySchema,
  { ref: 'BatchDeleteDetectorErrorEntries' },
)

export type BatchDeleteDetectorErrorEntries = Static<typeof BatchDeleteDetectorErrorEntriesSchema>

export const BatchDeleteDetectorResponseSchema = Type.Object(
  {
    batchDeleteDetectorErrorEntries: Type.Optional(
      Type.Intersect([
        BatchDeleteDetectorErrorEntriesSchema,
        Type.Any({
          description:
            'A list of errors associated with the request, or an empty array (<code>[]</code>) if there are no errors. Each error entry contains a <code>messageId</code> that helps you identify the entry that failed.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteDetectorResponse' },
)

export type BatchDeleteDetectorResponse = Static<typeof BatchDeleteDetectorResponseSchema>

export const DetectorModelNameSchema = Type.String({
  ref: 'DetectorModelName',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type DetectorModelName = Static<typeof DetectorModelNameSchema>

export const DeleteDetectorRequestSchema = Type.Object(
  {
    messageId: Type.Intersect([
      MessageIdSchema,
      Type.Any({
        description:
          'The ID to assign to the <code>DeleteDetectorRequest</code>. Each <code>"messageId"</code> must be unique within each batch sent.',
      }),
    ]),
    detectorModelName: Type.Intersect([
      DetectorModelNameSchema,
      Type.Any({
        description:
          'The name of the detector model that was used to create the detector instance.',
      }),
    ]),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateDetectorModel.html#iotevents-CreateDetectorModel-request-key">key</a> used to identify the detector. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDetectorRequest', description: 'Information used to delete the detector model.' },
)

export type DeleteDetectorRequest = Static<typeof DeleteDetectorRequestSchema>

export const BatchDisableAlarmResponseSchema = Type.Object(
  {
    errorEntries: Type.Optional(
      Type.Intersect([
        BatchAlarmActionErrorEntriesSchema,
        Type.Any({
          description:
            'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDisableAlarmResponse' },
)

export type BatchDisableAlarmResponse = Static<typeof BatchDisableAlarmResponseSchema>

export const DisableAlarmActionRequestSchema = Type.Object(
  {
    requestId: Type.Intersect([
      RequestIdSchema,
      Type.Any({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ]),
    alarmModelName: Type.Intersect([
      AlarmModelNameSchema,
      Type.Any({ description: 'The name of the alarm model.' }),
    ]),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
        }),
      ]),
    ),
    note: Type.Optional(
      Type.Intersect([
        NoteSchema,
        Type.Any({ description: 'The note that you can leave when you disable the alarm.' }),
      ]),
    ),
  },
  { ref: 'DisableAlarmActionRequest', description: 'Information used to disable the alarm.' },
)

export type DisableAlarmActionRequest = Static<typeof DisableAlarmActionRequestSchema>

export const BatchEnableAlarmResponseSchema = Type.Object(
  {
    errorEntries: Type.Optional(
      Type.Intersect([
        BatchAlarmActionErrorEntriesSchema,
        Type.Any({
          description:
            'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        }),
      ]),
    ),
  },
  { ref: 'BatchEnableAlarmResponse' },
)

export type BatchEnableAlarmResponse = Static<typeof BatchEnableAlarmResponseSchema>

export const EnableAlarmActionRequestSchema = Type.Object(
  {
    requestId: Type.Intersect([
      RequestIdSchema,
      Type.Any({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ]),
    alarmModelName: Type.Intersect([
      AlarmModelNameSchema,
      Type.Any({ description: 'The name of the alarm model.' }),
    ]),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
        }),
      ]),
    ),
    note: Type.Optional(
      Type.Intersect([
        NoteSchema,
        Type.Any({ description: 'The note that you can leave when you enable the alarm.' }),
      ]),
    ),
  },
  { ref: 'EnableAlarmActionRequest', description: 'Information needed to enable the alarm.' },
)

export type EnableAlarmActionRequest = Static<typeof EnableAlarmActionRequestSchema>

export const BatchPutMessageErrorEntrySchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({
          description:
            'The ID of the message that caused the error. (See the value corresponding to the <code>"messageId"</code> key in the <code>"message"</code> object.)',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'A message that describes the error.' }),
      ]),
    ),
  },
  {
    ref: 'BatchPutMessageErrorEntry',
    description: 'Contains information about the errors encountered.',
  },
)

export type BatchPutMessageErrorEntry = Static<typeof BatchPutMessageErrorEntrySchema>

export const BatchPutMessageErrorEntriesSchema = Type.Array(BatchPutMessageErrorEntrySchema, {
  ref: 'BatchPutMessageErrorEntries',
})

export type BatchPutMessageErrorEntries = Static<typeof BatchPutMessageErrorEntriesSchema>

export const BatchPutMessageResponseSchema = Type.Object(
  {
    BatchPutMessageErrorEntries: Type.Optional(
      Type.Intersect([
        BatchPutMessageErrorEntriesSchema,
        Type.Any({ description: 'A list of any errors encountered when sending the messages.' }),
      ]),
    ),
  },
  { ref: 'BatchPutMessageResponse' },
)

export type BatchPutMessageResponse = Static<typeof BatchPutMessageResponseSchema>

export const EphemeralInputNameSchema = Type.String({
  ref: 'EphemeralInputName',
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9_.-]*$',
  minLength: 1,
  maxLength: 128,
})

export type EphemeralInputName = Static<typeof EphemeralInputNameSchema>

export const PayloadSchema = Type.String({ ref: 'Payload' })

export type Payload = Static<typeof PayloadSchema>

export const EpochMilliTimestampSchema = Type.Integer({
  ref: 'EpochMilliTimestamp',
  minimum: 1,
  maximum: 9223372036854776000,
})

export type EpochMilliTimestamp = Static<typeof EpochMilliTimestampSchema>

export const TimestampValueSchema = Type.Object(
  {
    timeInMillis: Type.Optional(
      Type.Intersect([
        EpochMilliTimestampSchema,
        Type.Any({ description: 'The value of the timestamp, in the Unix epoch format.' }),
      ]),
    ),
  },
  { ref: 'TimestampValue', description: 'Contains information about a timestamp.' },
)

export type TimestampValue = Static<typeof TimestampValueSchema>

export const MessageSchema = Type.Object(
  {
    messageId: Type.Intersect([
      MessageIdSchema,
      Type.Any({
        description:
          'The ID to assign to the message. Within each batch sent, each <code>"messageId"</code> must be unique.',
      }),
    ]),
    inputName: Type.Intersect([
      EphemeralInputNameSchema,
      Type.Any({
        description: 'The name of the input into which the message payload is transformed.',
      }),
    ]),
    payload: Type.Intersect([
      PayloadSchema,
      Type.Any({
        description:
          'The payload of the message. This can be a JSON string or a Base-64-encoded string representing binary data (in which case you must decode it).',
      }),
    ]),
    timestamp: Type.Optional(
      Type.Intersect([
        TimestampValueSchema,
        Type.Any({ description: 'The timestamp associated with the message.' }),
      ]),
    ),
  },
  { ref: 'Message', description: 'Information about a message.' },
)

export type Message = Static<typeof MessageSchema>

export const BatchResetAlarmResponseSchema = Type.Object(
  {
    errorEntries: Type.Optional(
      Type.Intersect([
        BatchAlarmActionErrorEntriesSchema,
        Type.Any({
          description:
            'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        }),
      ]),
    ),
  },
  { ref: 'BatchResetAlarmResponse' },
)

export type BatchResetAlarmResponse = Static<typeof BatchResetAlarmResponseSchema>

export const ResetAlarmActionRequestSchema = Type.Object(
  {
    requestId: Type.Intersect([
      RequestIdSchema,
      Type.Any({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ]),
    alarmModelName: Type.Intersect([
      AlarmModelNameSchema,
      Type.Any({ description: 'The name of the alarm model.' }),
    ]),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
        }),
      ]),
    ),
    note: Type.Optional(
      Type.Intersect([
        NoteSchema,
        Type.Any({ description: 'The note that you can leave when you reset the alarm.' }),
      ]),
    ),
  },
  { ref: 'ResetAlarmActionRequest', description: 'Information needed to reset the alarm.' },
)

export type ResetAlarmActionRequest = Static<typeof ResetAlarmActionRequestSchema>

export const BatchSnoozeAlarmResponseSchema = Type.Object(
  {
    errorEntries: Type.Optional(
      Type.Intersect([
        BatchAlarmActionErrorEntriesSchema,
        Type.Any({
          description:
            'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
        }),
      ]),
    ),
  },
  { ref: 'BatchSnoozeAlarmResponse' },
)

export type BatchSnoozeAlarmResponse = Static<typeof BatchSnoozeAlarmResponseSchema>

export const SnoozeDurationSchema = Type.Integer({ ref: 'SnoozeDuration' })

export type SnoozeDuration = Static<typeof SnoozeDurationSchema>

export const SnoozeAlarmActionRequestSchema = Type.Object(
  {
    requestId: Type.Intersect([
      RequestIdSchema,
      Type.Any({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ]),
    alarmModelName: Type.Intersect([
      AlarmModelNameSchema,
      Type.Any({ description: 'The name of the alarm model.' }),
    ]),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
        }),
      ]),
    ),
    note: Type.Optional(
      Type.Intersect([
        NoteSchema,
        Type.Any({ description: 'The note that you can leave when you snooze the alarm.' }),
      ]),
    ),
    snoozeDuration: Type.Intersect([
      SnoozeDurationSchema,
      Type.Any({
        description:
          'The snooze time in seconds. The alarm automatically changes to the <code>NORMAL</code> state after this duration.',
      }),
    ]),
  },
  { ref: 'SnoozeAlarmActionRequest', description: 'Information needed to snooze the alarm.' },
)

export type SnoozeAlarmActionRequest = Static<typeof SnoozeAlarmActionRequestSchema>

export const BatchUpdateDetectorErrorEntrySchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({
          description:
            'The <code>"messageId"</code> of the update request that caused the error. (The value of the <code>"messageId"</code> in the update request <code>"Detector"</code> object.)',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'A message that describes the error.' }),
      ]),
    ),
  },
  {
    ref: 'BatchUpdateDetectorErrorEntry',
    description: 'Information about the error that occurred when attempting to update a detector.',
  },
)

export type BatchUpdateDetectorErrorEntry = Static<typeof BatchUpdateDetectorErrorEntrySchema>

export const BatchUpdateDetectorErrorEntriesSchema = Type.Array(
  BatchUpdateDetectorErrorEntrySchema,
  { ref: 'BatchUpdateDetectorErrorEntries' },
)

export type BatchUpdateDetectorErrorEntries = Static<typeof BatchUpdateDetectorErrorEntriesSchema>

export const BatchUpdateDetectorResponseSchema = Type.Object(
  {
    batchUpdateDetectorErrorEntries: Type.Optional(
      Type.Intersect([
        BatchUpdateDetectorErrorEntriesSchema,
        Type.Any({
          description:
            'A list of those detector updates that resulted in errors. (If an error is listed here, the specific update did not occur.)',
        }),
      ]),
    ),
  },
  { ref: 'BatchUpdateDetectorResponse' },
)

export type BatchUpdateDetectorResponse = Static<typeof BatchUpdateDetectorResponseSchema>

export const StateNameSchema = Type.String({ ref: 'StateName', minLength: 1, maxLength: 128 })

export type StateName = Static<typeof StateNameSchema>

export const VariableNameSchema = Type.String({
  ref: 'VariableName',
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 128,
})

export type VariableName = Static<typeof VariableNameSchema>

export const VariableValueSchema = Type.String({
  ref: 'VariableValue',
  minLength: 1,
  maxLength: 1024,
})

export type VariableValue = Static<typeof VariableValueSchema>

export const VariableDefinitionSchema = Type.Object(
  {
    name: Type.Intersect([
      VariableNameSchema,
      Type.Any({ description: 'The name of the variable.' }),
    ]),
    value: Type.Intersect([
      VariableValueSchema,
      Type.Any({ description: 'The new value of the variable.' }),
    ]),
  },
  { ref: 'VariableDefinition', description: 'The new value of the variable.' },
)

export type VariableDefinition = Static<typeof VariableDefinitionSchema>

export const VariableDefinitionsSchema = Type.Array(VariableDefinitionSchema, {
  ref: 'VariableDefinitions',
})

export type VariableDefinitions = Static<typeof VariableDefinitionsSchema>

export const TimerNameSchema = Type.String({ ref: 'TimerName', minLength: 1, maxLength: 128 })

export type TimerName = Static<typeof TimerNameSchema>

export const SecondsSchema = Type.Integer({ ref: 'Seconds' })

export type Seconds = Static<typeof SecondsSchema>

export const TimerDefinitionSchema = Type.Object(
  {
    name: Type.Intersect([TimerNameSchema, Type.Any({ description: 'The name of the timer.' })]),
    seconds: Type.Intersect([
      SecondsSchema,
      Type.Any({
        description:
          'The new setting of the timer (the number of seconds before the timer elapses).',
      }),
    ]),
  },
  { ref: 'TimerDefinition', description: 'The new setting of a timer.' },
)

export type TimerDefinition = Static<typeof TimerDefinitionSchema>

export const TimerDefinitionsSchema = Type.Array(TimerDefinitionSchema, { ref: 'TimerDefinitions' })

export type TimerDefinitions = Static<typeof TimerDefinitionsSchema>

export const DetectorStateDefinitionSchema = Type.Object(
  {
    stateName: Type.Intersect([
      StateNameSchema,
      Type.Any({ description: 'The name of the new state of the detector (instance).' }),
    ]),
    variables: Type.Intersect([
      VariableDefinitionsSchema,
      Type.Any({
        description:
          "The new values of the detector's variables. Any variable whose value isn't specified is cleared.",
      }),
    ]),
    timers: Type.Intersect([
      TimerDefinitionsSchema,
      Type.Any({
        description:
          "The new values of the detector's timers. Any timer whose value isn't specified is cleared, and its timeout event won't occur.",
      }),
    ]),
  },
  {
    ref: 'DetectorStateDefinition',
    description: 'The new state, variable values, and timer settings of the detector (instance).',
  },
)

export type DetectorStateDefinition = Static<typeof DetectorStateDefinitionSchema>

export const UpdateDetectorRequestSchema = Type.Object(
  {
    messageId: Type.Intersect([
      MessageIdSchema,
      Type.Any({
        description:
          'The ID to assign to the detector update <code>"message"</code>. Each <code>"messageId"</code> must be unique within each batch sent.',
      }),
    ]),
    detectorModelName: Type.Intersect([
      DetectorModelNameSchema,
      Type.Any({
        description: 'The name of the detector model that created the detectors (instances).',
      }),
    ]),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the input key attribute (identifying the device or system) that caused the creation of this detector (instance).',
        }),
      ]),
    ),
    state: Type.Intersect([
      DetectorStateDefinitionSchema,
      Type.Any({
        description:
          'The new state, variable values, and timer settings of the detector (instance).',
      }),
    ]),
  },
  {
    ref: 'UpdateDetectorRequest',
    description: 'Information used to update the detector (instance).',
  },
)

export type UpdateDetectorRequest = Static<typeof UpdateDetectorRequestSchema>

export const AlarmModelVersionSchema = Type.String({
  ref: 'AlarmModelVersion',
  minLength: 1,
  maxLength: 128,
})

export type AlarmModelVersion = Static<typeof AlarmModelVersionSchema>

export const AlarmStateNameSchema = Type.Union(
  [
    Type.Literal('DISABLED'),
    Type.Literal('NORMAL'),
    Type.Literal('ACTIVE'),
    Type.Literal('ACKNOWLEDGED'),
    Type.Literal('SNOOZE_DISABLED'),
    Type.Literal('LATCHED'),
  ],
  { ref: 'AlarmStateName' },
)

export type AlarmStateName = Static<typeof AlarmStateNameSchema>

export const InputPropertyValueSchema = Type.String({ ref: 'InputPropertyValue' })

export type InputPropertyValue = Static<typeof InputPropertyValueSchema>

export const ComparisonOperatorSchema = Type.Union(
  [
    Type.Literal('GREATER'),
    Type.Literal('GREATER_OR_EQUAL'),
    Type.Literal('LESS'),
    Type.Literal('LESS_OR_EQUAL'),
    Type.Literal('EQUAL'),
    Type.Literal('NOT_EQUAL'),
  ],
  { ref: 'ComparisonOperator' },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const ThresholdValueSchema = Type.String({ ref: 'ThresholdValue' })

export type ThresholdValue = Static<typeof ThresholdValueSchema>

export const SimpleRuleEvaluationSchema = Type.Object(
  {
    inputPropertyValue: Type.Optional(
      Type.Intersect([
        InputPropertyValueSchema,
        Type.Any({
          description:
            'The value of the input property, on the left side of the comparison operator.',
        }),
      ]),
    ),
    operator: Type.Optional(
      Type.Intersect([
        ComparisonOperatorSchema,
        Type.Any({ description: 'The comparison operator.' }),
      ]),
    ),
    thresholdValue: Type.Optional(
      Type.Intersect([
        ThresholdValueSchema,
        Type.Any({
          description: 'The threshold value, on the right side of the comparison operator.',
        }),
      ]),
    ),
  },
  {
    ref: 'SimpleRuleEvaluation',
    description: 'Information needed to compare two values with a comparison operator.',
  },
)

export type SimpleRuleEvaluation = Static<typeof SimpleRuleEvaluationSchema>

export const RuleEvaluationSchema = Type.Object(
  {
    simpleRuleEvaluation: Type.Optional(
      Type.Intersect([
        SimpleRuleEvaluationSchema,
        Type.Any({
          description: 'Information needed to compare two values with a comparison operator.',
        }),
      ]),
    ),
  },
  { ref: 'RuleEvaluation', description: 'Information needed to evaluate data.' },
)

export type RuleEvaluation = Static<typeof RuleEvaluationSchema>

export const CustomerActionNameSchema = Type.Union(
  [
    Type.Literal('SNOOZE'),
    Type.Literal('ENABLE'),
    Type.Literal('DISABLE'),
    Type.Literal('ACKNOWLEDGE'),
    Type.Literal('RESET'),
  ],
  { ref: 'CustomerActionName' },
)

export type CustomerActionName = Static<typeof CustomerActionNameSchema>

export const SnoozeActionConfigurationSchema = Type.Object(
  {
    snoozeDuration: Type.Optional(
      Type.Intersect([
        SnoozeDurationSchema,
        Type.Any({
          description:
            'The snooze time in seconds. The alarm automatically changes to the <code>NORMAL</code> state after this duration.',
        }),
      ]),
    ),
    note: Type.Optional(
      Type.Intersect([
        NoteSchema,
        Type.Any({ description: 'The note that you can leave when you snooze the alarm.' }),
      ]),
    ),
  },
  {
    ref: 'SnoozeActionConfiguration',
    description: 'Contains the configuration information of a snooze action.',
  },
)

export type SnoozeActionConfiguration = Static<typeof SnoozeActionConfigurationSchema>

export const EnableActionConfigurationSchema = Type.Object(
  {
    note: Type.Optional(
      Type.Intersect([
        NoteSchema,
        Type.Any({ description: 'The note that you can leave when you enable the alarm.' }),
      ]),
    ),
  },
  {
    ref: 'EnableActionConfiguration',
    description: 'Contains the configuration information of an enable action.',
  },
)

export type EnableActionConfiguration = Static<typeof EnableActionConfigurationSchema>

export const DisableActionConfigurationSchema = Type.Object(
  {
    note: Type.Optional(
      Type.Intersect([
        NoteSchema,
        Type.Any({ description: 'The note that you can leave when you disable the alarm.' }),
      ]),
    ),
  },
  {
    ref: 'DisableActionConfiguration',
    description: 'Contains the configuration information of a disable action.',
  },
)

export type DisableActionConfiguration = Static<typeof DisableActionConfigurationSchema>

export const AcknowledgeActionConfigurationSchema = Type.Object(
  {
    note: Type.Optional(
      Type.Intersect([
        NoteSchema,
        Type.Any({ description: 'The note that you can leave when you acknowledge the alarm.' }),
      ]),
    ),
  },
  {
    ref: 'AcknowledgeActionConfiguration',
    description: 'Contains the configuration information of an acknowledge action.',
  },
)

export type AcknowledgeActionConfiguration = Static<typeof AcknowledgeActionConfigurationSchema>

export const ResetActionConfigurationSchema = Type.Object(
  {
    note: Type.Optional(
      Type.Intersect([
        NoteSchema,
        Type.Any({ description: 'The note that you can leave when you reset the alarm.' }),
      ]),
    ),
  },
  {
    ref: 'ResetActionConfiguration',
    description: 'Contains the configuration information of a reset action.',
  },
)

export type ResetActionConfiguration = Static<typeof ResetActionConfigurationSchema>

export const CustomerActionSchema = Type.Object(
  {
    actionName: Type.Optional(
      Type.Intersect([
        CustomerActionNameSchema,
        Type.Any({
          description:
            '<p>The name of the action. The action name can be one of the following values:</p> <ul> <li> <p> <code>SNOOZE</code> - When you snooze the alarm, the alarm state changes to <code>SNOOZE_DISABLED</code>.</p> </li> <li> <p> <code>ENABLE</code> - When you enable the alarm, the alarm state changes to <code>NORMAL</code>.</p> </li> <li> <p> <code>DISABLE</code> - When you disable the alarm, the alarm state changes to <code>DISABLED</code>.</p> </li> <li> <p> <code>ACKNOWLEDGE</code> - When you acknowledge the alarm, the alarm state changes to <code>ACKNOWLEDGED</code>.</p> </li> <li> <p> <code>RESET</code> - When you reset the alarm, the alarm state changes to <code>NORMAL</code>.</p> </li> </ul> <p>For more information, see the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_AlarmState.html">AlarmState</a> API.</p>',
        }),
      ]),
    ),
    snoozeActionConfiguration: Type.Optional(
      Type.Intersect([
        SnoozeActionConfigurationSchema,
        Type.Any({ description: 'Contains the configuration information of a snooze action.' }),
      ]),
    ),
    enableActionConfiguration: Type.Optional(
      Type.Intersect([
        EnableActionConfigurationSchema,
        Type.Any({ description: 'Contains the configuration information of an enable action.' }),
      ]),
    ),
    disableActionConfiguration: Type.Optional(
      Type.Intersect([
        DisableActionConfigurationSchema,
        Type.Any({ description: 'Contains the configuration information of a disable action.' }),
      ]),
    ),
    acknowledgeActionConfiguration: Type.Optional(
      Type.Intersect([
        AcknowledgeActionConfigurationSchema,
        Type.Any({
          description: 'Contains the configuration information of an acknowledge action.',
        }),
      ]),
    ),
    resetActionConfiguration: Type.Optional(
      Type.Intersect([
        ResetActionConfigurationSchema,
        Type.Any({ description: 'Contains the configuration information of a reset action.' }),
      ]),
    ),
  },
  {
    ref: 'CustomerAction',
    description: 'Contains information about the action that you can take to respond to the alarm.',
  },
)

export type CustomerAction = Static<typeof CustomerActionSchema>

export const EventTypeSchema = Type.Literal('STATE_CHANGE', { ref: 'EventType' })

export type EventType = Static<typeof EventTypeSchema>

export const TriggerTypeSchema = Type.Literal('SNOOZE_TIMEOUT', { ref: 'TriggerType' })

export type TriggerType = Static<typeof TriggerTypeSchema>

export const StateChangeConfigurationSchema = Type.Object(
  {
    triggerType: Type.Optional(
      Type.Intersect([
        TriggerTypeSchema,
        Type.Any({
          description:
            'The trigger type. If the value is <code>SNOOZE_TIMEOUT</code>, the snooze duration ends and the alarm automatically changes to the <code>NORMAL</code> state.',
        }),
      ]),
    ),
  },
  {
    ref: 'StateChangeConfiguration',
    description: 'Contains the configuration information of alarm state changes.',
  },
)

export type StateChangeConfiguration = Static<typeof StateChangeConfigurationSchema>

export const SystemEventSchema = Type.Object(
  {
    eventType: Type.Optional(
      Type.Intersect([
        EventTypeSchema,
        Type.Any({
          description:
            'The event type. If the value is <code>STATE_CHANGE</code>, the event contains information about alarm state changes.',
        }),
      ]),
    ),
    stateChangeConfiguration: Type.Optional(
      Type.Intersect([
        StateChangeConfigurationSchema,
        Type.Any({ description: 'Contains the configuration information of alarm state changes.' }),
      ]),
    ),
  },
  { ref: 'SystemEvent', description: 'Contains information about alarm state changes.' },
)

export type SystemEvent = Static<typeof SystemEventSchema>

export const AlarmStateSchema = Type.Object(
  {
    stateName: Type.Optional(
      Type.Intersect([
        AlarmStateNameSchema,
        Type.Any({
          description:
            "<p>The name of the alarm state. The state name can be one of the following values:</p> <ul> <li> <p> <code>DISABLED</code> - When the alarm is in the <code>DISABLED</code> state, it isn't ready to evaluate data. To enable the alarm, you must change the alarm to the <code>NORMAL</code> state.</p> </li> <li> <p> <code>NORMAL</code> - When the alarm is in the <code>NORMAL</code> state, it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVE</code> - If the alarm is in the <code>ACTIVE</code> state, the alarm is invoked.</p> </li> <li> <p> <code>ACKNOWLEDGED</code> - When the alarm is in the <code>ACKNOWLEDGED</code> state, the alarm was invoked and you acknowledged the alarm.</p> </li> <li> <p> <code>SNOOZE_DISABLED</code> - When the alarm is in the <code>SNOOZE_DISABLED</code> state, the alarm is disabled for a specified period of time. After the snooze time, the alarm automatically changes to the <code>NORMAL</code> state. </p> </li> <li> <p> <code>LATCHED</code> - When the alarm is in the <code>LATCHED</code> state, the alarm was invoked. However, the data that the alarm is currently evaluating is within the specified range. To change the alarm to the <code>NORMAL</code> state, you must acknowledge the alarm.</p> </li> </ul>",
        }),
      ]),
    ),
    ruleEvaluation: Type.Optional(
      Type.Intersect([
        RuleEvaluationSchema,
        Type.Any({ description: 'Information needed to evaluate data.' }),
      ]),
    ),
    customerAction: Type.Optional(
      Type.Intersect([
        CustomerActionSchema,
        Type.Any({
          description:
            'Contains information about the action that you can take to respond to the alarm.',
        }),
      ]),
    ),
    systemEvent: Type.Optional(
      Type.Intersect([
        SystemEventSchema,
        Type.Any({ description: 'Contains information about alarm state changes.' }),
      ]),
    ),
  },
  { ref: 'AlarmState', description: 'Contains information about the current state of the alarm.' },
)

export type AlarmState = Static<typeof AlarmStateSchema>

export const SeveritySchema = Type.Integer({ ref: 'Severity', minimum: 0, maximum: 2147483647 })

export type Severity = Static<typeof SeveritySchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AlarmSchema = Type.Object(
  {
    alarmModelName: Type.Optional(
      Type.Intersect([
        AlarmModelNameSchema,
        Type.Any({ description: 'The name of the alarm model.' }),
      ]),
    ),
    alarmModelVersion: Type.Optional(
      Type.Intersect([
        AlarmModelVersionSchema,
        Type.Any({ description: 'The version of the alarm model.' }),
      ]),
    ),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
        }),
      ]),
    ),
    alarmState: Type.Optional(
      Type.Intersect([
        AlarmStateSchema,
        Type.Any({ description: 'Contains information about the current state of the alarm.' }),
      ]),
    ),
    severity: Type.Optional(
      Type.Intersect([
        SeveritySchema,
        Type.Any({
          description: 'A non-negative integer that reflects the severity level of the alarm.',
        }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the alarm was created, in the Unix epoch format.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the alarm was last updated, in the Unix epoch format.' }),
      ]),
    ),
  },
  { ref: 'Alarm', description: 'Contains information about an alarm.' },
)

export type Alarm = Static<typeof AlarmSchema>

export const DescribeAlarmResponseSchema = Type.Object(
  {
    alarm: Type.Optional(
      Type.Intersect([
        AlarmSchema,
        Type.Any({ description: 'Contains information about an alarm.' }),
      ]),
    ),
  },
  { ref: 'DescribeAlarmResponse' },
)

export type DescribeAlarmResponse = Static<typeof DescribeAlarmResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DetectorModelVersionSchema = Type.String({
  ref: 'DetectorModelVersion',
  minLength: 1,
  maxLength: 128,
})

export type DetectorModelVersion = Static<typeof DetectorModelVersionSchema>

export const VariableSchema = Type.Object(
  {
    name: Type.Intersect([
      VariableNameSchema,
      Type.Any({ description: 'The name of the variable.' }),
    ]),
    value: Type.Intersect([
      VariableValueSchema,
      Type.Any({ description: 'The current value of the variable.' }),
    ]),
  },
  { ref: 'Variable', description: 'The current state of the variable.' },
)

export type Variable = Static<typeof VariableSchema>

export const VariablesSchema = Type.Array(VariableSchema, { ref: 'Variables' })

export type Variables = Static<typeof VariablesSchema>

export const TimerSchema = Type.Object(
  {
    name: Type.Intersect([TimerNameSchema, Type.Any({ description: 'The name of the timer.' })]),
    timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The expiration time for the timer.' }),
    ]),
  },
  { ref: 'Timer', description: 'The current state of a timer.' },
)

export type Timer = Static<typeof TimerSchema>

export const TimersSchema = Type.Array(TimerSchema, { ref: 'Timers' })

export type Timers = Static<typeof TimersSchema>

export const DetectorStateSchema = Type.Object(
  {
    stateName: Type.Intersect([
      StateNameSchema,
      Type.Any({ description: 'The name of the state.' }),
    ]),
    variables: Type.Intersect([
      VariablesSchema,
      Type.Any({ description: "The current values of the detector's variables." }),
    ]),
    timers: Type.Intersect([
      TimersSchema,
      Type.Any({ description: "The current state of the detector's timers." }),
    ]),
  },
  {
    ref: 'DetectorState',
    description: 'Information about the current state of the detector instance.',
  },
)

export type DetectorState = Static<typeof DetectorStateSchema>

export const DetectorSchema = Type.Object(
  {
    detectorModelName: Type.Optional(
      Type.Intersect([
        DetectorModelNameSchema,
        Type.Any({
          description: 'The name of the detector model that created this detector (instance).',
        }),
      ]),
    ),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the key (identifying the device or system) that caused the creation of this detector (instance).',
        }),
      ]),
    ),
    detectorModelVersion: Type.Optional(
      Type.Intersect([
        DetectorModelVersionSchema,
        Type.Any({
          description: 'The version of the detector model that created this detector (instance).',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        DetectorStateSchema,
        Type.Any({ description: 'The current state of the detector (instance).' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the detector (instance) was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the detector (instance) was last updated.' }),
      ]),
    ),
  },
  { ref: 'Detector', description: 'Information about the detector (instance).' },
)

export type Detector = Static<typeof DetectorSchema>

export const DescribeDetectorResponseSchema = Type.Object(
  {
    detector: Type.Optional(
      Type.Intersect([
        DetectorSchema,
        Type.Any({ description: 'Information about the detector (instance).' }),
      ]),
    ),
  },
  { ref: 'DescribeDetectorResponse' },
)

export type DescribeDetectorResponse = Static<typeof DescribeDetectorResponseSchema>

export const AlarmSummarySchema = Type.Object(
  {
    alarmModelName: Type.Optional(
      Type.Intersect([
        AlarmModelNameSchema,
        Type.Any({ description: 'The name of the alarm model.' }),
      ]),
    ),
    alarmModelVersion: Type.Optional(
      Type.Intersect([
        AlarmModelVersionSchema,
        Type.Any({ description: 'The version of the alarm model.' }),
      ]),
    ),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
        }),
      ]),
    ),
    stateName: Type.Optional(
      Type.Intersect([
        AlarmStateNameSchema,
        Type.Any({
          description:
            "<p>The name of the alarm state. The state name can be one of the following values:</p> <ul> <li> <p> <code>DISABLED</code> - When the alarm is in the <code>DISABLED</code> state, it isn't ready to evaluate data. To enable the alarm, you must change the alarm to the <code>NORMAL</code> state.</p> </li> <li> <p> <code>NORMAL</code> - When the alarm is in the <code>NORMAL</code> state, it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVE</code> - If the alarm is in the <code>ACTIVE</code> state, the alarm is invoked.</p> </li> <li> <p> <code>ACKNOWLEDGED</code> - When the alarm is in the <code>ACKNOWLEDGED</code> state, the alarm was invoked and you acknowledged the alarm.</p> </li> <li> <p> <code>SNOOZE_DISABLED</code> - When the alarm is in the <code>SNOOZE_DISABLED</code> state, the alarm is disabled for a specified period of time. After the snooze time, the alarm automatically changes to the <code>NORMAL</code> state. </p> </li> <li> <p> <code>LATCHED</code> - When the alarm is in the <code>LATCHED</code> state, the alarm was invoked. However, the data that the alarm is currently evaluating is within the specified range. To change the alarm to the <code>NORMAL</code> state, you must acknowledge the alarm.</p> </li> </ul>",
        }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the alarm was created, in the Unix epoch format.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the alarm was last updated, in the Unix epoch format.' }),
      ]),
    ),
  },
  { ref: 'AlarmSummary', description: 'Contains a summary of an alarm.' },
)

export type AlarmSummary = Static<typeof AlarmSummarySchema>

export const AlarmSummariesSchema = Type.Array(AlarmSummarySchema, { ref: 'AlarmSummaries' })

export type AlarmSummaries = Static<typeof AlarmSummariesSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const ListAlarmsResponseSchema = Type.Object(
  {
    alarmSummaries: Type.Optional(
      Type.Intersect([
        AlarmSummariesSchema,
        Type.Any({ description: 'A list that summarizes each alarm.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAlarmsResponse' },
)

export type ListAlarmsResponse = Static<typeof ListAlarmsResponseSchema>

export const DetectorStateSummarySchema = Type.Object(
  {
    stateName: Type.Optional(
      Type.Intersect([StateNameSchema, Type.Any({ description: 'The name of the state.' })]),
    ),
  },
  { ref: 'DetectorStateSummary', description: 'Information about the detector state.' },
)

export type DetectorStateSummary = Static<typeof DetectorStateSummarySchema>

export const DetectorSummarySchema = Type.Object(
  {
    detectorModelName: Type.Optional(
      Type.Intersect([
        DetectorModelNameSchema,
        Type.Any({
          description: 'The name of the detector model that created this detector (instance).',
        }),
      ]),
    ),
    keyValue: Type.Optional(
      Type.Intersect([
        KeyValueSchema,
        Type.Any({
          description:
            'The value of the key (identifying the device or system) that caused the creation of this detector (instance).',
        }),
      ]),
    ),
    detectorModelVersion: Type.Optional(
      Type.Intersect([
        DetectorModelVersionSchema,
        Type.Any({
          description: 'The version of the detector model that created this detector (instance).',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        DetectorStateSummarySchema,
        Type.Any({ description: 'The current state of the detector (instance).' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the detector (instance) was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the detector (instance) was last updated.' }),
      ]),
    ),
  },
  { ref: 'DetectorSummary', description: 'Information about the detector (instance).' },
)

export type DetectorSummary = Static<typeof DetectorSummarySchema>

export const DetectorSummariesSchema = Type.Array(DetectorSummarySchema, {
  ref: 'DetectorSummaries',
})

export type DetectorSummaries = Static<typeof DetectorSummariesSchema>

export const ListDetectorsResponseSchema = Type.Object(
  {
    detectorSummaries: Type.Optional(
      Type.Intersect([
        DetectorSummariesSchema,
        Type.Any({ description: 'A list of summary information about the detectors (instances).' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDetectorsResponse' },
)

export type ListDetectorsResponse = Static<typeof ListDetectorsResponseSchema>

export const AcknowledgeAlarmActionRequestsSchema = Type.Array(
  AcknowledgeAlarmActionRequestSchema,
  { ref: 'AcknowledgeAlarmActionRequests', minItems: 1 },
)

export type AcknowledgeAlarmActionRequests = Static<typeof AcknowledgeAlarmActionRequestsSchema>

export const BatchAcknowledgeAlarmRequestSchema = Type.Object(
  {
    acknowledgeActionRequests: Type.Intersect([
      AcknowledgeAlarmActionRequestsSchema,
      Type.Any({
        description:
          'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
      }),
    ]),
  },
  { ref: 'BatchAcknowledgeAlarmRequest' },
)

export type BatchAcknowledgeAlarmRequest = Static<typeof BatchAcknowledgeAlarmRequestSchema>

export const DeleteDetectorRequestsSchema = Type.Array(DeleteDetectorRequestSchema, {
  ref: 'DeleteDetectorRequests',
  minItems: 1,
})

export type DeleteDetectorRequests = Static<typeof DeleteDetectorRequestsSchema>

export const BatchDeleteDetectorRequestSchema = Type.Object(
  {
    detectors: Type.Intersect([
      DeleteDetectorRequestsSchema,
      Type.Any({ description: 'The list of one or more detectors to be deleted.' }),
    ]),
  },
  { ref: 'BatchDeleteDetectorRequest' },
)

export type BatchDeleteDetectorRequest = Static<typeof BatchDeleteDetectorRequestSchema>

export const DisableAlarmActionRequestsSchema = Type.Array(DisableAlarmActionRequestSchema, {
  ref: 'DisableAlarmActionRequests',
  minItems: 1,
})

export type DisableAlarmActionRequests = Static<typeof DisableAlarmActionRequestsSchema>

export const BatchDisableAlarmRequestSchema = Type.Object(
  {
    disableActionRequests: Type.Intersect([
      DisableAlarmActionRequestsSchema,
      Type.Any({
        description:
          'The list of disable action requests. You can specify up to 10 requests per operation.',
      }),
    ]),
  },
  { ref: 'BatchDisableAlarmRequest' },
)

export type BatchDisableAlarmRequest = Static<typeof BatchDisableAlarmRequestSchema>

export const EnableAlarmActionRequestsSchema = Type.Array(EnableAlarmActionRequestSchema, {
  ref: 'EnableAlarmActionRequests',
  minItems: 1,
})

export type EnableAlarmActionRequests = Static<typeof EnableAlarmActionRequestsSchema>

export const BatchEnableAlarmRequestSchema = Type.Object(
  {
    enableActionRequests: Type.Intersect([
      EnableAlarmActionRequestsSchema,
      Type.Any({
        description:
          'The list of enable action requests. You can specify up to 10 requests per operation.',
      }),
    ]),
  },
  { ref: 'BatchEnableAlarmRequest' },
)

export type BatchEnableAlarmRequest = Static<typeof BatchEnableAlarmRequestSchema>

export const MessagesSchema = Type.Array(MessageSchema, { ref: 'Messages', minItems: 1 })

export type Messages = Static<typeof MessagesSchema>

export const BatchPutMessageRequestSchema = Type.Object(
  {
    messages: Type.Intersect([
      MessagesSchema,
      Type.Any({
        description:
          'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
      }),
    ]),
  },
  { ref: 'BatchPutMessageRequest' },
)

export type BatchPutMessageRequest = Static<typeof BatchPutMessageRequestSchema>

export const ResetAlarmActionRequestsSchema = Type.Array(ResetAlarmActionRequestSchema, {
  ref: 'ResetAlarmActionRequests',
  minItems: 1,
})

export type ResetAlarmActionRequests = Static<typeof ResetAlarmActionRequestsSchema>

export const BatchResetAlarmRequestSchema = Type.Object(
  {
    resetActionRequests: Type.Intersect([
      ResetAlarmActionRequestsSchema,
      Type.Any({
        description:
          'The list of reset action requests. You can specify up to 10 requests per operation.',
      }),
    ]),
  },
  { ref: 'BatchResetAlarmRequest' },
)

export type BatchResetAlarmRequest = Static<typeof BatchResetAlarmRequestSchema>

export const SnoozeAlarmActionRequestsSchema = Type.Array(SnoozeAlarmActionRequestSchema, {
  ref: 'SnoozeAlarmActionRequests',
  minItems: 1,
})

export type SnoozeAlarmActionRequests = Static<typeof SnoozeAlarmActionRequestsSchema>

export const BatchSnoozeAlarmRequestSchema = Type.Object(
  {
    snoozeActionRequests: Type.Intersect([
      SnoozeAlarmActionRequestsSchema,
      Type.Any({
        description:
          'The list of snooze action requests. You can specify up to 10 requests per operation.',
      }),
    ]),
  },
  { ref: 'BatchSnoozeAlarmRequest' },
)

export type BatchSnoozeAlarmRequest = Static<typeof BatchSnoozeAlarmRequestSchema>

export const UpdateDetectorRequestsSchema = Type.Array(UpdateDetectorRequestSchema, {
  ref: 'UpdateDetectorRequests',
  minItems: 1,
})

export type UpdateDetectorRequests = Static<typeof UpdateDetectorRequestsSchema>

export const BatchUpdateDetectorRequestSchema = Type.Object(
  {
    detectors: Type.Intersect([
      UpdateDetectorRequestsSchema,
      Type.Any({
        description:
          'The list of detectors (instances) to update, along with the values to update.',
      }),
    ]),
  },
  { ref: 'BatchUpdateDetectorRequest' },
)

export type BatchUpdateDetectorRequest = Static<typeof BatchUpdateDetectorRequestSchema>

export const DescribeAlarmRequestSchema = Type.Object({}, { ref: 'DescribeAlarmRequest' })

export type DescribeAlarmRequest = Static<typeof DescribeAlarmRequestSchema>

export const DescribeDetectorRequestSchema = Type.Object({}, { ref: 'DescribeDetectorRequest' })

export type DescribeDetectorRequest = Static<typeof DescribeDetectorRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 250 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAlarmsRequestSchema = Type.Object({}, { ref: 'ListAlarmsRequest' })

export type ListAlarmsRequest = Static<typeof ListAlarmsRequestSchema>

export const ListDetectorsRequestSchema = Type.Object({}, { ref: 'ListDetectorsRequest' })

export type ListDetectorsRequest = Static<typeof ListDetectorsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
