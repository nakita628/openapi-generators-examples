import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const RequestIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(64)
  .meta({ ref: 'RequestId' })

export type RequestId = z.infer<typeof RequestIdSchema>

export const ErrorCodeSchema = z
  .enum([
    'ResourceNotFoundException',
    'InvalidRequestException',
    'InternalFailureException',
    'ServiceUnavailableException',
    'ThrottlingException',
  ])
  .meta({ ref: 'ErrorCode' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string().meta({ ref: 'ErrorMessage' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const BatchAlarmActionErrorEntrySchema = z
  .object({
    requestId: z
      .intersection(
        RequestIdSchema,
        z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message that describes the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains error messages associated with one of the following requests:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchAcknowledgeAlarm.html">BatchAcknowledgeAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDisableAlarm.html">BatchDisableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchEnableAlarm.html">BatchEnableAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchResetAlarm.html">BatchResetAlarm</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchSnoozeAlarm.html">BatchSnoozeAlarm</a> </p> </li> </ul>',
  })
  .meta({ ref: 'BatchAlarmActionErrorEntry' })

export type BatchAlarmActionErrorEntry = z.infer<typeof BatchAlarmActionErrorEntrySchema>

export const BatchAlarmActionErrorEntriesSchema = z
  .array(BatchAlarmActionErrorEntrySchema)
  .meta({ ref: 'BatchAlarmActionErrorEntries' })

export type BatchAlarmActionErrorEntries = z.infer<typeof BatchAlarmActionErrorEntriesSchema>

export const BatchAcknowledgeAlarmResponseSchema = z
  .object({
    errorEntries: z
      .intersection(
        BatchAlarmActionErrorEntriesSchema,
        z
          .any()
          .meta({
            description:
              'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchAcknowledgeAlarmResponse' })

export type BatchAcknowledgeAlarmResponse = z.infer<typeof BatchAcknowledgeAlarmResponseSchema>

export const AlarmModelNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'AlarmModelName' })

export type AlarmModelName = z.infer<typeof AlarmModelNameSchema>

export const KeyValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-_:]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'KeyValue' })

export type KeyValue = z.infer<typeof KeyValueSchema>

export const NoteSchema = z.string().max(256).meta({ ref: 'Note' })

export type Note = z.infer<typeof NoteSchema>

export const AcknowledgeAlarmActionRequestSchema = z
  .object({
    requestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ),
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z.any().meta({ description: 'The name of the alarm model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z
          .any()
          .meta({ description: 'The note that you can leave when you acknowledge the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to acknowledge the alarm.' })
  .meta({ ref: 'AcknowledgeAlarmActionRequest' })

export type AcknowledgeAlarmActionRequest = z.infer<typeof AcknowledgeAlarmActionRequestSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = z.any().meta({ ref: 'InternalFailureException' })

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const MessageIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(64)
  .meta({ ref: 'MessageId' })

export type MessageId = z.infer<typeof MessageIdSchema>

export const BatchDeleteDetectorErrorEntrySchema = z
  .object({
    messageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the message that caused the error. (See the value of the <code>"messageId"</code> in the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchDeleteDetector.html#iotevents-iotevents-data_BatchDeleteDetector-request-detectors">detectors</a> object of the <code>DeleteDetectorRequest</code>.)',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message that describes the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains error messages associated with the deletion request.' })
  .meta({ ref: 'BatchDeleteDetectorErrorEntry' })

export type BatchDeleteDetectorErrorEntry = z.infer<typeof BatchDeleteDetectorErrorEntrySchema>

export const BatchDeleteDetectorErrorEntriesSchema = z
  .array(BatchDeleteDetectorErrorEntrySchema)
  .meta({ ref: 'BatchDeleteDetectorErrorEntries' })

export type BatchDeleteDetectorErrorEntries = z.infer<typeof BatchDeleteDetectorErrorEntriesSchema>

export const BatchDeleteDetectorResponseSchema = z
  .object({
    batchDeleteDetectorErrorEntries: z
      .intersection(
        BatchDeleteDetectorErrorEntriesSchema,
        z
          .any()
          .meta({
            description:
              'A list of errors associated with the request, or an empty array (<code>[]</code>) if there are no errors. Each error entry contains a <code>messageId</code> that helps you identify the entry that failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchDeleteDetectorResponse' })

export type BatchDeleteDetectorResponse = z.infer<typeof BatchDeleteDetectorResponseSchema>

export const DetectorModelNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'DetectorModelName' })

export type DetectorModelName = z.infer<typeof DetectorModelNameSchema>

export const DeleteDetectorRequestSchema = z
  .object({
    messageId: z.intersection(
      MessageIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID to assign to the <code>DeleteDetectorRequest</code>. Each <code>"messageId"</code> must be unique within each batch sent.',
        }),
    ),
    detectorModelName: z.intersection(
      DetectorModelNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the detector model that was used to create the detector instance.',
        }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateDetectorModel.html#iotevents-CreateDetectorModel-request-key">key</a> used to identify the detector. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information used to delete the detector model.' })
  .meta({ ref: 'DeleteDetectorRequest' })

export type DeleteDetectorRequest = z.infer<typeof DeleteDetectorRequestSchema>

export const BatchDisableAlarmResponseSchema = z
  .object({
    errorEntries: z
      .intersection(
        BatchAlarmActionErrorEntriesSchema,
        z
          .any()
          .meta({
            description:
              'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchDisableAlarmResponse' })

export type BatchDisableAlarmResponse = z.infer<typeof BatchDisableAlarmResponseSchema>

export const DisableAlarmActionRequestSchema = z
  .object({
    requestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ),
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z.any().meta({ description: 'The name of the alarm model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you disable the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information used to disable the alarm.' })
  .meta({ ref: 'DisableAlarmActionRequest' })

export type DisableAlarmActionRequest = z.infer<typeof DisableAlarmActionRequestSchema>

export const BatchEnableAlarmResponseSchema = z
  .object({
    errorEntries: z
      .intersection(
        BatchAlarmActionErrorEntriesSchema,
        z
          .any()
          .meta({
            description:
              'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchEnableAlarmResponse' })

export type BatchEnableAlarmResponse = z.infer<typeof BatchEnableAlarmResponseSchema>

export const EnableAlarmActionRequestSchema = z
  .object({
    requestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ),
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z.any().meta({ description: 'The name of the alarm model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you enable the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to enable the alarm.' })
  .meta({ ref: 'EnableAlarmActionRequest' })

export type EnableAlarmActionRequest = z.infer<typeof EnableAlarmActionRequestSchema>

export const BatchPutMessageErrorEntrySchema = z
  .object({
    messageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the message that caused the error. (See the value corresponding to the <code>"messageId"</code> key in the <code>"message"</code> object.)',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message that describes the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the errors encountered.' })
  .meta({ ref: 'BatchPutMessageErrorEntry' })

export type BatchPutMessageErrorEntry = z.infer<typeof BatchPutMessageErrorEntrySchema>

export const BatchPutMessageErrorEntriesSchema = z
  .array(BatchPutMessageErrorEntrySchema)
  .meta({ ref: 'BatchPutMessageErrorEntries' })

export type BatchPutMessageErrorEntries = z.infer<typeof BatchPutMessageErrorEntriesSchema>

export const BatchPutMessageResponseSchema = z
  .object({
    BatchPutMessageErrorEntries: z
      .intersection(
        BatchPutMessageErrorEntriesSchema,
        z
          .any()
          .meta({ description: 'A list of any errors encountered when sending the messages.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchPutMessageResponse' })

export type BatchPutMessageResponse = z.infer<typeof BatchPutMessageResponseSchema>

export const EphemeralInputNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)
  .min(1)
  .max(128)
  .meta({ ref: 'EphemeralInputName' })

export type EphemeralInputName = z.infer<typeof EphemeralInputNameSchema>

export const PayloadSchema = z.string().meta({ ref: 'Payload' })

export type Payload = z.infer<typeof PayloadSchema>

export const EpochMilliTimestampSchema = z
  .int()
  .min(1)
  .max(9223372036854776000)
  .meta({ ref: 'EpochMilliTimestamp' })

export type EpochMilliTimestamp = z.infer<typeof EpochMilliTimestampSchema>

export const TimestampValueSchema = z
  .object({
    timeInMillis: z
      .intersection(
        EpochMilliTimestampSchema,
        z.any().meta({ description: 'The value of the timestamp, in the Unix epoch format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a timestamp.' })
  .meta({ ref: 'TimestampValue' })

export type TimestampValue = z.infer<typeof TimestampValueSchema>

export const MessageSchema = z
  .object({
    messageId: z.intersection(
      MessageIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID to assign to the message. Within each batch sent, each <code>"messageId"</code> must be unique.',
        }),
    ),
    inputName: z.intersection(
      EphemeralInputNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the input into which the message payload is transformed.',
        }),
    ),
    payload: z.intersection(
      PayloadSchema,
      z
        .any()
        .meta({
          description:
            'The payload of the message. This can be a JSON string or a Base-64-encoded string representing binary data (in which case you must decode it).',
        }),
    ),
    timestamp: z
      .intersection(
        TimestampValueSchema,
        z.any().meta({ description: 'The timestamp associated with the message.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a message.' })
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const BatchResetAlarmResponseSchema = z
  .object({
    errorEntries: z
      .intersection(
        BatchAlarmActionErrorEntriesSchema,
        z
          .any()
          .meta({
            description:
              'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchResetAlarmResponse' })

export type BatchResetAlarmResponse = z.infer<typeof BatchResetAlarmResponseSchema>

export const ResetAlarmActionRequestSchema = z
  .object({
    requestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ),
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z.any().meta({ description: 'The name of the alarm model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you reset the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to reset the alarm.' })
  .meta({ ref: 'ResetAlarmActionRequest' })

export type ResetAlarmActionRequest = z.infer<typeof ResetAlarmActionRequestSchema>

export const BatchSnoozeAlarmResponseSchema = z
  .object({
    errorEntries: z
      .intersection(
        BatchAlarmActionErrorEntriesSchema,
        z
          .any()
          .meta({
            description:
              'A list of errors associated with the request, or <code>null</code> if there are no errors. Each error entry contains an entry ID that helps you identify the entry that failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchSnoozeAlarmResponse' })

export type BatchSnoozeAlarmResponse = z.infer<typeof BatchSnoozeAlarmResponseSchema>

export const SnoozeDurationSchema = z.int().meta({ ref: 'SnoozeDuration' })

export type SnoozeDuration = z.infer<typeof SnoozeDurationSchema>

export const SnoozeAlarmActionRequestSchema = z
  .object({
    requestId: z.intersection(
      RequestIdSchema,
      z.any().meta({ description: 'The request ID. Each ID must be unique within each batch.' }),
    ),
    alarmModelName: z.intersection(
      AlarmModelNameSchema,
      z.any().meta({ description: 'The name of the alarm model.' }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you snooze the alarm.' }),
      )
      .exactOptional(),
    snoozeDuration: z.intersection(
      SnoozeDurationSchema,
      z
        .any()
        .meta({
          description:
            'The snooze time in seconds. The alarm automatically changes to the <code>NORMAL</code> state after this duration.',
        }),
    ),
  })
  .meta({ description: 'Information needed to snooze the alarm.' })
  .meta({ ref: 'SnoozeAlarmActionRequest' })

export type SnoozeAlarmActionRequest = z.infer<typeof SnoozeAlarmActionRequestSchema>

export const BatchUpdateDetectorErrorEntrySchema = z
  .object({
    messageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>"messageId"</code> of the update request that caused the error. (The value of the <code>"messageId"</code> in the update request <code>"Detector"</code> object.)',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message that describes the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the error that occurred when attempting to update a detector.',
  })
  .meta({ ref: 'BatchUpdateDetectorErrorEntry' })

export type BatchUpdateDetectorErrorEntry = z.infer<typeof BatchUpdateDetectorErrorEntrySchema>

export const BatchUpdateDetectorErrorEntriesSchema = z
  .array(BatchUpdateDetectorErrorEntrySchema)
  .meta({ ref: 'BatchUpdateDetectorErrorEntries' })

export type BatchUpdateDetectorErrorEntries = z.infer<typeof BatchUpdateDetectorErrorEntriesSchema>

export const BatchUpdateDetectorResponseSchema = z
  .object({
    batchUpdateDetectorErrorEntries: z
      .intersection(
        BatchUpdateDetectorErrorEntriesSchema,
        z
          .any()
          .meta({
            description:
              'A list of those detector updates that resulted in errors. (If an error is listed here, the specific update did not occur.)',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchUpdateDetectorResponse' })

export type BatchUpdateDetectorResponse = z.infer<typeof BatchUpdateDetectorResponseSchema>

export const StateNameSchema = z.string().min(1).max(128).meta({ ref: 'StateName' })

export type StateName = z.infer<typeof StateNameSchema>

export const VariableNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .min(1)
  .max(128)
  .meta({ ref: 'VariableName' })

export type VariableName = z.infer<typeof VariableNameSchema>

export const VariableValueSchema = z.string().min(1).max(1024).meta({ ref: 'VariableValue' })

export type VariableValue = z.infer<typeof VariableValueSchema>

export const VariableDefinitionSchema = z
  .object({
    name: z.intersection(
      VariableNameSchema,
      z.any().meta({ description: 'The name of the variable.' }),
    ),
    value: z.intersection(
      VariableValueSchema,
      z.any().meta({ description: 'The new value of the variable.' }),
    ),
  })
  .meta({ description: 'The new value of the variable.' })
  .meta({ ref: 'VariableDefinition' })

export type VariableDefinition = z.infer<typeof VariableDefinitionSchema>

export const VariableDefinitionsSchema = z
  .array(VariableDefinitionSchema)
  .meta({ ref: 'VariableDefinitions' })

export type VariableDefinitions = z.infer<typeof VariableDefinitionsSchema>

export const TimerNameSchema = z.string().min(1).max(128).meta({ ref: 'TimerName' })

export type TimerName = z.infer<typeof TimerNameSchema>

export const SecondsSchema = z.int().meta({ ref: 'Seconds' })

export type Seconds = z.infer<typeof SecondsSchema>

export const TimerDefinitionSchema = z
  .object({
    name: z.intersection(TimerNameSchema, z.any().meta({ description: 'The name of the timer.' })),
    seconds: z.intersection(
      SecondsSchema,
      z
        .any()
        .meta({
          description:
            'The new setting of the timer (the number of seconds before the timer elapses).',
        }),
    ),
  })
  .meta({ description: 'The new setting of a timer.' })
  .meta({ ref: 'TimerDefinition' })

export type TimerDefinition = z.infer<typeof TimerDefinitionSchema>

export const TimerDefinitionsSchema = z
  .array(TimerDefinitionSchema)
  .meta({ ref: 'TimerDefinitions' })

export type TimerDefinitions = z.infer<typeof TimerDefinitionsSchema>

export const DetectorStateDefinitionSchema = z
  .object({
    stateName: z.intersection(
      StateNameSchema,
      z.any().meta({ description: 'The name of the new state of the detector (instance).' }),
    ),
    variables: z.intersection(
      VariableDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            "The new values of the detector's variables. Any variable whose value isn't specified is cleared.",
        }),
    ),
    timers: z.intersection(
      TimerDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            "The new values of the detector's timers. Any timer whose value isn't specified is cleared, and its timeout event won't occur.",
        }),
    ),
  })
  .meta({
    description: 'The new state, variable values, and timer settings of the detector (instance).',
  })
  .meta({ ref: 'DetectorStateDefinition' })

export type DetectorStateDefinition = z.infer<typeof DetectorStateDefinitionSchema>

export const UpdateDetectorRequestSchema = z
  .object({
    messageId: z.intersection(
      MessageIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID to assign to the detector update <code>"message"</code>. Each <code>"messageId"</code> must be unique within each batch sent.',
        }),
    ),
    detectorModelName: z.intersection(
      DetectorModelNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the detector model that created the detectors (instances).',
        }),
    ),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the input key attribute (identifying the device or system) that caused the creation of this detector (instance).',
          }),
      )
      .exactOptional(),
    state: z.intersection(
      DetectorStateDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'The new state, variable values, and timer settings of the detector (instance).',
        }),
    ),
  })
  .meta({ description: 'Information used to update the detector (instance).' })
  .meta({ ref: 'UpdateDetectorRequest' })

export type UpdateDetectorRequest = z.infer<typeof UpdateDetectorRequestSchema>

export const AlarmModelVersionSchema = z.string().min(1).max(128).meta({ ref: 'AlarmModelVersion' })

export type AlarmModelVersion = z.infer<typeof AlarmModelVersionSchema>

export const AlarmStateNameSchema = z
  .enum(['DISABLED', 'NORMAL', 'ACTIVE', 'ACKNOWLEDGED', 'SNOOZE_DISABLED', 'LATCHED'])
  .meta({ ref: 'AlarmStateName' })

export type AlarmStateName = z.infer<typeof AlarmStateNameSchema>

export const InputPropertyValueSchema = z.string().meta({ ref: 'InputPropertyValue' })

export type InputPropertyValue = z.infer<typeof InputPropertyValueSchema>

export const ComparisonOperatorSchema = z
  .enum(['GREATER', 'GREATER_OR_EQUAL', 'LESS', 'LESS_OR_EQUAL', 'EQUAL', 'NOT_EQUAL'])
  .meta({ ref: 'ComparisonOperator' })

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const ThresholdValueSchema = z.string().meta({ ref: 'ThresholdValue' })

export type ThresholdValue = z.infer<typeof ThresholdValueSchema>

export const SimpleRuleEvaluationSchema = z
  .object({
    inputPropertyValue: z
      .intersection(
        InputPropertyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the input property, on the left side of the comparison operator.',
          }),
      )
      .exactOptional(),
    operator: z
      .intersection(
        ComparisonOperatorSchema,
        z.any().meta({ description: 'The comparison operator.' }),
      )
      .exactOptional(),
    thresholdValue: z
      .intersection(
        ThresholdValueSchema,
        z
          .any()
          .meta({
            description: 'The threshold value, on the right side of the comparison operator.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to compare two values with a comparison operator.' })
  .meta({ ref: 'SimpleRuleEvaluation' })

export type SimpleRuleEvaluation = z.infer<typeof SimpleRuleEvaluationSchema>

export const RuleEvaluationSchema = z
  .object({
    simpleRuleEvaluation: z
      .intersection(
        SimpleRuleEvaluationSchema,
        z
          .any()
          .meta({
            description: 'Information needed to compare two values with a comparison operator.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to evaluate data.' })
  .meta({ ref: 'RuleEvaluation' })

export type RuleEvaluation = z.infer<typeof RuleEvaluationSchema>

export const CustomerActionNameSchema = z
  .enum(['SNOOZE', 'ENABLE', 'DISABLE', 'ACKNOWLEDGE', 'RESET'])
  .meta({ ref: 'CustomerActionName' })

export type CustomerActionName = z.infer<typeof CustomerActionNameSchema>

export const SnoozeActionConfigurationSchema = z
  .object({
    snoozeDuration: z
      .intersection(
        SnoozeDurationSchema,
        z
          .any()
          .meta({
            description:
              'The snooze time in seconds. The alarm automatically changes to the <code>NORMAL</code> state after this duration.',
          }),
      )
      .exactOptional(),
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you snooze the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of a snooze action.' })
  .meta({ ref: 'SnoozeActionConfiguration' })

export type SnoozeActionConfiguration = z.infer<typeof SnoozeActionConfigurationSchema>

export const EnableActionConfigurationSchema = z
  .object({
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you enable the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of an enable action.' })
  .meta({ ref: 'EnableActionConfiguration' })

export type EnableActionConfiguration = z.infer<typeof EnableActionConfigurationSchema>

export const DisableActionConfigurationSchema = z
  .object({
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you disable the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of a disable action.' })
  .meta({ ref: 'DisableActionConfiguration' })

export type DisableActionConfiguration = z.infer<typeof DisableActionConfigurationSchema>

export const AcknowledgeActionConfigurationSchema = z
  .object({
    note: z
      .intersection(
        NoteSchema,
        z
          .any()
          .meta({ description: 'The note that you can leave when you acknowledge the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of an acknowledge action.' })
  .meta({ ref: 'AcknowledgeActionConfiguration' })

export type AcknowledgeActionConfiguration = z.infer<typeof AcknowledgeActionConfigurationSchema>

export const ResetActionConfigurationSchema = z
  .object({
    note: z
      .intersection(
        NoteSchema,
        z.any().meta({ description: 'The note that you can leave when you reset the alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of a reset action.' })
  .meta({ ref: 'ResetActionConfiguration' })

export type ResetActionConfiguration = z.infer<typeof ResetActionConfigurationSchema>

export const CustomerActionSchema = z
  .object({
    actionName: z
      .intersection(
        CustomerActionNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the action. The action name can be one of the following values:</p> <ul> <li> <p> <code>SNOOZE</code> - When you snooze the alarm, the alarm state changes to <code>SNOOZE_DISABLED</code>.</p> </li> <li> <p> <code>ENABLE</code> - When you enable the alarm, the alarm state changes to <code>NORMAL</code>.</p> </li> <li> <p> <code>DISABLE</code> - When you disable the alarm, the alarm state changes to <code>DISABLED</code>.</p> </li> <li> <p> <code>ACKNOWLEDGE</code> - When you acknowledge the alarm, the alarm state changes to <code>ACKNOWLEDGED</code>.</p> </li> <li> <p> <code>RESET</code> - When you reset the alarm, the alarm state changes to <code>NORMAL</code>.</p> </li> </ul> <p>For more information, see the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_AlarmState.html">AlarmState</a> API.</p>',
          }),
      )
      .exactOptional(),
    snoozeActionConfiguration: z
      .intersection(
        SnoozeActionConfigurationSchema,
        z.any().meta({ description: 'Contains the configuration information of a snooze action.' }),
      )
      .exactOptional(),
    enableActionConfiguration: z
      .intersection(
        EnableActionConfigurationSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of an enable action.' }),
      )
      .exactOptional(),
    disableActionConfiguration: z
      .intersection(
        DisableActionConfigurationSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of a disable action.' }),
      )
      .exactOptional(),
    acknowledgeActionConfiguration: z
      .intersection(
        AcknowledgeActionConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Contains the configuration information of an acknowledge action.',
          }),
      )
      .exactOptional(),
    resetActionConfiguration: z
      .intersection(
        ResetActionConfigurationSchema,
        z.any().meta({ description: 'Contains the configuration information of a reset action.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the action that you can take to respond to the alarm.',
  })
  .meta({ ref: 'CustomerAction' })

export type CustomerAction = z.infer<typeof CustomerActionSchema>

export const EventTypeSchema = z.literal('STATE_CHANGE').meta({ ref: 'EventType' })

export type EventType = z.infer<typeof EventTypeSchema>

export const TriggerTypeSchema = z.literal('SNOOZE_TIMEOUT').meta({ ref: 'TriggerType' })

export type TriggerType = z.infer<typeof TriggerTypeSchema>

export const StateChangeConfigurationSchema = z
  .object({
    triggerType: z
      .intersection(
        TriggerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The trigger type. If the value is <code>SNOOZE_TIMEOUT</code>, the snooze duration ends and the alarm automatically changes to the <code>NORMAL</code> state.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of alarm state changes.' })
  .meta({ ref: 'StateChangeConfiguration' })

export type StateChangeConfiguration = z.infer<typeof StateChangeConfigurationSchema>

export const SystemEventSchema = z
  .object({
    eventType: z
      .intersection(
        EventTypeSchema,
        z
          .any()
          .meta({
            description:
              'The event type. If the value is <code>STATE_CHANGE</code>, the event contains information about alarm state changes.',
          }),
      )
      .exactOptional(),
    stateChangeConfiguration: z
      .intersection(
        StateChangeConfigurationSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of alarm state changes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about alarm state changes.' })
  .meta({ ref: 'SystemEvent' })

export type SystemEvent = z.infer<typeof SystemEventSchema>

export const AlarmStateSchema = z
  .object({
    stateName: z
      .intersection(
        AlarmStateNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the alarm state. The state name can be one of the following values:</p> <ul> <li> <p> <code>DISABLED</code> - When the alarm is in the <code>DISABLED</code> state, it isn't ready to evaluate data. To enable the alarm, you must change the alarm to the <code>NORMAL</code> state.</p> </li> <li> <p> <code>NORMAL</code> - When the alarm is in the <code>NORMAL</code> state, it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVE</code> - If the alarm is in the <code>ACTIVE</code> state, the alarm is invoked.</p> </li> <li> <p> <code>ACKNOWLEDGED</code> - When the alarm is in the <code>ACKNOWLEDGED</code> state, the alarm was invoked and you acknowledged the alarm.</p> </li> <li> <p> <code>SNOOZE_DISABLED</code> - When the alarm is in the <code>SNOOZE_DISABLED</code> state, the alarm is disabled for a specified period of time. After the snooze time, the alarm automatically changes to the <code>NORMAL</code> state. </p> </li> <li> <p> <code>LATCHED</code> - When the alarm is in the <code>LATCHED</code> state, the alarm was invoked. However, the data that the alarm is currently evaluating is within the specified range. To change the alarm to the <code>NORMAL</code> state, you must acknowledge the alarm.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ruleEvaluation: z
      .intersection(
        RuleEvaluationSchema,
        z.any().meta({ description: 'Information needed to evaluate data.' }),
      )
      .exactOptional(),
    customerAction: z
      .intersection(
        CustomerActionSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the action that you can take to respond to the alarm.',
          }),
      )
      .exactOptional(),
    systemEvent: z
      .intersection(
        SystemEventSchema,
        z.any().meta({ description: 'Contains information about alarm state changes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the current state of the alarm.' })
  .meta({ ref: 'AlarmState' })

export type AlarmState = z.infer<typeof AlarmStateSchema>

export const SeveritySchema = z.int().min(0).max(2147483647).meta({ ref: 'Severity' })

export type Severity = z.infer<typeof SeveritySchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AlarmSchema = z
  .object({
    alarmModelName: z
      .intersection(
        AlarmModelNameSchema,
        z.any().meta({ description: 'The name of the alarm model.' }),
      )
      .exactOptional(),
    alarmModelVersion: z
      .intersection(
        AlarmModelVersionSchema,
        z.any().meta({ description: 'The version of the alarm model.' }),
      )
      .exactOptional(),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    alarmState: z
      .intersection(
        AlarmStateSchema,
        z.any().meta({ description: 'Contains information about the current state of the alarm.' }),
      )
      .exactOptional(),
    severity: z
      .intersection(
        SeveritySchema,
        z
          .any()
          .meta({
            description: 'A non-negative integer that reflects the severity level of the alarm.',
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the alarm was created, in the Unix epoch format.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time the alarm was last updated, in the Unix epoch format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an alarm.' })
  .meta({ ref: 'Alarm' })

export type Alarm = z.infer<typeof AlarmSchema>

export const DescribeAlarmResponseSchema = z
  .object({
    alarm: z
      .intersection(
        AlarmSchema,
        z.any().meta({ description: 'Contains information about an alarm.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAlarmResponse' })

export type DescribeAlarmResponse = z.infer<typeof DescribeAlarmResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DetectorModelVersionSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ ref: 'DetectorModelVersion' })

export type DetectorModelVersion = z.infer<typeof DetectorModelVersionSchema>

export const VariableSchema = z
  .object({
    name: z.intersection(
      VariableNameSchema,
      z.any().meta({ description: 'The name of the variable.' }),
    ),
    value: z.intersection(
      VariableValueSchema,
      z.any().meta({ description: 'The current value of the variable.' }),
    ),
  })
  .meta({ description: 'The current state of the variable.' })
  .meta({ ref: 'Variable' })

export type Variable = z.infer<typeof VariableSchema>

export const VariablesSchema = z.array(VariableSchema).meta({ ref: 'Variables' })

export type Variables = z.infer<typeof VariablesSchema>

export const TimerSchema = z
  .object({
    name: z.intersection(TimerNameSchema, z.any().meta({ description: 'The name of the timer.' })),
    timestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The expiration time for the timer.' }),
    ),
  })
  .meta({ description: 'The current state of a timer.' })
  .meta({ ref: 'Timer' })

export type Timer = z.infer<typeof TimerSchema>

export const TimersSchema = z.array(TimerSchema).meta({ ref: 'Timers' })

export type Timers = z.infer<typeof TimersSchema>

export const DetectorStateSchema = z
  .object({
    stateName: z.intersection(
      StateNameSchema,
      z.any().meta({ description: 'The name of the state.' }),
    ),
    variables: z.intersection(
      VariablesSchema,
      z.any().meta({ description: "The current values of the detector's variables." }),
    ),
    timers: z.intersection(
      TimersSchema,
      z.any().meta({ description: "The current state of the detector's timers." }),
    ),
  })
  .meta({ description: 'Information about the current state of the detector instance.' })
  .meta({ ref: 'DetectorState' })

export type DetectorState = z.infer<typeof DetectorStateSchema>

export const DetectorSchema = z
  .object({
    detectorModelName: z
      .intersection(
        DetectorModelNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the detector model that created this detector (instance).',
          }),
      )
      .exactOptional(),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key (identifying the device or system) that caused the creation of this detector (instance).',
          }),
      )
      .exactOptional(),
    detectorModelVersion: z
      .intersection(
        DetectorModelVersionSchema,
        z
          .any()
          .meta({
            description: 'The version of the detector model that created this detector (instance).',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        DetectorStateSchema,
        z.any().meta({ description: 'The current state of the detector (instance).' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector (instance) was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector (instance) was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the detector (instance).' })
  .meta({ ref: 'Detector' })

export type Detector = z.infer<typeof DetectorSchema>

export const DescribeDetectorResponseSchema = z
  .object({
    detector: z
      .intersection(
        DetectorSchema,
        z.any().meta({ description: 'Information about the detector (instance).' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDetectorResponse' })

export type DescribeDetectorResponse = z.infer<typeof DescribeDetectorResponseSchema>

export const AlarmSummarySchema = z
  .object({
    alarmModelName: z
      .intersection(
        AlarmModelNameSchema,
        z.any().meta({ description: 'The name of the alarm model.' }),
      )
      .exactOptional(),
    alarmModelVersion: z
      .intersection(
        AlarmModelVersionSchema,
        z.any().meta({ description: 'The version of the alarm model.' }),
      )
      .exactOptional(),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key used as a filter to select only the alarms associated with the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_CreateAlarmModel.html#iotevents-CreateAlarmModel-request-key">key</a>.',
          }),
      )
      .exactOptional(),
    stateName: z
      .intersection(
        AlarmStateNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the alarm state. The state name can be one of the following values:</p> <ul> <li> <p> <code>DISABLED</code> - When the alarm is in the <code>DISABLED</code> state, it isn't ready to evaluate data. To enable the alarm, you must change the alarm to the <code>NORMAL</code> state.</p> </li> <li> <p> <code>NORMAL</code> - When the alarm is in the <code>NORMAL</code> state, it's ready to evaluate data.</p> </li> <li> <p> <code>ACTIVE</code> - If the alarm is in the <code>ACTIVE</code> state, the alarm is invoked.</p> </li> <li> <p> <code>ACKNOWLEDGED</code> - When the alarm is in the <code>ACKNOWLEDGED</code> state, the alarm was invoked and you acknowledged the alarm.</p> </li> <li> <p> <code>SNOOZE_DISABLED</code> - When the alarm is in the <code>SNOOZE_DISABLED</code> state, the alarm is disabled for a specified period of time. After the snooze time, the alarm automatically changes to the <code>NORMAL</code> state. </p> </li> <li> <p> <code>LATCHED</code> - When the alarm is in the <code>LATCHED</code> state, the alarm was invoked. However, the data that the alarm is currently evaluating is within the specified range. To change the alarm to the <code>NORMAL</code> state, you must acknowledge the alarm.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the alarm was created, in the Unix epoch format.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time the alarm was last updated, in the Unix epoch format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a summary of an alarm.' })
  .meta({ ref: 'AlarmSummary' })

export type AlarmSummary = z.infer<typeof AlarmSummarySchema>

export const AlarmSummariesSchema = z.array(AlarmSummarySchema).meta({ ref: 'AlarmSummaries' })

export type AlarmSummaries = z.infer<typeof AlarmSummariesSchema>

export const NextTokenSchema = z.string().meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListAlarmsResponseSchema = z
  .object({
    alarmSummaries: z
      .intersection(
        AlarmSummariesSchema,
        z.any().meta({ description: 'A list that summarizes each alarm.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAlarmsResponse' })

export type ListAlarmsResponse = z.infer<typeof ListAlarmsResponseSchema>

export const DetectorStateSummarySchema = z
  .object({
    stateName: z
      .intersection(StateNameSchema, z.any().meta({ description: 'The name of the state.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the detector state.' })
  .meta({ ref: 'DetectorStateSummary' })

export type DetectorStateSummary = z.infer<typeof DetectorStateSummarySchema>

export const DetectorSummarySchema = z
  .object({
    detectorModelName: z
      .intersection(
        DetectorModelNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the detector model that created this detector (instance).',
          }),
      )
      .exactOptional(),
    keyValue: z
      .intersection(
        KeyValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the key (identifying the device or system) that caused the creation of this detector (instance).',
          }),
      )
      .exactOptional(),
    detectorModelVersion: z
      .intersection(
        DetectorModelVersionSchema,
        z
          .any()
          .meta({
            description: 'The version of the detector model that created this detector (instance).',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        DetectorStateSummarySchema,
        z.any().meta({ description: 'The current state of the detector (instance).' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector (instance) was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the detector (instance) was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the detector (instance).' })
  .meta({ ref: 'DetectorSummary' })

export type DetectorSummary = z.infer<typeof DetectorSummarySchema>

export const DetectorSummariesSchema = z
  .array(DetectorSummarySchema)
  .meta({ ref: 'DetectorSummaries' })

export type DetectorSummaries = z.infer<typeof DetectorSummariesSchema>

export const ListDetectorsResponseSchema = z
  .object({
    detectorSummaries: z
      .intersection(
        DetectorSummariesSchema,
        z
          .any()
          .meta({ description: 'A list of summary information about the detectors (instances).' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that you can use to return the next set of results, or <code>null</code> if there are no more results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDetectorsResponse' })

export type ListDetectorsResponse = z.infer<typeof ListDetectorsResponseSchema>

export const AcknowledgeAlarmActionRequestsSchema = z
  .array(AcknowledgeAlarmActionRequestSchema)
  .min(1)
  .meta({ ref: 'AcknowledgeAlarmActionRequests' })

export type AcknowledgeAlarmActionRequests = z.infer<typeof AcknowledgeAlarmActionRequestsSchema>

export const BatchAcknowledgeAlarmRequestSchema = z
  .object({
    acknowledgeActionRequests: z.intersection(
      AcknowledgeAlarmActionRequestsSchema,
      z
        .any()
        .meta({
          description:
            'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
        }),
    ),
  })
  .meta({ ref: 'BatchAcknowledgeAlarmRequest' })

export type BatchAcknowledgeAlarmRequest = z.infer<typeof BatchAcknowledgeAlarmRequestSchema>

export const DeleteDetectorRequestsSchema = z
  .array(DeleteDetectorRequestSchema)
  .min(1)
  .meta({ ref: 'DeleteDetectorRequests' })

export type DeleteDetectorRequests = z.infer<typeof DeleteDetectorRequestsSchema>

export const BatchDeleteDetectorRequestSchema = z
  .object({
    detectors: z.intersection(
      DeleteDetectorRequestsSchema,
      z.any().meta({ description: 'The list of one or more detectors to be deleted.' }),
    ),
  })
  .meta({ ref: 'BatchDeleteDetectorRequest' })

export type BatchDeleteDetectorRequest = z.infer<typeof BatchDeleteDetectorRequestSchema>

export const DisableAlarmActionRequestsSchema = z
  .array(DisableAlarmActionRequestSchema)
  .min(1)
  .meta({ ref: 'DisableAlarmActionRequests' })

export type DisableAlarmActionRequests = z.infer<typeof DisableAlarmActionRequestsSchema>

export const BatchDisableAlarmRequestSchema = z
  .object({
    disableActionRequests: z.intersection(
      DisableAlarmActionRequestsSchema,
      z
        .any()
        .meta({
          description:
            'The list of disable action requests. You can specify up to 10 requests per operation.',
        }),
    ),
  })
  .meta({ ref: 'BatchDisableAlarmRequest' })

export type BatchDisableAlarmRequest = z.infer<typeof BatchDisableAlarmRequestSchema>

export const EnableAlarmActionRequestsSchema = z
  .array(EnableAlarmActionRequestSchema)
  .min(1)
  .meta({ ref: 'EnableAlarmActionRequests' })

export type EnableAlarmActionRequests = z.infer<typeof EnableAlarmActionRequestsSchema>

export const BatchEnableAlarmRequestSchema = z
  .object({
    enableActionRequests: z.intersection(
      EnableAlarmActionRequestsSchema,
      z
        .any()
        .meta({
          description:
            'The list of enable action requests. You can specify up to 10 requests per operation.',
        }),
    ),
  })
  .meta({ ref: 'BatchEnableAlarmRequest' })

export type BatchEnableAlarmRequest = z.infer<typeof BatchEnableAlarmRequestSchema>

export const MessagesSchema = z.array(MessageSchema).min(1).meta({ ref: 'Messages' })

export type Messages = z.infer<typeof MessagesSchema>

export const BatchPutMessageRequestSchema = z
  .object({
    messages: z.intersection(
      MessagesSchema,
      z
        .any()
        .meta({
          description:
            'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
        }),
    ),
  })
  .meta({ ref: 'BatchPutMessageRequest' })

export type BatchPutMessageRequest = z.infer<typeof BatchPutMessageRequestSchema>

export const ResetAlarmActionRequestsSchema = z
  .array(ResetAlarmActionRequestSchema)
  .min(1)
  .meta({ ref: 'ResetAlarmActionRequests' })

export type ResetAlarmActionRequests = z.infer<typeof ResetAlarmActionRequestsSchema>

export const BatchResetAlarmRequestSchema = z
  .object({
    resetActionRequests: z.intersection(
      ResetAlarmActionRequestsSchema,
      z
        .any()
        .meta({
          description:
            'The list of reset action requests. You can specify up to 10 requests per operation.',
        }),
    ),
  })
  .meta({ ref: 'BatchResetAlarmRequest' })

export type BatchResetAlarmRequest = z.infer<typeof BatchResetAlarmRequestSchema>

export const SnoozeAlarmActionRequestsSchema = z
  .array(SnoozeAlarmActionRequestSchema)
  .min(1)
  .meta({ ref: 'SnoozeAlarmActionRequests' })

export type SnoozeAlarmActionRequests = z.infer<typeof SnoozeAlarmActionRequestsSchema>

export const BatchSnoozeAlarmRequestSchema = z
  .object({
    snoozeActionRequests: z.intersection(
      SnoozeAlarmActionRequestsSchema,
      z
        .any()
        .meta({
          description:
            'The list of snooze action requests. You can specify up to 10 requests per operation.',
        }),
    ),
  })
  .meta({ ref: 'BatchSnoozeAlarmRequest' })

export type BatchSnoozeAlarmRequest = z.infer<typeof BatchSnoozeAlarmRequestSchema>

export const UpdateDetectorRequestsSchema = z
  .array(UpdateDetectorRequestSchema)
  .min(1)
  .meta({ ref: 'UpdateDetectorRequests' })

export type UpdateDetectorRequests = z.infer<typeof UpdateDetectorRequestsSchema>

export const BatchUpdateDetectorRequestSchema = z
  .object({
    detectors: z.intersection(
      UpdateDetectorRequestsSchema,
      z
        .any()
        .meta({
          description:
            'The list of detectors (instances) to update, along with the values to update.',
        }),
    ),
  })
  .meta({ ref: 'BatchUpdateDetectorRequest' })

export type BatchUpdateDetectorRequest = z.infer<typeof BatchUpdateDetectorRequestSchema>

export const DescribeAlarmRequestSchema = z.object({}).meta({ ref: 'DescribeAlarmRequest' })

export type DescribeAlarmRequest = z.infer<typeof DescribeAlarmRequestSchema>

export const DescribeDetectorRequestSchema = z.object({}).meta({ ref: 'DescribeDetectorRequest' })

export type DescribeDetectorRequest = z.infer<typeof DescribeDetectorRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(250).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAlarmsRequestSchema = z.object({}).meta({ ref: 'ListAlarmsRequest' })

export type ListAlarmsRequest = z.infer<typeof ListAlarmsRequestSchema>

export const ListDetectorsRequestSchema = z.object({}).meta({ ref: 'ListDetectorsRequest' })

export type ListDetectorsRequest = z.infer<typeof ListDetectorsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
