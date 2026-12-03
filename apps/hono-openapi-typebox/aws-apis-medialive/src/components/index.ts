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

export const AcceptInputDeviceTransferResponseSchema = Type.Object(
  {},
  {
    ref: 'AcceptInputDeviceTransferResponse',
    description: 'Placeholder documentation for AcceptInputDeviceTransferResponse',
  },
)

export type AcceptInputDeviceTransferResponse = Static<
  typeof AcceptInputDeviceTransferResponseSchema
>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const UnprocessableEntityExceptionSchema = Type.Any({ ref: 'UnprocessableEntityException' })

export type UnprocessableEntityException = Static<typeof UnprocessableEntityExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const BadGatewayExceptionSchema = Type.Any({ ref: 'BadGatewayException' })

export type BadGatewayException = Static<typeof BadGatewayExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const GatewayTimeoutExceptionSchema = Type.Any({ ref: 'GatewayTimeoutException' })

export type GatewayTimeoutException = Static<typeof GatewayTimeoutExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const StringSchema = Type.String({
  ref: '__string',
  description: 'Placeholder documentation for __string',
})

export type String = Static<typeof StringSchema>

export const BatchFailedResultModelSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'ARN of the resource' })]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Error code for the failed operation' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'ID of the resource' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Error message for the failed operation' }),
      ]),
    ),
  },
  { ref: 'BatchFailedResultModel', description: 'Details from a failed operation' },
)

export type BatchFailedResultModel = Static<typeof BatchFailedResultModelSchema>

export const ListOfBatchFailedResultModelSchema = Type.Array(BatchFailedResultModelSchema, {
  ref: '__listOfBatchFailedResultModel',
  description: 'Placeholder documentation for __listOfBatchFailedResultModel',
})

export type ListOfBatchFailedResultModel = Static<typeof ListOfBatchFailedResultModelSchema>

export const BatchSuccessfulResultModelSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'ARN of the resource' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'ID of the resource' })]),
    ),
    State: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Current state of the resource' })]),
    ),
  },
  { ref: 'BatchSuccessfulResultModel', description: 'Details from a successful operation' },
)

export type BatchSuccessfulResultModel = Static<typeof BatchSuccessfulResultModelSchema>

export const ListOfBatchSuccessfulResultModelSchema = Type.Array(BatchSuccessfulResultModelSchema, {
  ref: '__listOfBatchSuccessfulResultModel',
  description: 'Placeholder documentation for __listOfBatchSuccessfulResultModel',
})

export type ListOfBatchSuccessfulResultModel = Static<typeof ListOfBatchSuccessfulResultModelSchema>

export const BatchDeleteResponseSchema = Type.Object(
  {
    Failed: Type.Optional(
      Type.Intersect([
        ListOfBatchFailedResultModelSchema,
        Type.Any({ description: 'List of failed operations' }),
      ]),
    ),
    Successful: Type.Optional(
      Type.Intersect([
        ListOfBatchSuccessfulResultModelSchema,
        Type.Any({ description: 'List of successful operations' }),
      ]),
    ),
  },
  { ref: 'BatchDeleteResponse', description: 'Placeholder documentation for BatchDeleteResponse' },
)

export type BatchDeleteResponse = Static<typeof BatchDeleteResponseSchema>

export const BatchStartResponseSchema = Type.Object(
  {
    Failed: Type.Optional(
      Type.Intersect([
        ListOfBatchFailedResultModelSchema,
        Type.Any({ description: 'List of failed operations' }),
      ]),
    ),
    Successful: Type.Optional(
      Type.Intersect([
        ListOfBatchSuccessfulResultModelSchema,
        Type.Any({ description: 'List of successful operations' }),
      ]),
    ),
  },
  { ref: 'BatchStartResponse', description: 'Placeholder documentation for BatchStartResponse' },
)

export type BatchStartResponse = Static<typeof BatchStartResponseSchema>

export const BatchStopResponseSchema = Type.Object(
  {
    Failed: Type.Optional(
      Type.Intersect([
        ListOfBatchFailedResultModelSchema,
        Type.Any({ description: 'List of failed operations' }),
      ]),
    ),
    Successful: Type.Optional(
      Type.Intersect([
        ListOfBatchSuccessfulResultModelSchema,
        Type.Any({ description: 'List of successful operations' }),
      ]),
    ),
  },
  { ref: 'BatchStopResponse', description: 'Placeholder documentation for BatchStopResponse' },
)

export type BatchStopResponse = Static<typeof BatchStopResponseSchema>

export const HlsId3SegmentTaggingScheduleActionSettingsSchema = Type.Object(
  {
    Tag: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'ID3 tag to insert into each segment. Supports special keyword identifiers to substitute in segment-related values.\\nSupported keyword identifiers: https://docs.aws.amazon.com/medialive/latest/ug/variable-data-identifiers.html',
        }),
      ]),
    ),
    Id3: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Base64 string formatted according to the ID3 specification: http://id3.org/id3v2.4.0-structure',
        }),
      ]),
    ),
  },
  {
    ref: 'HlsId3SegmentTaggingScheduleActionSettings',
    description: 'Settings for the action to insert a user-defined ID3 tag in each HLS segment',
  },
)

export type HlsId3SegmentTaggingScheduleActionSettings = Static<
  typeof HlsId3SegmentTaggingScheduleActionSettingsSchema
>

export const HlsTimedMetadataScheduleActionSettingsSchema = Type.Object(
  {
    Id3: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Base64 string formatted according to the ID3 specification: http://id3.org/id3v2.4.0-structure',
      }),
    ]),
  },
  {
    ref: 'HlsTimedMetadataScheduleActionSettings',
    description: 'Settings for the action to emit HLS metadata',
  },
)

export type HlsTimedMetadataScheduleActionSettings = Static<
  typeof HlsTimedMetadataScheduleActionSettingsSchema
>

export const InputTimecodeSourceSchema = Type.Union(
  [Type.Literal('ZEROBASED'), Type.Literal('EMBEDDED')],
  { ref: 'InputTimecodeSource', description: 'Documentation update needed' },
)

export type InputTimecodeSource = Static<typeof InputTimecodeSourceSchema>

export const StartTimecodeSchema = Type.Object(
  {
    Timecode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The timecode for the frame where you want to start the clip. Optional; if not specified, the clip starts at first frame in the file. Enter the timecode as HH:MM:SS:FF or HH:MM:SS;FF.',
        }),
      ]),
    ),
  },
  { ref: 'StartTimecode', description: 'Settings to identify the start of the clip.' },
)

export type StartTimecode = Static<typeof StartTimecodeSchema>

export const LastFrameClippingBehaviorSchema = Type.Union(
  [Type.Literal('EXCLUDE_LAST_FRAME'), Type.Literal('INCLUDE_LAST_FRAME')],
  {
    ref: 'LastFrameClippingBehavior',
    description:
      'If you specify a StopTimecode in an input (in order to clip the file), you can specify if you want the clip to exclude (the default) or include the frame specified by the timecode.',
  },
)

export type LastFrameClippingBehavior = Static<typeof LastFrameClippingBehaviorSchema>

export const StopTimecodeSchema = Type.Object(
  {
    LastFrameClippingBehavior: Type.Optional(
      Type.Intersect([
        LastFrameClippingBehaviorSchema,
        Type.Any({
          description:
            'If you specify a StopTimecode in an input (in order to clip the file), you can specify if you want the clip to exclude (the default) or include the frame specified by the timecode.',
        }),
      ]),
    ),
    Timecode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The timecode for the frame where you want to stop the clip. Optional; if not specified, the clip continues to the end of the file. Enter the timecode as HH:MM:SS:FF or HH:MM:SS;FF.',
        }),
      ]),
    ),
  },
  { ref: 'StopTimecode', description: 'Settings to identify the end of the clip.' },
)

export type StopTimecode = Static<typeof StopTimecodeSchema>

export const InputClippingSettingsSchema = Type.Object(
  {
    InputTimecodeSource: Type.Intersect([
      InputTimecodeSourceSchema,
      Type.Any({ description: 'The source of the timecodes in the source being clipped.' }),
    ]),
    StartTimecode: Type.Optional(
      Type.Intersect([
        StartTimecodeSchema,
        Type.Any({ description: 'Settings to identify the start of the clip.' }),
      ]),
    ),
    StopTimecode: Type.Optional(
      Type.Intersect([
        StopTimecodeSchema,
        Type.Any({ description: 'Settings to identify the end of the clip.' }),
      ]),
    ),
  },
  {
    ref: 'InputClippingSettings',
    description:
      'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
  },
)

export type InputClippingSettings = Static<typeof InputClippingSettingsSchema>

export const ListOfStringSchema = Type.Array(StringSchema, {
  ref: '__listOf__string',
  description: 'Placeholder documentation for __listOf__string',
})

export type ListOfString = Static<typeof ListOfStringSchema>

export const InputPrepareScheduleActionSettingsSchema = Type.Object(
  {
    InputAttachmentNameReference: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the input attachment that should be prepared by this action. If no name is provided, the action will stop the most recent prepare (if any) when activated.',
        }),
      ]),
    ),
    InputClippingSettings: Type.Optional(
      Type.Intersect([
        InputClippingSettingsSchema,
        Type.Any({
          description:
            'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
        }),
      ]),
    ),
    UrlPath: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The value for the variable portion of the URL for the dynamic input, for this instance of the input. Each time you use the same dynamic input in an input switch action, you can provide a different value, in order to connect the input to a different content source.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputPrepareScheduleActionSettings',
    description: 'Action to prepare an input for a future immediate input switch.',
  },
)

export type InputPrepareScheduleActionSettings = Static<
  typeof InputPrepareScheduleActionSettingsSchema
>

export const InputSwitchScheduleActionSettingsSchema = Type.Object(
  {
    InputAttachmentNameReference: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the input attachment (not the name of the input!) to switch to. The name is specified in the channel configuration.',
      }),
    ]),
    InputClippingSettings: Type.Optional(
      Type.Intersect([
        InputClippingSettingsSchema,
        Type.Any({
          description:
            'Settings to let you create a clip of the file input, in order to set up the input to ingest only a portion of the file.',
        }),
      ]),
    ),
    UrlPath: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The value for the variable portion of the URL for the dynamic input, for this instance of the input. Each time you use the same dynamic input in an input switch action, you can provide a different value, in order to connect the input to a different content source.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputSwitchScheduleActionSettings',
    description:
      'Settings for the "switch input" action: to switch from ingesting one input to ingesting another input.',
  },
)

export type InputSwitchScheduleActionSettings = Static<
  typeof InputSwitchScheduleActionSettingsSchema
>

export const LongMin0Max86400000Schema = Type.Integer({
  ref: '__longMin0Max86400000',
  minimum: 0,
  maximum: 86400000,
  description: 'Placeholder documentation for __longMin0Max86400000',
})

export type LongMin0Max86400000 = Static<typeof LongMin0Max86400000Schema>

export const MotionGraphicsActivateScheduleActionSettingsSchema = Type.Object(
  {
    Duration: Type.Optional(
      Type.Intersect([
        LongMin0Max86400000Schema,
        Type.Any({
          description:
            'Duration (in milliseconds) that motion graphics should render on to the video stream. Leaving out this property or setting to 0 will result in rendering continuing until a deactivate action is processed.',
        }),
      ]),
    ),
    PasswordParam: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Key used to extract the password from EC2 Parameter store' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'URI of the HTML5 content to be rendered into the live stream.' }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Documentation update needed' })]),
    ),
  },
  {
    ref: 'MotionGraphicsActivateScheduleActionSettings',
    description: 'Settings to specify the rendering of motion graphics into the video stream.',
  },
)

export type MotionGraphicsActivateScheduleActionSettings = Static<
  typeof MotionGraphicsActivateScheduleActionSettingsSchema
>

export const MotionGraphicsDeactivateScheduleActionSettingsSchema = Type.Object(
  {},
  {
    ref: 'MotionGraphicsDeactivateScheduleActionSettings',
    description:
      'Settings to specify the ending of rendering motion graphics into the video stream.',
  },
)

export type MotionGraphicsDeactivateScheduleActionSettings = Static<
  typeof MotionGraphicsDeactivateScheduleActionSettingsSchema
>

export const PipelineIdSchema = Type.Union(
  [Type.Literal('PIPELINE_0'), Type.Literal('PIPELINE_1')],
  { ref: 'PipelineId', description: 'Pipeline ID' },
)

export type PipelineId = Static<typeof PipelineIdSchema>

export const PipelinePauseStateSettingsSchema = Type.Object(
  {
    PipelineId: Type.Intersect([
      PipelineIdSchema,
      Type.Any({ description: 'Pipeline ID to pause ("PIPELINE_0" or "PIPELINE_1").' }),
    ]),
  },
  { ref: 'PipelinePauseStateSettings', description: 'Settings for pausing a pipeline.' },
)

export type PipelinePauseStateSettings = Static<typeof PipelinePauseStateSettingsSchema>

export const ListOfPipelinePauseStateSettingsSchema = Type.Array(PipelinePauseStateSettingsSchema, {
  ref: '__listOfPipelinePauseStateSettings',
  description: 'Placeholder documentation for __listOfPipelinePauseStateSettings',
})

export type ListOfPipelinePauseStateSettings = Static<typeof ListOfPipelinePauseStateSettingsSchema>

export const PauseStateScheduleActionSettingsSchema = Type.Object(
  {
    Pipelines: Type.Optional(Type.Intersect([ListOfPipelinePauseStateSettingsSchema, Type.Any()])),
  },
  {
    ref: 'PauseStateScheduleActionSettings',
    description: 'Settings for the action to set pause state of a channel.',
  },
)

export type PauseStateScheduleActionSettings = Static<typeof PauseStateScheduleActionSettingsSchema>

export const Scte35InputModeSchema = Type.Union(
  [Type.Literal('FIXED'), Type.Literal('FOLLOW_ACTIVE')],
  {
    ref: 'Scte35InputMode',
    description: 'Whether the SCTE-35 input should be the active input or a fixed input.',
  },
)

export type Scte35InputMode = Static<typeof Scte35InputModeSchema>

export const Scte35InputScheduleActionSettingsSchema = Type.Object(
  {
    InputAttachmentNameReference: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'In fixed mode, enter the name of the input attachment that you want to use as a SCTE-35 input. (Don\'t enter the ID of the input.)"',
        }),
      ]),
    ),
    Mode: Type.Intersect([
      Scte35InputModeSchema,
      Type.Any({
        description: 'Whether the SCTE-35 input should be the active input or a fixed input.',
      }),
    ]),
  },
  { ref: 'Scte35InputScheduleActionSettings', description: 'Scte35Input Schedule Action Settings' },
)

export type Scte35InputScheduleActionSettings = Static<
  typeof Scte35InputScheduleActionSettingsSchema
>

export const LongMin0Max4294967295Schema = Type.Integer({
  ref: '__longMin0Max4294967295',
  minimum: 0,
  maximum: 4294967295,
  description: 'Placeholder documentation for __longMin0Max4294967295',
})

export type LongMin0Max4294967295 = Static<typeof LongMin0Max4294967295Schema>

export const Scte35ReturnToNetworkScheduleActionSettingsSchema = Type.Object(
  {
    SpliceEventId: Type.Intersect([
      LongMin0Max4294967295Schema,
      Type.Any({
        description: 'The splice_event_id for the SCTE-35 splice_insert, as defined in SCTE-35.',
      }),
    ]),
  },
  {
    ref: 'Scte35ReturnToNetworkScheduleActionSettings',
    description: 'Settings for a SCTE-35 return_to_network message.',
  },
)

export type Scte35ReturnToNetworkScheduleActionSettings = Static<
  typeof Scte35ReturnToNetworkScheduleActionSettingsSchema
>

export const LongMin0Max8589934591Schema = Type.Integer({
  ref: '__longMin0Max8589934591',
  minimum: 0,
  maximum: 8589934591,
  description: 'Placeholder documentation for __longMin0Max8589934591',
})

export type LongMin0Max8589934591 = Static<typeof LongMin0Max8589934591Schema>

export const Scte35SpliceInsertScheduleActionSettingsSchema = Type.Object(
  {
    Duration: Type.Optional(
      Type.Intersect([
        LongMin0Max8589934591Schema,
        Type.Any({
          description:
            'Optional, the duration for the splice_insert, in 90 KHz ticks. To convert seconds to ticks, multiple the seconds by 90,000. If you enter a duration, there is an expectation that the downstream system can read the duration and cue in at that time. If you do not enter a duration, the splice_insert will continue indefinitely and there is an expectation that you will enter a return_to_network to end the splice_insert at the appropriate time.',
        }),
      ]),
    ),
    SpliceEventId: Type.Intersect([
      LongMin0Max4294967295Schema,
      Type.Any({
        description: 'The splice_event_id for the SCTE-35 splice_insert, as defined in SCTE-35.',
      }),
    ]),
  },
  {
    ref: 'Scte35SpliceInsertScheduleActionSettings',
    description: 'Settings for a SCTE-35 splice_insert message.',
  },
)

export type Scte35SpliceInsertScheduleActionSettings = Static<
  typeof Scte35SpliceInsertScheduleActionSettingsSchema
>

export const Scte35ArchiveAllowedFlagSchema = Type.Union(
  [Type.Literal('ARCHIVE_NOT_ALLOWED'), Type.Literal('ARCHIVE_ALLOWED')],
  {
    ref: 'Scte35ArchiveAllowedFlag',
    description:
      'Corresponds to the archive_allowed parameter. A value of ARCHIVE_NOT_ALLOWED corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
  },
)

export type Scte35ArchiveAllowedFlag = Static<typeof Scte35ArchiveAllowedFlagSchema>

export const Scte35DeviceRestrictionsSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('RESTRICT_GROUP0'),
    Type.Literal('RESTRICT_GROUP1'),
    Type.Literal('RESTRICT_GROUP2'),
  ],
  {
    ref: 'Scte35DeviceRestrictions',
    description:
      'Corresponds to the device_restrictions parameter in a segmentation_descriptor. If you include one of the "restriction" flags then you must include all four of them.',
  },
)

export type Scte35DeviceRestrictions = Static<typeof Scte35DeviceRestrictionsSchema>

export const Scte35NoRegionalBlackoutFlagSchema = Type.Union(
  [Type.Literal('REGIONAL_BLACKOUT'), Type.Literal('NO_REGIONAL_BLACKOUT')],
  {
    ref: 'Scte35NoRegionalBlackoutFlag',
    description:
      'Corresponds to the no_regional_blackout_flag parameter. A value of REGIONAL_BLACKOUT corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
  },
)

export type Scte35NoRegionalBlackoutFlag = Static<typeof Scte35NoRegionalBlackoutFlagSchema>

export const Scte35WebDeliveryAllowedFlagSchema = Type.Union(
  [Type.Literal('WEB_DELIVERY_NOT_ALLOWED'), Type.Literal('WEB_DELIVERY_ALLOWED')],
  {
    ref: 'Scte35WebDeliveryAllowedFlag',
    description:
      'Corresponds to the web_delivery_allowed_flag parameter. A value of WEB_DELIVERY_NOT_ALLOWED corresponds to 0 (false) in the SCTE-35 specification. If you include one of the "restriction" flags then you must include all four of them.',
  },
)

export type Scte35WebDeliveryAllowedFlag = Static<typeof Scte35WebDeliveryAllowedFlagSchema>

export const Scte35DeliveryRestrictionsSchema = Type.Object(
  {
    ArchiveAllowedFlag: Type.Intersect([
      Scte35ArchiveAllowedFlagSchema,
      Type.Any({ description: 'Corresponds to SCTE-35 archive_allowed_flag.' }),
    ]),
    DeviceRestrictions: Type.Intersect([
      Scte35DeviceRestrictionsSchema,
      Type.Any({ description: 'Corresponds to SCTE-35 device_restrictions parameter.' }),
    ]),
    NoRegionalBlackoutFlag: Type.Intersect([
      Scte35NoRegionalBlackoutFlagSchema,
      Type.Any({ description: 'Corresponds to SCTE-35 no_regional_blackout_flag parameter.' }),
    ]),
    WebDeliveryAllowedFlag: Type.Intersect([
      Scte35WebDeliveryAllowedFlagSchema,
      Type.Any({ description: 'Corresponds to SCTE-35 web_delivery_allowed_flag parameter.' }),
    ]),
  },
  {
    ref: 'Scte35DeliveryRestrictions',
    description:
      'Corresponds to SCTE-35 delivery_not_restricted_flag parameter. To declare delivery restrictions, include this element and its four "restriction" flags. To declare that there are no restrictions, omit this element.',
  },
)

export type Scte35DeliveryRestrictions = Static<typeof Scte35DeliveryRestrictionsSchema>

export const IntegerMin0Max255Schema = Type.Integer({
  ref: '__integerMin0Max255',
  minimum: 0,
  maximum: 255,
  description: 'Placeholder documentation for __integerMin0Max255',
})

export type IntegerMin0Max255 = Static<typeof IntegerMin0Max255Schema>

export const Scte35SegmentationCancelIndicatorSchema = Type.Union(
  [Type.Literal('SEGMENTATION_EVENT_NOT_CANCELED'), Type.Literal('SEGMENTATION_EVENT_CANCELED')],
  {
    ref: 'Scte35SegmentationCancelIndicator',
    description:
      'Corresponds to SCTE-35 segmentation_event_cancel_indicator. SEGMENTATION_EVENT_NOT_CANCELED corresponds to 0 in the SCTE-35 specification and indicates that this is an insertion request. SEGMENTATION_EVENT_CANCELED corresponds to 1 in the SCTE-35 specification and indicates that this is a cancelation request, in which case complete this field and the existing event ID to cancel.',
  },
)

export type Scte35SegmentationCancelIndicator = Static<
  typeof Scte35SegmentationCancelIndicatorSchema
>

export const LongMin0Max1099511627775Schema = Type.Integer({
  ref: '__longMin0Max1099511627775',
  minimum: 0,
  maximum: 1099511627775,
  description: 'Placeholder documentation for __longMin0Max1099511627775',
})

export type LongMin0Max1099511627775 = Static<typeof LongMin0Max1099511627775Schema>

export const Scte35SegmentationDescriptorSchema = Type.Object(
  {
    DeliveryRestrictions: Type.Optional(
      Type.Intersect([
        Scte35DeliveryRestrictionsSchema,
        Type.Any({ description: 'Holds the four SCTE-35 delivery restriction parameters.' }),
      ]),
    ),
    SegmentNum: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Corresponds to SCTE-35 segment_num. A value that is valid for the specified segmentation_type_id.',
        }),
      ]),
    ),
    SegmentationCancelIndicator: Type.Intersect([
      Scte35SegmentationCancelIndicatorSchema,
      Type.Any({ description: 'Corresponds to SCTE-35 segmentation_event_cancel_indicator.' }),
    ]),
    SegmentationDuration: Type.Optional(
      Type.Intersect([
        LongMin0Max1099511627775Schema,
        Type.Any({
          description:
            'Corresponds to SCTE-35 segmentation_duration. Optional. The duration for the time_signal, in 90 KHz ticks. To convert seconds to ticks, multiple the seconds by 90,000. Enter time in 90 KHz clock ticks. If you do not enter a duration, the time_signal will continue until you insert a cancellation message.',
        }),
      ]),
    ),
    SegmentationEventId: Type.Intersect([
      LongMin0Max4294967295Schema,
      Type.Any({ description: 'Corresponds to SCTE-35 segmentation_event_id. ' }),
    ]),
    SegmentationTypeId: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Corresponds to SCTE-35 segmentation_type_id. One of the segmentation_type_id values listed in the SCTE-35 specification. On the console, enter the ID in decimal (for example, "52"). In the CLI, API, or an SDK, enter the ID in hex (for example, "0x34") or decimal (for example, "52").',
        }),
      ]),
    ),
    SegmentationUpid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Corresponds to SCTE-35 segmentation_upid. Enter a string containing the hexadecimal representation of the characters that make up the SCTE-35 segmentation_upid value. Must contain an even number of hex characters. Do not include spaces between each hex pair. For example, the ASCII "ADS Information" becomes hex "41445320496e666f726d6174696f6e.',
        }),
      ]),
    ),
    SegmentationUpidType: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Corresponds to SCTE-35 segmentation_upid_type. On the console, enter one of the types listed in the SCTE-35 specification, converted to a decimal. For example, "0x0C" hex from the specification is "12" in decimal. In the CLI, API, or an SDK, enter one of the types listed in the SCTE-35 specification, in either hex (for example, "0x0C" ) or in decimal (for example, "12").',
        }),
      ]),
    ),
    SegmentsExpected: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Corresponds to SCTE-35 segments_expected. A value that is valid for the specified segmentation_type_id.',
        }),
      ]),
    ),
    SubSegmentNum: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Corresponds to SCTE-35 sub_segment_num. A value that is valid for the specified segmentation_type_id.',
        }),
      ]),
    ),
    SubSegmentsExpected: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Corresponds to SCTE-35 sub_segments_expected. A value that is valid for the specified segmentation_type_id.',
        }),
      ]),
    ),
  },
  {
    ref: 'Scte35SegmentationDescriptor',
    description: 'Corresponds to SCTE-35 segmentation_descriptor.',
  },
)

export type Scte35SegmentationDescriptor = Static<typeof Scte35SegmentationDescriptorSchema>

export const Scte35DescriptorSettingsSchema = Type.Object(
  {
    SegmentationDescriptorScte35DescriptorSettings: Type.Intersect([
      Scte35SegmentationDescriptorSchema,
      Type.Any({ description: 'SCTE-35 Segmentation Descriptor.' }),
    ]),
  },
  { ref: 'Scte35DescriptorSettings', description: 'SCTE-35 Descriptor settings.' },
)

export type Scte35DescriptorSettings = Static<typeof Scte35DescriptorSettingsSchema>

export const Scte35DescriptorSchema = Type.Object(
  {
    Scte35DescriptorSettings: Type.Intersect([
      Scte35DescriptorSettingsSchema,
      Type.Any({ description: 'SCTE-35 Descriptor Settings.' }),
    ]),
  },
  { ref: 'Scte35Descriptor', description: 'Holds one set of SCTE-35 Descriptor Settings.' },
)

export type Scte35Descriptor = Static<typeof Scte35DescriptorSchema>

export const ListOfScte35DescriptorSchema = Type.Array(Scte35DescriptorSchema, {
  ref: '__listOfScte35Descriptor',
  description: 'Placeholder documentation for __listOfScte35Descriptor',
})

export type ListOfScte35Descriptor = Static<typeof ListOfScte35DescriptorSchema>

export const Scte35TimeSignalScheduleActionSettingsSchema = Type.Object(
  {
    Scte35Descriptors: Type.Intersect([
      ListOfScte35DescriptorSchema,
      Type.Any({
        description: 'The list of SCTE-35 descriptors accompanying the SCTE-35 time_signal.',
      }),
    ]),
  },
  {
    ref: 'Scte35TimeSignalScheduleActionSettings',
    description: 'Settings for a SCTE-35 time_signal.',
  },
)

export type Scte35TimeSignalScheduleActionSettings = Static<
  typeof Scte35TimeSignalScheduleActionSettingsSchema
>

export const IntegerMin0Schema = Type.Integer({
  ref: '__integerMin0',
  minimum: 0,
  description: 'Placeholder documentation for __integerMin0',
})

export type IntegerMin0 = Static<typeof IntegerMin0Schema>

export const IntegerMin1Schema = Type.Integer({
  ref: '__integerMin1',
  minimum: 1,
  description: 'Placeholder documentation for __integerMin1',
})

export type IntegerMin1 = Static<typeof IntegerMin1Schema>

export const StringMax2048Schema = Type.String({
  ref: '__stringMax2048',
  maxLength: 2048,
  description: 'Placeholder documentation for __stringMax2048',
})

export type StringMax2048 = Static<typeof StringMax2048Schema>

export const InputLocationSchema = Type.Object(
  {
    PasswordParam: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'key used to extract the password from EC2 Parameter store' }),
      ]),
    ),
    Uri: Type.Intersect([
      StringMax2048Schema,
      Type.Any({
        description:
          'Uniform Resource Identifier - This should be a path to a file accessible to the Live system (eg. a http:// URI) depending on the output type. For example, a RTMP destination should have a uri simliar to: "rtmp://fmsserver/live".',
      }),
    ]),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Documentation update needed' })]),
    ),
  },
  { ref: 'InputLocation', description: 'Input Location' },
)

export type InputLocation = Static<typeof InputLocationSchema>

export const IntegerMin0Max7Schema = Type.Integer({
  ref: '__integerMin0Max7',
  minimum: 0,
  maximum: 7,
  description: 'Placeholder documentation for __integerMin0Max7',
})

export type IntegerMin0Max7 = Static<typeof IntegerMin0Max7Schema>

export const IntegerMin0Max100Schema = Type.Integer({
  ref: '__integerMin0Max100',
  minimum: 0,
  maximum: 100,
  description: 'Placeholder documentation for __integerMin0Max100',
})

export type IntegerMin0Max100 = Static<typeof IntegerMin0Max100Schema>

export const StaticImageActivateScheduleActionSettingsSchema = Type.Object(
  {
    Duration: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'The duration in milliseconds for the image to remain on the video. If omitted or set to 0 the duration is unlimited and the image will remain until it is explicitly deactivated.',
        }),
      ]),
    ),
    FadeIn: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'The time in milliseconds for the image to fade in. The fade-in starts at the start time of the overlay. Default is 0 (no fade-in).',
        }),
      ]),
    ),
    FadeOut: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Applies only if a duration is specified. The time in milliseconds for the image to fade out. The fade-out starts when the duration time is hit, so it effectively extends the duration. Default is 0 (no fade-out).',
        }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'The height of the image when inserted into the video, in pixels. The overlay will be scaled up or down to the specified height. Leave blank to use the native height of the overlay.',
        }),
      ]),
    ),
    Image: Type.Intersect([
      InputLocationSchema,
      Type.Any({
        description:
          'The location and filename of the image file to overlay on the video. The file must be a 32-bit BMP, PNG, or TGA file, and must not be larger (in pixels) than the input video.',
      }),
    ]),
    ImageX: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Placement of the left edge of the overlay relative to the left edge of the video frame, in pixels. 0 (the default) is the left edge of the frame. If the placement causes the overlay to extend beyond the right edge of the underlying video, then the overlay is cropped on the right.',
        }),
      ]),
    ),
    ImageY: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Placement of the top edge of the overlay relative to the top edge of the video frame, in pixels. 0 (the default) is the top edge of the frame. If the placement causes the overlay to extend beyond the bottom edge of the underlying video, then the overlay is cropped on the bottom.',
        }),
      ]),
    ),
    Layer: Type.Optional(
      Type.Intersect([
        IntegerMin0Max7Schema,
        Type.Any({
          description:
            'The number of the layer, 0 to 7. There are 8 layers that can be overlaid on the video, each layer with a different image. The layers are in Z order, which means that overlays with higher values of layer are inserted on top of overlays with lower values of layer. Default is 0.',
        }),
      ]),
    ),
    Opacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            'Opacity of image where 0 is transparent and 100 is fully opaque. Default is 100.',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'The width of the image when inserted into the video, in pixels. The overlay will be scaled up or down to the specified width. Leave blank to use the native width of the overlay.',
        }),
      ]),
    ),
  },
  {
    ref: 'StaticImageActivateScheduleActionSettings',
    description: 'Settings for the action to activate a static image.',
  },
)

export type StaticImageActivateScheduleActionSettings = Static<
  typeof StaticImageActivateScheduleActionSettingsSchema
>

export const StaticImageDeactivateScheduleActionSettingsSchema = Type.Object(
  {
    FadeOut: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'The time in milliseconds for the image to fade out. Default is 0 (no fade-out).',
        }),
      ]),
    ),
    Layer: Type.Optional(
      Type.Intersect([
        IntegerMin0Max7Schema,
        Type.Any({ description: 'The image overlay layer to deactivate, 0 to 7. Default is 0.' }),
      ]),
    ),
  },
  {
    ref: 'StaticImageDeactivateScheduleActionSettings',
    description: 'Settings for the action to deactivate the image in a specific layer.',
  },
)

export type StaticImageDeactivateScheduleActionSettings = Static<
  typeof StaticImageDeactivateScheduleActionSettingsSchema
>

export const ScheduleActionSettingsSchema = Type.Object(
  {
    HlsId3SegmentTaggingSettings: Type.Optional(
      Type.Intersect([
        HlsId3SegmentTaggingScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to insert HLS ID3 segment tagging' }),
      ]),
    ),
    HlsTimedMetadataSettings: Type.Optional(
      Type.Intersect([
        HlsTimedMetadataScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to insert HLS metadata' }),
      ]),
    ),
    InputPrepareSettings: Type.Optional(
      Type.Intersect([
        InputPrepareScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to prepare an input for a future immediate input switch' }),
      ]),
    ),
    InputSwitchSettings: Type.Optional(
      Type.Intersect([
        InputSwitchScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to switch the input' }),
      ]),
    ),
    MotionGraphicsImageActivateSettings: Type.Optional(
      Type.Intersect([
        MotionGraphicsActivateScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to activate a motion graphics image overlay' }),
      ]),
    ),
    MotionGraphicsImageDeactivateSettings: Type.Optional(
      Type.Intersect([
        MotionGraphicsDeactivateScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to deactivate a motion graphics image overlay' }),
      ]),
    ),
    PauseStateSettings: Type.Optional(
      Type.Intersect([
        PauseStateScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to pause or unpause one or both channel pipelines' }),
      ]),
    ),
    Scte35InputSettings: Type.Optional(
      Type.Intersect([
        Scte35InputScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to specify scte35 input' }),
      ]),
    ),
    Scte35ReturnToNetworkSettings: Type.Optional(
      Type.Intersect([
        Scte35ReturnToNetworkScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to insert SCTE-35 return_to_network message' }),
      ]),
    ),
    Scte35SpliceInsertSettings: Type.Optional(
      Type.Intersect([
        Scte35SpliceInsertScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to insert SCTE-35 splice_insert message' }),
      ]),
    ),
    Scte35TimeSignalSettings: Type.Optional(
      Type.Intersect([
        Scte35TimeSignalScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to insert SCTE-35 time_signal message' }),
      ]),
    ),
    StaticImageActivateSettings: Type.Optional(
      Type.Intersect([
        StaticImageActivateScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to activate a static image overlay' }),
      ]),
    ),
    StaticImageDeactivateSettings: Type.Optional(
      Type.Intersect([
        StaticImageDeactivateScheduleActionSettingsSchema,
        Type.Any({ description: 'Action to deactivate a static image overlay' }),
      ]),
    ),
  },
  {
    ref: 'ScheduleActionSettings',
    description: 'Holds the settings for a single schedule action.',
  },
)

export type ScheduleActionSettings = Static<typeof ScheduleActionSettingsSchema>

export const FixedModeScheduleActionStartSettingsSchema = Type.Object(
  {
    Time: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Start time for the action to start in the channel. (Not the time for the action to be added to the schedule: actions are always added to the schedule immediately.) UTC format: yyyy-mm-ddThh:mm:ss.nnnZ. All the letters are digits (for example, mm might be 01) except for the two constants "T" for time and "Z" for "UTC format".',
      }),
    ]),
  },
  { ref: 'FixedModeScheduleActionStartSettings', description: 'Start time for the action.' },
)

export type FixedModeScheduleActionStartSettings = Static<
  typeof FixedModeScheduleActionStartSettingsSchema
>

export const FollowPointSchema = Type.Union([Type.Literal('END'), Type.Literal('START')], {
  ref: 'FollowPoint',
  description: 'Follow reference point.',
})

export type FollowPoint = Static<typeof FollowPointSchema>

export const FollowModeScheduleActionStartSettingsSchema = Type.Object(
  {
    FollowPoint: Type.Intersect([
      FollowPointSchema,
      Type.Any({
        description:
          'Identifies whether this action starts relative to the start or relative to the end of the reference action.',
      }),
    ]),
    ReferenceActionName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The action name of another action that this one refers to.' }),
    ]),
  },
  {
    ref: 'FollowModeScheduleActionStartSettings',
    description: 'Settings to specify if an action follows another.',
  },
)

export type FollowModeScheduleActionStartSettings = Static<
  typeof FollowModeScheduleActionStartSettingsSchema
>

export const ImmediateModeScheduleActionStartSettingsSchema = Type.Object(
  {},
  {
    ref: 'ImmediateModeScheduleActionStartSettings',
    description: 'Settings to configure an action so that it occurs as soon as possible.',
  },
)

export type ImmediateModeScheduleActionStartSettings = Static<
  typeof ImmediateModeScheduleActionStartSettingsSchema
>

export const ScheduleActionStartSettingsSchema = Type.Object(
  {
    FixedModeScheduleActionStartSettings: Type.Optional(
      Type.Intersect([
        FixedModeScheduleActionStartSettingsSchema,
        Type.Any({ description: 'Option for specifying the start time for an action.' }),
      ]),
    ),
    FollowModeScheduleActionStartSettings: Type.Optional(
      Type.Intersect([
        FollowModeScheduleActionStartSettingsSchema,
        Type.Any({ description: 'Option for specifying an action as relative to another action.' }),
      ]),
    ),
    ImmediateModeScheduleActionStartSettings: Type.Optional(
      Type.Intersect([
        ImmediateModeScheduleActionStartSettingsSchema,
        Type.Any({
          description: 'Option for specifying an action that should be applied immediately.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduleActionStartSettings',
    description:
      'Settings to specify when an action should occur. Only one of the options must be selected.',
  },
)

export type ScheduleActionStartSettings = Static<typeof ScheduleActionStartSettingsSchema>

export const ScheduleActionSchema = Type.Object(
  {
    ActionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the action, must be unique within the schedule. This name provides the main reference to an action once it is added to the schedule. A name is unique if it is no longer in the schedule. The schedule is automatically cleaned up to remove actions with a start time of more than 1 hour ago (approximately) so at that point a name can be reused.',
      }),
    ]),
    ScheduleActionSettings: Type.Intersect([
      ScheduleActionSettingsSchema,
      Type.Any({ description: 'Settings for this schedule action.' }),
    ]),
    ScheduleActionStartSettings: Type.Intersect([
      ScheduleActionStartSettingsSchema,
      Type.Any({ description: 'The time for the action to start in the channel.' }),
    ]),
  },
  { ref: 'ScheduleAction', description: 'Contains information on a single schedule action.' },
)

export type ScheduleAction = Static<typeof ScheduleActionSchema>

export const ListOfScheduleActionSchema = Type.Array(ScheduleActionSchema, {
  ref: '__listOfScheduleAction',
  description: 'Placeholder documentation for __listOfScheduleAction',
})

export type ListOfScheduleAction = Static<typeof ListOfScheduleActionSchema>

export const BatchScheduleActionCreateResultSchema = Type.Object(
  {
    ScheduleActions: Type.Intersect([
      ListOfScheduleActionSchema,
      Type.Any({ description: 'List of actions that have been created in the schedule.' }),
    ]),
  },
  {
    ref: 'BatchScheduleActionCreateResult',
    description: 'List of actions that have been created in the schedule.',
  },
)

export type BatchScheduleActionCreateResult = Static<typeof BatchScheduleActionCreateResultSchema>

export const BatchScheduleActionDeleteResultSchema = Type.Object(
  {
    ScheduleActions: Type.Intersect([
      ListOfScheduleActionSchema,
      Type.Any({ description: 'List of actions that have been deleted from the schedule.' }),
    ]),
  },
  {
    ref: 'BatchScheduleActionDeleteResult',
    description: 'List of actions that have been deleted from the schedule.',
  },
)

export type BatchScheduleActionDeleteResult = Static<typeof BatchScheduleActionDeleteResultSchema>

export const BatchUpdateScheduleResponseSchema = Type.Object(
  {
    Creates: Type.Optional(
      Type.Intersect([
        BatchScheduleActionCreateResultSchema,
        Type.Any({ description: 'Schedule actions created in the schedule.' }),
      ]),
    ),
    Deletes: Type.Optional(
      Type.Intersect([
        BatchScheduleActionDeleteResultSchema,
        Type.Any({ description: 'Schedule actions deleted from the schedule.' }),
      ]),
    ),
  },
  {
    ref: 'BatchUpdateScheduleResponse',
    description: 'Placeholder documentation for BatchUpdateScheduleResponse',
  },
)

export type BatchUpdateScheduleResponse = Static<typeof BatchUpdateScheduleResponseSchema>

export const CancelInputDeviceTransferResponseSchema = Type.Object(
  {},
  {
    ref: 'CancelInputDeviceTransferResponse',
    description: 'Placeholder documentation for CancelInputDeviceTransferResponse',
  },
)

export type CancelInputDeviceTransferResponse = Static<
  typeof CancelInputDeviceTransferResponseSchema
>

export const ClaimDeviceResponseSchema = Type.Object(
  {},
  { ref: 'ClaimDeviceResponse', description: 'Placeholder documentation for ClaimDeviceResponse' },
)

export type ClaimDeviceResponse = Static<typeof ClaimDeviceResponseSchema>

export const CdiInputResolutionSchema = Type.Union(
  [Type.Literal('SD'), Type.Literal('HD'), Type.Literal('FHD'), Type.Literal('UHD')],
  {
    ref: 'CdiInputResolution',
    description:
      'Maximum CDI input resolution; SD is 480i and 576i up to 30 frames-per-second (fps), HD is 720p up to 60 fps / 1080i up to 30 fps, FHD is 1080p up to 60 fps, UHD is 2160p up to 60 fps\n',
  },
)

export type CdiInputResolution = Static<typeof CdiInputResolutionSchema>

export const CdiInputSpecificationSchema = Type.Object(
  {
    Resolution: Type.Optional(
      Type.Intersect([
        CdiInputResolutionSchema,
        Type.Any({ description: 'Maximum CDI input resolution' }),
      ]),
    ),
  },
  {
    ref: 'CdiInputSpecification',
    description: 'Placeholder documentation for CdiInputSpecification',
  },
)

export type CdiInputSpecification = Static<typeof CdiInputSpecificationSchema>

export const ChannelClassSchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('SINGLE_PIPELINE')],
  {
    ref: 'ChannelClass',
    description:
      'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
  },
)

export type ChannelClass = Static<typeof ChannelClassSchema>

export const StringMin1Schema = Type.String({
  ref: '__stringMin1',
  minLength: 1,
  description: 'Placeholder documentation for __stringMin1',
})

export type StringMin1 = Static<typeof StringMin1Schema>

export const MediaPackageOutputDestinationSettingsSchema = Type.Object(
  {
    ChannelId: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({
          description:
            'ID of the channel in MediaPackage that is the destination for this output group. You do not need to specify the individual inputs in MediaPackage; MediaLive will handle the connection of the two MediaLive pipelines to the two MediaPackage inputs. The MediaPackage channel and MediaLive channel must be in the same region.',
        }),
      ]),
    ),
  },
  {
    ref: 'MediaPackageOutputDestinationSettings',
    description: 'MediaPackage Output Destination Settings',
  },
)

export type MediaPackageOutputDestinationSettings = Static<
  typeof MediaPackageOutputDestinationSettingsSchema
>

export const ListOfMediaPackageOutputDestinationSettingsSchema = Type.Array(
  MediaPackageOutputDestinationSettingsSchema,
  {
    ref: '__listOfMediaPackageOutputDestinationSettings',
    description: 'Placeholder documentation for __listOfMediaPackageOutputDestinationSettings',
  },
)

export type ListOfMediaPackageOutputDestinationSettings = Static<
  typeof ListOfMediaPackageOutputDestinationSettingsSchema
>

export const MultiplexProgramChannelDestinationSettingsSchema = Type.Object(
  {
    MultiplexId: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({
          description:
            'The ID of the Multiplex that the encoder is providing output to. You do not need to specify the individual inputs to the Multiplex; MediaLive will handle the connection of the two MediaLive pipelines to the two Multiplex instances.\nThe Multiplex must be in the same region as the Channel.',
        }),
      ]),
    ),
    ProgramName: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({
          description:
            'The program name of the Multiplex program that the encoder is providing output to.',
        }),
      ]),
    ),
  },
  {
    ref: 'MultiplexProgramChannelDestinationSettings',
    description:
      'Multiplex Program Input Destination Settings for outputting a Channel to a Multiplex',
  },
)

export type MultiplexProgramChannelDestinationSettings = Static<
  typeof MultiplexProgramChannelDestinationSettingsSchema
>

export const OutputDestinationSettingsSchema = Type.Object(
  {
    PasswordParam: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'key used to extract the password from EC2 Parameter store' }),
      ]),
    ),
    StreamName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Stream name for RTMP destinations (URLs of type rtmp://)' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A URL specifying a destination' })]),
    ),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'username for destination' })]),
    ),
  },
  {
    ref: 'OutputDestinationSettings',
    description: 'Placeholder documentation for OutputDestinationSettings',
  },
)

export type OutputDestinationSettings = Static<typeof OutputDestinationSettingsSchema>

export const ListOfOutputDestinationSettingsSchema = Type.Array(OutputDestinationSettingsSchema, {
  ref: '__listOfOutputDestinationSettings',
  description: 'Placeholder documentation for __listOfOutputDestinationSettings',
})

export type ListOfOutputDestinationSettings = Static<typeof ListOfOutputDestinationSettingsSchema>

export const OutputDestinationSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'User-specified id. This is used in an output group or an output.',
        }),
      ]),
    ),
    MediaPackageSettings: Type.Optional(
      Type.Intersect([
        ListOfMediaPackageOutputDestinationSettingsSchema,
        Type.Any({
          description:
            'Destination settings for a MediaPackage output; one destination for both encoders.',
        }),
      ]),
    ),
    MultiplexSettings: Type.Optional(
      Type.Intersect([
        MultiplexProgramChannelDestinationSettingsSchema,
        Type.Any({
          description:
            'Destination settings for a Multiplex output; one destination for both encoders.',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        ListOfOutputDestinationSettingsSchema,
        Type.Any({
          description:
            'Destination settings for a standard output; one destination for each redundant encoder.',
        }),
      ]),
    ),
  },
  { ref: 'OutputDestination', description: 'Placeholder documentation for OutputDestination' },
)

export type OutputDestination = Static<typeof OutputDestinationSchema>

export const ListOfOutputDestinationSchema = Type.Array(OutputDestinationSchema, {
  ref: '__listOfOutputDestination',
  description: 'Placeholder documentation for __listOfOutputDestination',
})

export type ListOfOutputDestination = Static<typeof ListOfOutputDestinationSchema>

export const ChannelEgressEndpointSchema = Type.Object(
  {
    SourceIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Public IP of where a channel's output comes from" }),
      ]),
    ),
  },
  {
    ref: 'ChannelEgressEndpoint',
    description: 'Placeholder documentation for ChannelEgressEndpoint',
  },
)

export type ChannelEgressEndpoint = Static<typeof ChannelEgressEndpointSchema>

export const ListOfChannelEgressEndpointSchema = Type.Array(ChannelEgressEndpointSchema, {
  ref: '__listOfChannelEgressEndpoint',
  description: 'Placeholder documentation for __listOfChannelEgressEndpoint',
})

export type ListOfChannelEgressEndpoint = Static<typeof ListOfChannelEgressEndpointSchema>

export const AudioNormalizationAlgorithmSchema = Type.Union(
  [Type.Literal('ITU_1770_1'), Type.Literal('ITU_1770_2')],
  { ref: 'AudioNormalizationAlgorithm', description: 'Audio Normalization Algorithm' },
)

export type AudioNormalizationAlgorithm = Static<typeof AudioNormalizationAlgorithmSchema>

export const AudioNormalizationAlgorithmControlSchema = Type.Literal('CORRECT_AUDIO', {
  ref: 'AudioNormalizationAlgorithmControl',
  description: 'Audio Normalization Algorithm Control',
})

export type AudioNormalizationAlgorithmControl = Static<
  typeof AudioNormalizationAlgorithmControlSchema
>

export const DoubleMinNegative59Max0Schema = Type.Number({
  ref: '__doubleMinNegative59Max0',
  description: 'Placeholder documentation for __doubleMinNegative59Max0',
})

export type DoubleMinNegative59Max0 = Static<typeof DoubleMinNegative59Max0Schema>

export const AudioNormalizationSettingsSchema = Type.Object(
  {
    Algorithm: Type.Optional(
      Type.Intersect([
        AudioNormalizationAlgorithmSchema,
        Type.Any({
          description:
            'Audio normalization algorithm to use. itu17701 conforms to the CALM Act specification, itu17702 conforms to the EBU R-128 specification.',
        }),
      ]),
    ),
    AlgorithmControl: Type.Optional(
      Type.Intersect([
        AudioNormalizationAlgorithmControlSchema,
        Type.Any({
          description:
            'When set to correctAudio the output audio is corrected using the chosen algorithm. If set to measureOnly, the audio will be measured but not adjusted.',
        }),
      ]),
    ),
    TargetLkfs: Type.Optional(
      Type.Intersect([
        DoubleMinNegative59Max0Schema,
        Type.Any({
          description:
            'Target LKFS(loudness) to adjust volume to. If no value is entered, a default value will be used according to the chosen algorithm.  The CALM Act (1770-1) recommends a target of -24 LKFS. The EBU R-128 specification (1770-2) recommends a target of -23 LKFS.',
        }),
      ]),
    ),
  },
  { ref: 'AudioNormalizationSettings', description: 'Audio Normalization Settings' },
)

export type AudioNormalizationSettings = Static<typeof AudioNormalizationSettingsSchema>

export const AudioTypeSchema = Type.Union(
  [
    Type.Literal('CLEAN_EFFECTS'),
    Type.Literal('HEARING_IMPAIRED'),
    Type.Literal('UNDEFINED'),
    Type.Literal('VISUAL_IMPAIRED_COMMENTARY'),
  ],
  { ref: 'AudioType', description: 'Audio Type' },
)

export type AudioType = Static<typeof AudioTypeSchema>

export const AudioDescriptionAudioTypeControlSchema = Type.Union(
  [Type.Literal('FOLLOW_INPUT'), Type.Literal('USE_CONFIGURED')],
  { ref: 'AudioDescriptionAudioTypeControl', description: 'Audio Description Audio Type Control' },
)

export type AudioDescriptionAudioTypeControl = Static<typeof AudioDescriptionAudioTypeControlSchema>

export const StringMin2Max2Schema = Type.String({
  ref: '__stringMin2Max2',
  minLength: 2,
  maxLength: 2,
  description: 'Placeholder documentation for __stringMin2Max2',
})

export type StringMin2Max2 = Static<typeof StringMin2Max2Schema>

export const NielsenWatermarksCbetStepasideSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'NielsenWatermarksCbetStepaside', description: 'Nielsen Watermarks Cbet Stepaside' },
)

export type NielsenWatermarksCbetStepaside = Static<typeof NielsenWatermarksCbetStepasideSchema>

export const StringMin1Max7Schema = Type.String({
  ref: '__stringMin1Max7',
  minLength: 1,
  maxLength: 7,
  description: 'Placeholder documentation for __stringMin1Max7',
})

export type StringMin1Max7 = Static<typeof StringMin1Max7Schema>

export const NielsenCBETSchema = Type.Object(
  {
    CbetCheckDigitString: Type.Intersect([
      StringMin2Max2Schema,
      Type.Any({ description: 'Enter the CBET check digits to use in the watermark.' }),
    ]),
    CbetStepaside: Type.Intersect([
      NielsenWatermarksCbetStepasideSchema,
      Type.Any({
        description:
          'Determines the method of CBET insertion mode when prior encoding is detected on the same layer.',
      }),
    ]),
    Csid: Type.Intersect([
      StringMin1Max7Schema,
      Type.Any({ description: 'Enter the CBET Source ID (CSID) to use in the watermark' }),
    ]),
  },
  { ref: 'NielsenCBET', description: 'Nielsen CBET' },
)

export type NielsenCBET = Static<typeof NielsenCBETSchema>

export const NielsenWatermarksDistributionTypesSchema = Type.Union(
  [Type.Literal('FINAL_DISTRIBUTOR'), Type.Literal('PROGRAM_CONTENT')],
  {
    ref: 'NielsenWatermarksDistributionTypes',
    description: 'Nielsen Watermarks Distribution Types',
  },
)

export type NielsenWatermarksDistributionTypes = Static<
  typeof NielsenWatermarksDistributionTypesSchema
>

export const DoubleMin1Max65535Schema = Type.Number({
  ref: '__doubleMin1Max65535',
  description: 'Placeholder documentation for __doubleMin1Max65535',
})

export type DoubleMin1Max65535 = Static<typeof DoubleMin1Max65535Schema>

export const NielsenWatermarkTimezonesSchema = Type.Union(
  [
    Type.Literal('AMERICA_PUERTO_RICO'),
    Type.Literal('US_ALASKA'),
    Type.Literal('US_ARIZONA'),
    Type.Literal('US_CENTRAL'),
    Type.Literal('US_EASTERN'),
    Type.Literal('US_HAWAII'),
    Type.Literal('US_MOUNTAIN'),
    Type.Literal('US_PACIFIC'),
    Type.Literal('US_SAMOA'),
    Type.Literal('UTC'),
  ],
  { ref: 'NielsenWatermarkTimezones', description: 'Nielsen Watermark Timezones' },
)

export type NielsenWatermarkTimezones = Static<typeof NielsenWatermarkTimezonesSchema>

export const NielsenNaesIiNwSchema = Type.Object(
  {
    CheckDigitString: Type.Intersect([
      StringMin2Max2Schema,
      Type.Any({ description: 'Enter the check digit string for the watermark' }),
    ]),
    Sid: Type.Intersect([
      DoubleMin1Max65535Schema,
      Type.Any({ description: 'Enter the Nielsen Source ID (SID) to include in the watermark' }),
    ]),
    Timezone: Type.Optional(
      Type.Intersect([
        NielsenWatermarkTimezonesSchema,
        Type.Any({
          description:
            'Choose the timezone for the time stamps in the watermark. If not provided,\nthe timestamps will be in Coordinated Universal Time (UTC)',
        }),
      ]),
    ),
  },
  { ref: 'NielsenNaesIiNw', description: 'Nielsen Naes Ii Nw' },
)

export type NielsenNaesIiNw = Static<typeof NielsenNaesIiNwSchema>

export const NielsenWatermarksSettingsSchema = Type.Object(
  {
    NielsenCbetSettings: Type.Optional(
      Type.Intersect([
        NielsenCBETSchema,
        Type.Any({
          description:
            'Complete these fields only if you want to insert watermarks of type Nielsen CBET',
        }),
      ]),
    ),
    NielsenDistributionType: Type.Optional(
      Type.Intersect([
        NielsenWatermarksDistributionTypesSchema,
        Type.Any({
          description:
            'Choose the distribution types that you want to assign to the watermarks:\n- PROGRAM_CONTENT\n- FINAL_DISTRIBUTOR',
        }),
      ]),
    ),
    NielsenNaesIiNwSettings: Type.Optional(
      Type.Intersect([
        NielsenNaesIiNwSchema,
        Type.Any({
          description:
            'Complete these fields only if you want to insert watermarks of type Nielsen NAES II (N2) and Nielsen NAES VI (NW).',
        }),
      ]),
    ),
  },
  { ref: 'NielsenWatermarksSettings', description: 'Nielsen Watermarks Settings' },
)

export type NielsenWatermarksSettings = Static<typeof NielsenWatermarksSettingsSchema>

export const AudioWatermarkSettingsSchema = Type.Object(
  {
    NielsenWatermarksSettings: Type.Optional(
      Type.Intersect([
        NielsenWatermarksSettingsSchema,
        Type.Any({ description: 'Settings to configure Nielsen Watermarks in the audio encode' }),
      ]),
    ),
  },
  { ref: 'AudioWatermarkSettings', description: 'Audio Watermark Settings' },
)

export type AudioWatermarkSettings = Static<typeof AudioWatermarkSettingsSchema>

export const DoubleSchema = Type.Number({
  ref: '__double',
  description: 'Placeholder documentation for __double',
})

export type Double = Static<typeof DoubleSchema>

export const AacCodingModeSchema = Type.Union(
  [
    Type.Literal('AD_RECEIVER_MIX'),
    Type.Literal('CODING_MODE_1_0'),
    Type.Literal('CODING_MODE_1_1'),
    Type.Literal('CODING_MODE_2_0'),
    Type.Literal('CODING_MODE_5_1'),
  ],
  { ref: 'AacCodingMode', description: 'Aac Coding Mode' },
)

export type AacCodingMode = Static<typeof AacCodingModeSchema>

export const AacInputTypeSchema = Type.Union(
  [Type.Literal('BROADCASTER_MIXED_AD'), Type.Literal('NORMAL')],
  { ref: 'AacInputType', description: 'Aac Input Type' },
)

export type AacInputType = Static<typeof AacInputTypeSchema>

export const AacProfileSchema = Type.Union(
  [Type.Literal('HEV1'), Type.Literal('HEV2'), Type.Literal('LC')],
  { ref: 'AacProfile', description: 'Aac Profile' },
)

export type AacProfile = Static<typeof AacProfileSchema>

export const AacRateControlModeSchema = Type.Union([Type.Literal('CBR'), Type.Literal('VBR')], {
  ref: 'AacRateControlMode',
  description: 'Aac Rate Control Mode',
})

export type AacRateControlMode = Static<typeof AacRateControlModeSchema>

export const AacRawFormatSchema = Type.Union([Type.Literal('LATM_LOAS'), Type.Literal('NONE')], {
  ref: 'AacRawFormat',
  description: 'Aac Raw Format',
})

export type AacRawFormat = Static<typeof AacRawFormatSchema>

export const AacSpecSchema = Type.Union([Type.Literal('MPEG2'), Type.Literal('MPEG4')], {
  ref: 'AacSpec',
  description: 'Aac Spec',
})

export type AacSpec = Static<typeof AacSpecSchema>

export const AacVbrQualitySchema = Type.Union(
  [
    Type.Literal('HIGH'),
    Type.Literal('LOW'),
    Type.Literal('MEDIUM_HIGH'),
    Type.Literal('MEDIUM_LOW'),
  ],
  { ref: 'AacVbrQuality', description: 'Aac Vbr Quality' },
)

export type AacVbrQuality = Static<typeof AacVbrQualitySchema>

export const AacSettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'Average bitrate in bits/second. Valid values depend on rate control mode and profile.',
        }),
      ]),
    ),
    CodingMode: Type.Optional(
      Type.Intersect([
        AacCodingModeSchema,
        Type.Any({
          description:
            'Mono, Stereo, or 5.1 channel layout. Valid values depend on rate control mode and profile. The adReceiverMix setting receives a stereo description plus control track and emits a mono AAC encode of the description track, with control data emitted in the PES header as per ETSI TS 101 154 Annex E.',
        }),
      ]),
    ),
    InputType: Type.Optional(
      Type.Intersect([
        AacInputTypeSchema,
        Type.Any({
          description:
            'Set to "broadcasterMixedAd" when input contains pre-mixed main audio + AD (narration) as a stereo pair.  The Audio Type field (audioType) will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. The values in audioTypeControl and audioType (in AudioDescription) are ignored when set to broadcasterMixedAd.\n\nLeave set to "normal" when input does not contain pre-mixed audio + AD.',
        }),
      ]),
    ),
    Profile: Type.Optional(
      Type.Intersect([AacProfileSchema, Type.Any({ description: 'AAC Profile.' })]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([AacRateControlModeSchema, Type.Any({ description: 'Rate Control Mode.' })]),
    ),
    RawFormat: Type.Optional(
      Type.Intersect([
        AacRawFormatSchema,
        Type.Any({ description: 'Sets LATM / LOAS AAC output for raw containers.' }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'Sample rate in Hz. Valid values depend on rate control mode and profile.',
        }),
      ]),
    ),
    Spec: Type.Optional(
      Type.Intersect([
        AacSpecSchema,
        Type.Any({
          description:
            'Use MPEG-2 AAC audio instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
        }),
      ]),
    ),
    VbrQuality: Type.Optional(
      Type.Intersect([
        AacVbrQualitySchema,
        Type.Any({ description: 'VBR Quality Level - Only used if rateControlMode is VBR.' }),
      ]),
    ),
  },
  { ref: 'AacSettings', description: 'Aac Settings' },
)

export type AacSettings = Static<typeof AacSettingsSchema>

export const Ac3BitstreamModeSchema = Type.Union(
  [
    Type.Literal('COMMENTARY'),
    Type.Literal('COMPLETE_MAIN'),
    Type.Literal('DIALOGUE'),
    Type.Literal('EMERGENCY'),
    Type.Literal('HEARING_IMPAIRED'),
    Type.Literal('MUSIC_AND_EFFECTS'),
    Type.Literal('VISUALLY_IMPAIRED'),
    Type.Literal('VOICE_OVER'),
  ],
  { ref: 'Ac3BitstreamMode', description: 'Ac3 Bitstream Mode' },
)

export type Ac3BitstreamMode = Static<typeof Ac3BitstreamModeSchema>

export const Ac3CodingModeSchema = Type.Union(
  [
    Type.Literal('CODING_MODE_1_0'),
    Type.Literal('CODING_MODE_1_1'),
    Type.Literal('CODING_MODE_2_0'),
    Type.Literal('CODING_MODE_3_2_LFE'),
  ],
  { ref: 'Ac3CodingMode', description: 'Ac3 Coding Mode' },
)

export type Ac3CodingMode = Static<typeof Ac3CodingModeSchema>

export const IntegerMin1Max31Schema = Type.Integer({
  ref: '__integerMin1Max31',
  minimum: 1,
  maximum: 31,
  description: 'Placeholder documentation for __integerMin1Max31',
})

export type IntegerMin1Max31 = Static<typeof IntegerMin1Max31Schema>

export const Ac3DrcProfileSchema = Type.Union(
  [Type.Literal('FILM_STANDARD'), Type.Literal('NONE')],
  { ref: 'Ac3DrcProfile', description: 'Ac3 Drc Profile' },
)

export type Ac3DrcProfile = Static<typeof Ac3DrcProfileSchema>

export const Ac3LfeFilterSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'Ac3LfeFilter',
  description: 'Ac3 Lfe Filter',
})

export type Ac3LfeFilter = Static<typeof Ac3LfeFilterSchema>

export const Ac3MetadataControlSchema = Type.Union(
  [Type.Literal('FOLLOW_INPUT'), Type.Literal('USE_CONFIGURED')],
  { ref: 'Ac3MetadataControl', description: 'Ac3 Metadata Control' },
)

export type Ac3MetadataControl = Static<typeof Ac3MetadataControlSchema>

export const Ac3SettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'Average bitrate in bits/second. Valid bitrates depend on the coding mode.',
        }),
      ]),
    ),
    BitstreamMode: Type.Optional(
      Type.Intersect([
        Ac3BitstreamModeSchema,
        Type.Any({
          description:
            'Specifies the bitstream mode (bsmod) for the emitted AC-3 stream. See ATSC A/52-2012 for background on these values.',
        }),
      ]),
    ),
    CodingMode: Type.Optional(
      Type.Intersect([
        Ac3CodingModeSchema,
        Type.Any({ description: 'Dolby Digital coding mode. Determines number of channels.' }),
      ]),
    ),
    Dialnorm: Type.Optional(
      Type.Intersect([
        IntegerMin1Max31Schema,
        Type.Any({
          description:
            'Sets the dialnorm for the output. If excluded and input audio is Dolby Digital, dialnorm will be passed through.',
        }),
      ]),
    ),
    DrcProfile: Type.Optional(
      Type.Intersect([
        Ac3DrcProfileSchema,
        Type.Any({
          description:
            'If set to filmStandard, adds dynamic range compression signaling to the output bitstream as defined in the Dolby Digital specification.',
        }),
      ]),
    ),
    LfeFilter: Type.Optional(
      Type.Intersect([
        Ac3LfeFilterSchema,
        Type.Any({
          description:
            'When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid in codingMode32Lfe mode.',
        }),
      ]),
    ),
    MetadataControl: Type.Optional(
      Type.Intersect([
        Ac3MetadataControlSchema,
        Type.Any({
          description:
            'When set to "followInput", encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
        }),
      ]),
    ),
  },
  { ref: 'Ac3Settings', description: 'Ac3 Settings' },
)

export type Ac3Settings = Static<typeof Ac3SettingsSchema>

export const Eac3AtmosCodingModeSchema = Type.Union(
  [
    Type.Literal('CODING_MODE_5_1_4'),
    Type.Literal('CODING_MODE_7_1_4'),
    Type.Literal('CODING_MODE_9_1_6'),
  ],
  { ref: 'Eac3AtmosCodingMode', description: 'Eac3 Atmos Coding Mode' },
)

export type Eac3AtmosCodingMode = Static<typeof Eac3AtmosCodingModeSchema>

export const Eac3AtmosDrcLineSchema = Type.Union(
  [
    Type.Literal('FILM_LIGHT'),
    Type.Literal('FILM_STANDARD'),
    Type.Literal('MUSIC_LIGHT'),
    Type.Literal('MUSIC_STANDARD'),
    Type.Literal('NONE'),
    Type.Literal('SPEECH'),
  ],
  { ref: 'Eac3AtmosDrcLine', description: 'Eac3 Atmos Drc Line' },
)

export type Eac3AtmosDrcLine = Static<typeof Eac3AtmosDrcLineSchema>

export const Eac3AtmosDrcRfSchema = Type.Union(
  [
    Type.Literal('FILM_LIGHT'),
    Type.Literal('FILM_STANDARD'),
    Type.Literal('MUSIC_LIGHT'),
    Type.Literal('MUSIC_STANDARD'),
    Type.Literal('NONE'),
    Type.Literal('SPEECH'),
  ],
  { ref: 'Eac3AtmosDrcRf', description: 'Eac3 Atmos Drc Rf' },
)

export type Eac3AtmosDrcRf = Static<typeof Eac3AtmosDrcRfSchema>

export const Eac3AtmosSettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'Average bitrate in bits/second. Valid bitrates depend on the coding mode.\n//  * @affectsRightSizing true',
        }),
      ]),
    ),
    CodingMode: Type.Optional(
      Type.Intersect([
        Eac3AtmosCodingModeSchema,
        Type.Any({
          description:
            'Dolby Digital Plus with Dolby Atmos coding mode. Determines number of channels.',
        }),
      ]),
    ),
    Dialnorm: Type.Optional(
      Type.Intersect([
        IntegerMin1Max31Schema,
        Type.Any({ description: 'Sets the dialnorm for the output. Default 23.' }),
      ]),
    ),
    DrcLine: Type.Optional(
      Type.Intersect([
        Eac3AtmosDrcLineSchema,
        Type.Any({ description: 'Sets the Dolby dynamic range compression profile.' }),
      ]),
    ),
    DrcRf: Type.Optional(
      Type.Intersect([
        Eac3AtmosDrcRfSchema,
        Type.Any({
          description:
            'Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous signal peaks do not exceed specified levels.',
        }),
      ]),
    ),
    HeightTrim: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'Height dimensional trim. Sets the maximum amount to attenuate the height channels when the downstream player isn??t configured to handle Dolby Digital Plus with Dolby Atmos and must remix the channels.',
        }),
      ]),
    ),
    SurroundTrim: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "Surround dimensional trim. Sets the maximum amount to attenuate the surround channels when the downstream player isn't configured to handle Dolby Digital Plus with Dolby Atmos and must remix the channels.",
        }),
      ]),
    ),
  },
  { ref: 'Eac3AtmosSettings', description: 'Eac3 Atmos Settings' },
)

export type Eac3AtmosSettings = Static<typeof Eac3AtmosSettingsSchema>

export const Eac3AttenuationControlSchema = Type.Union(
  [Type.Literal('ATTENUATE_3_DB'), Type.Literal('NONE')],
  { ref: 'Eac3AttenuationControl', description: 'Eac3 Attenuation Control' },
)

export type Eac3AttenuationControl = Static<typeof Eac3AttenuationControlSchema>

export const Eac3BitstreamModeSchema = Type.Union(
  [
    Type.Literal('COMMENTARY'),
    Type.Literal('COMPLETE_MAIN'),
    Type.Literal('EMERGENCY'),
    Type.Literal('HEARING_IMPAIRED'),
    Type.Literal('VISUALLY_IMPAIRED'),
  ],
  { ref: 'Eac3BitstreamMode', description: 'Eac3 Bitstream Mode' },
)

export type Eac3BitstreamMode = Static<typeof Eac3BitstreamModeSchema>

export const Eac3CodingModeSchema = Type.Union(
  [
    Type.Literal('CODING_MODE_1_0'),
    Type.Literal('CODING_MODE_2_0'),
    Type.Literal('CODING_MODE_3_2'),
  ],
  { ref: 'Eac3CodingMode', description: 'Eac3 Coding Mode' },
)

export type Eac3CodingMode = Static<typeof Eac3CodingModeSchema>

export const Eac3DcFilterSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'Eac3DcFilter',
  description: 'Eac3 Dc Filter',
})

export type Eac3DcFilter = Static<typeof Eac3DcFilterSchema>

export const Eac3DrcLineSchema = Type.Union(
  [
    Type.Literal('FILM_LIGHT'),
    Type.Literal('FILM_STANDARD'),
    Type.Literal('MUSIC_LIGHT'),
    Type.Literal('MUSIC_STANDARD'),
    Type.Literal('NONE'),
    Type.Literal('SPEECH'),
  ],
  { ref: 'Eac3DrcLine', description: 'Eac3 Drc Line' },
)

export type Eac3DrcLine = Static<typeof Eac3DrcLineSchema>

export const Eac3DrcRfSchema = Type.Union(
  [
    Type.Literal('FILM_LIGHT'),
    Type.Literal('FILM_STANDARD'),
    Type.Literal('MUSIC_LIGHT'),
    Type.Literal('MUSIC_STANDARD'),
    Type.Literal('NONE'),
    Type.Literal('SPEECH'),
  ],
  { ref: 'Eac3DrcRf', description: 'Eac3 Drc Rf' },
)

export type Eac3DrcRf = Static<typeof Eac3DrcRfSchema>

export const Eac3LfeControlSchema = Type.Union([Type.Literal('LFE'), Type.Literal('NO_LFE')], {
  ref: 'Eac3LfeControl',
  description: 'Eac3 Lfe Control',
})

export type Eac3LfeControl = Static<typeof Eac3LfeControlSchema>

export const Eac3LfeFilterSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'Eac3LfeFilter',
  description: 'Eac3 Lfe Filter',
})

export type Eac3LfeFilter = Static<typeof Eac3LfeFilterSchema>

export const Eac3MetadataControlSchema = Type.Union(
  [Type.Literal('FOLLOW_INPUT'), Type.Literal('USE_CONFIGURED')],
  { ref: 'Eac3MetadataControl', description: 'Eac3 Metadata Control' },
)

export type Eac3MetadataControl = Static<typeof Eac3MetadataControlSchema>

export const Eac3PassthroughControlSchema = Type.Union(
  [Type.Literal('NO_PASSTHROUGH'), Type.Literal('WHEN_POSSIBLE')],
  { ref: 'Eac3PassthroughControl', description: 'Eac3 Passthrough Control' },
)

export type Eac3PassthroughControl = Static<typeof Eac3PassthroughControlSchema>

export const Eac3PhaseControlSchema = Type.Union(
  [Type.Literal('NO_SHIFT'), Type.Literal('SHIFT_90_DEGREES')],
  { ref: 'Eac3PhaseControl', description: 'Eac3 Phase Control' },
)

export type Eac3PhaseControl = Static<typeof Eac3PhaseControlSchema>

export const Eac3StereoDownmixSchema = Type.Union(
  [
    Type.Literal('DPL2'),
    Type.Literal('LO_RO'),
    Type.Literal('LT_RT'),
    Type.Literal('NOT_INDICATED'),
  ],
  { ref: 'Eac3StereoDownmix', description: 'Eac3 Stereo Downmix' },
)

export type Eac3StereoDownmix = Static<typeof Eac3StereoDownmixSchema>

export const Eac3SurroundExModeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED'), Type.Literal('NOT_INDICATED')],
  { ref: 'Eac3SurroundExMode', description: 'Eac3 Surround Ex Mode' },
)

export type Eac3SurroundExMode = Static<typeof Eac3SurroundExModeSchema>

export const Eac3SurroundModeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED'), Type.Literal('NOT_INDICATED')],
  { ref: 'Eac3SurroundMode', description: 'Eac3 Surround Mode' },
)

export type Eac3SurroundMode = Static<typeof Eac3SurroundModeSchema>

export const Eac3SettingsSchema = Type.Object(
  {
    AttenuationControl: Type.Optional(
      Type.Intersect([
        Eac3AttenuationControlSchema,
        Type.Any({
          description:
            'When set to attenuate3Db, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
        }),
      ]),
    ),
    Bitrate: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'Average bitrate in bits/second. Valid bitrates depend on the coding mode.',
        }),
      ]),
    ),
    BitstreamMode: Type.Optional(
      Type.Intersect([
        Eac3BitstreamModeSchema,
        Type.Any({
          description:
            'Specifies the bitstream mode (bsmod) for the emitted E-AC-3 stream. See ATSC A/52-2012 (Annex E) for background on these values.',
        }),
      ]),
    ),
    CodingMode: Type.Optional(
      Type.Intersect([
        Eac3CodingModeSchema,
        Type.Any({ description: 'Dolby Digital Plus coding mode. Determines number of channels.' }),
      ]),
    ),
    DcFilter: Type.Optional(
      Type.Intersect([
        Eac3DcFilterSchema,
        Type.Any({
          description:
            'When set to enabled, activates a DC highpass filter for all input channels.',
        }),
      ]),
    ),
    Dialnorm: Type.Optional(
      Type.Intersect([
        IntegerMin1Max31Schema,
        Type.Any({
          description:
            'Sets the dialnorm for the output. If blank and input audio is Dolby Digital Plus, dialnorm will be passed through.',
        }),
      ]),
    ),
    DrcLine: Type.Optional(
      Type.Intersect([
        Eac3DrcLineSchema,
        Type.Any({ description: 'Sets the Dolby dynamic range compression profile.' }),
      ]),
    ),
    DrcRf: Type.Optional(
      Type.Intersect([
        Eac3DrcRfSchema,
        Type.Any({
          description:
            'Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous signal peaks do not exceed specified levels.',
        }),
      ]),
    ),
    LfeControl: Type.Optional(
      Type.Intersect([
        Eac3LfeControlSchema,
        Type.Any({
          description: 'When encoding 3/2 audio, setting to lfe enables the LFE channel',
        }),
      ]),
    ),
    LfeFilter: Type.Optional(
      Type.Intersect([
        Eac3LfeFilterSchema,
        Type.Any({
          description:
            'When set to enabled, applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with codingMode32 coding mode.',
        }),
      ]),
    ),
    LoRoCenterMixLevel: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'Left only/Right only center mix level. Only used for 3/2 coding mode.',
        }),
      ]),
    ),
    LoRoSurroundMixLevel: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'Left only/Right only surround mix level. Only used for 3/2 coding mode.',
        }),
      ]),
    ),
    LtRtCenterMixLevel: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'Left total/Right total center mix level. Only used for 3/2 coding mode.',
        }),
      ]),
    ),
    LtRtSurroundMixLevel: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'Left total/Right total surround mix level. Only used for 3/2 coding mode.',
        }),
      ]),
    ),
    MetadataControl: Type.Optional(
      Type.Intersect([
        Eac3MetadataControlSchema,
        Type.Any({
          description:
            'When set to followInput, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
        }),
      ]),
    ),
    PassthroughControl: Type.Optional(
      Type.Intersect([
        Eac3PassthroughControlSchema,
        Type.Any({
          description:
            'When set to whenPossible, input DD+ audio will be passed through if it is present on the input. This detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
        }),
      ]),
    ),
    PhaseControl: Type.Optional(
      Type.Intersect([
        Eac3PhaseControlSchema,
        Type.Any({
          description:
            'When set to shift90Degrees, applies a 90-degree phase shift to the surround channels. Only used for 3/2 coding mode.',
        }),
      ]),
    ),
    StereoDownmix: Type.Optional(
      Type.Intersect([
        Eac3StereoDownmixSchema,
        Type.Any({ description: 'Stereo downmix preference. Only used for 3/2 coding mode.' }),
      ]),
    ),
    SurroundExMode: Type.Optional(
      Type.Intersect([
        Eac3SurroundExModeSchema,
        Type.Any({
          description:
            'When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded into the left and right surround channels.',
        }),
      ]),
    ),
    SurroundMode: Type.Optional(
      Type.Intersect([
        Eac3SurroundModeSchema,
        Type.Any({
          description:
            'When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.',
        }),
      ]),
    ),
  },
  { ref: 'Eac3Settings', description: 'Eac3 Settings' },
)

export type Eac3Settings = Static<typeof Eac3SettingsSchema>

export const Mp2CodingModeSchema = Type.Union(
  [Type.Literal('CODING_MODE_1_0'), Type.Literal('CODING_MODE_2_0')],
  { ref: 'Mp2CodingMode', description: 'Mp2 Coding Mode' },
)

export type Mp2CodingMode = Static<typeof Mp2CodingModeSchema>

export const Mp2SettingsSchema = Type.Object(
  {
    Bitrate: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'Average bitrate in bits/second.' })]),
    ),
    CodingMode: Type.Optional(
      Type.Intersect([
        Mp2CodingModeSchema,
        Type.Any({
          description:
            'The MPEG2 Audio coding mode.  Valid values are codingMode10 (for mono) or codingMode20 (for stereo).',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'Sample rate in Hz.' })]),
    ),
  },
  { ref: 'Mp2Settings', description: 'Mp2 Settings' },
)

export type Mp2Settings = Static<typeof Mp2SettingsSchema>

export const PassThroughSettingsSchema = Type.Object(
  {},
  { ref: 'PassThroughSettings', description: 'Pass Through Settings' },
)

export type PassThroughSettings = Static<typeof PassThroughSettingsSchema>

export const WavCodingModeSchema = Type.Union(
  [
    Type.Literal('CODING_MODE_1_0'),
    Type.Literal('CODING_MODE_2_0'),
    Type.Literal('CODING_MODE_4_0'),
    Type.Literal('CODING_MODE_8_0'),
  ],
  { ref: 'WavCodingMode', description: 'Wav Coding Mode' },
)

export type WavCodingMode = Static<typeof WavCodingModeSchema>

export const WavSettingsSchema = Type.Object(
  {
    BitDepth: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'Bits per sample.' })]),
    ),
    CodingMode: Type.Optional(
      Type.Intersect([
        WavCodingModeSchema,
        Type.Any({
          description:
            'The audio coding mode for the WAV audio. The mode determines the number of channels in the audio.',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'Sample rate in Hz.' })]),
    ),
  },
  { ref: 'WavSettings', description: 'Wav Settings' },
)

export type WavSettings = Static<typeof WavSettingsSchema>

export const AudioCodecSettingsSchema = Type.Object(
  {
    AacSettings: Type.Optional(Type.Intersect([AacSettingsSchema, Type.Any()])),
    Ac3Settings: Type.Optional(Type.Intersect([Ac3SettingsSchema, Type.Any()])),
    Eac3AtmosSettings: Type.Optional(Type.Intersect([Eac3AtmosSettingsSchema, Type.Any()])),
    Eac3Settings: Type.Optional(Type.Intersect([Eac3SettingsSchema, Type.Any()])),
    Mp2Settings: Type.Optional(Type.Intersect([Mp2SettingsSchema, Type.Any()])),
    PassThroughSettings: Type.Optional(Type.Intersect([PassThroughSettingsSchema, Type.Any()])),
    WavSettings: Type.Optional(Type.Intersect([WavSettingsSchema, Type.Any()])),
  },
  { ref: 'AudioCodecSettings', description: 'Audio Codec Settings' },
)

export type AudioCodecSettings = Static<typeof AudioCodecSettingsSchema>

export const StringMin1Max35Schema = Type.String({
  ref: '__stringMin1Max35',
  minLength: 1,
  maxLength: 35,
  description: 'Placeholder documentation for __stringMin1Max35',
})

export type StringMin1Max35 = Static<typeof StringMin1Max35Schema>

export const AudioDescriptionLanguageCodeControlSchema = Type.Union(
  [Type.Literal('FOLLOW_INPUT'), Type.Literal('USE_CONFIGURED')],
  {
    ref: 'AudioDescriptionLanguageCodeControl',
    description: 'Audio Description Language Code Control',
  },
)

export type AudioDescriptionLanguageCodeControl = Static<
  typeof AudioDescriptionLanguageCodeControlSchema
>

export const StringMax255Schema = Type.String({
  ref: '__stringMax255',
  maxLength: 255,
  description: 'Placeholder documentation for __stringMax255',
})

export type StringMax255 = Static<typeof StringMax255Schema>

export const IntegerMinNegative60Max6Schema = Type.Integer({
  ref: '__integerMinNegative60Max6',
  minimum: -60,
  maximum: 6,
  description: 'Placeholder documentation for __integerMinNegative60Max6',
})

export type IntegerMinNegative60Max6 = Static<typeof IntegerMinNegative60Max6Schema>

export const IntegerMin0Max15Schema = Type.Integer({
  ref: '__integerMin0Max15',
  minimum: 0,
  maximum: 15,
  description: 'Placeholder documentation for __integerMin0Max15',
})

export type IntegerMin0Max15 = Static<typeof IntegerMin0Max15Schema>

export const InputChannelLevelSchema = Type.Object(
  {
    Gain: Type.Intersect([
      IntegerMinNegative60Max6Schema,
      Type.Any({
        description:
          'Remixing value. Units are in dB and acceptable values are within the range from -60 (mute) and 6 dB.',
      }),
    ]),
    InputChannel: Type.Intersect([
      IntegerMin0Max15Schema,
      Type.Any({ description: 'The index of the input channel used as a source.' }),
    ]),
  },
  { ref: 'InputChannelLevel', description: 'Input Channel Level' },
)

export type InputChannelLevel = Static<typeof InputChannelLevelSchema>

export const ListOfInputChannelLevelSchema = Type.Array(InputChannelLevelSchema, {
  ref: '__listOfInputChannelLevel',
  description: 'Placeholder documentation for __listOfInputChannelLevel',
})

export type ListOfInputChannelLevel = Static<typeof ListOfInputChannelLevelSchema>

export const AudioChannelMappingSchema = Type.Object(
  {
    InputChannelLevels: Type.Intersect([
      ListOfInputChannelLevelSchema,
      Type.Any({
        description:
          'Indices and gain values for each input channel that should be remixed into this output channel.',
      }),
    ]),
    OutputChannel: Type.Intersect([
      IntegerMin0Max7Schema,
      Type.Any({ description: 'The index of the output channel being produced.' }),
    ]),
  },
  { ref: 'AudioChannelMapping', description: 'Audio Channel Mapping' },
)

export type AudioChannelMapping = Static<typeof AudioChannelMappingSchema>

export const ListOfAudioChannelMappingSchema = Type.Array(AudioChannelMappingSchema, {
  ref: '__listOfAudioChannelMapping',
  description: 'Placeholder documentation for __listOfAudioChannelMapping',
})

export type ListOfAudioChannelMapping = Static<typeof ListOfAudioChannelMappingSchema>

export const IntegerMin1Max16Schema = Type.Integer({
  ref: '__integerMin1Max16',
  minimum: 1,
  maximum: 16,
  description: 'Placeholder documentation for __integerMin1Max16',
})

export type IntegerMin1Max16 = Static<typeof IntegerMin1Max16Schema>

export const IntegerMin1Max8Schema = Type.Integer({
  ref: '__integerMin1Max8',
  minimum: 1,
  maximum: 8,
  description: 'Placeholder documentation for __integerMin1Max8',
})

export type IntegerMin1Max8 = Static<typeof IntegerMin1Max8Schema>

export const RemixSettingsSchema = Type.Object(
  {
    ChannelMappings: Type.Intersect([
      ListOfAudioChannelMappingSchema,
      Type.Any({
        description:
          'Mapping of input channels to output channels, with appropriate gain adjustments.',
      }),
    ]),
    ChannelsIn: Type.Optional(
      Type.Intersect([
        IntegerMin1Max16Schema,
        Type.Any({ description: 'Number of input channels to be used.' }),
      ]),
    ),
    ChannelsOut: Type.Optional(
      Type.Intersect([
        IntegerMin1Max8Schema,
        Type.Any({
          description: 'Number of output channels to be produced.\nValid values: 1, 2, 4, 6, 8',
        }),
      ]),
    ),
  },
  { ref: 'RemixSettings', description: 'Remix Settings' },
)

export type RemixSettings = Static<typeof RemixSettingsSchema>

export const AudioDescriptionSchema = Type.Object(
  {
    AudioNormalizationSettings: Type.Optional(
      Type.Intersect([
        AudioNormalizationSettingsSchema,
        Type.Any({ description: 'Advanced audio normalization settings.' }),
      ]),
    ),
    AudioSelectorName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the AudioSelector used as the source for this AudioDescription.',
      }),
    ]),
    AudioType: Type.Optional(
      Type.Intersect([
        AudioTypeSchema,
        Type.Any({
          description:
            'Applies only if audioTypeControl is useConfigured. The values for audioType are defined in ISO-IEC 13818-1.',
        }),
      ]),
    ),
    AudioTypeControl: Type.Optional(
      Type.Intersect([
        AudioDescriptionAudioTypeControlSchema,
        Type.Any({
          description:
            'Determines how audio type is determined.\n  followInput: If the input contains an ISO 639 audioType, then that value is passed through to the output. If the input contains no ISO 639 audioType, the value in Audio Type is included in the output.\n  useConfigured: The value in Audio Type is included in the output.\nNote that this field and audioType are both ignored if inputType is broadcasterMixedAd.',
        }),
      ]),
    ),
    AudioWatermarkingSettings: Type.Optional(
      Type.Intersect([
        AudioWatermarkSettingsSchema,
        Type.Any({
          description:
            'Settings to configure one or more solutions that insert audio watermarks in the audio encode',
        }),
      ]),
    ),
    CodecSettings: Type.Optional(
      Type.Intersect([
        AudioCodecSettingsSchema,
        Type.Any({ description: 'Audio codec settings.' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        StringMin1Max35Schema,
        Type.Any({
          description:
            'RFC 5646 language code representing the language of the audio output track. Only used if languageControlMode is useConfigured, or there is no ISO 639 language code specified in the input.',
        }),
      ]),
    ),
    LanguageCodeControl: Type.Optional(
      Type.Intersect([
        AudioDescriptionLanguageCodeControlSchema,
        Type.Any({
          description:
            'Choosing followInput will cause the ISO 639 language code of the output to follow the ISO 639 language code of the input. The languageCode will be used when useConfigured is set, or when followInput is selected but there is no ISO 639 language code specified by the input.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringMax255Schema,
      Type.Any({
        description:
          'The name of this AudioDescription. Outputs will use this name to uniquely identify this AudioDescription.  Description names should be unique within this Live Event.',
      }),
    ]),
    RemixSettings: Type.Optional(
      Type.Intersect([
        RemixSettingsSchema,
        Type.Any({
          description:
            'Settings that control how input audio channels are remixed into the output audio channels.',
        }),
      ]),
    ),
    StreamName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Used for MS Smooth and Apple HLS outputs. Indicates the name displayed by the player (eg. English, or Director Commentary).',
        }),
      ]),
    ),
  },
  { ref: 'AudioDescription', description: 'Audio Description' },
)

export type AudioDescription = Static<typeof AudioDescriptionSchema>

export const ListOfAudioDescriptionSchema = Type.Array(AudioDescriptionSchema, {
  ref: '__listOfAudioDescription',
  description: 'Placeholder documentation for __listOfAudioDescription',
})

export type ListOfAudioDescription = Static<typeof ListOfAudioDescriptionSchema>

export const AvailBlankingStateSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'AvailBlankingState', description: 'Avail Blanking State' },
)

export type AvailBlankingState = Static<typeof AvailBlankingStateSchema>

export const AvailBlankingSchema = Type.Object(
  {
    AvailBlankingImage: Type.Optional(
      Type.Intersect([
        InputLocationSchema,
        Type.Any({
          description:
            'Blanking image to be used. Leave empty for solid black. Only bmp and png images are supported.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        AvailBlankingStateSchema,
        Type.Any({
          description:
            'When set to enabled, causes video, audio and captions to be blanked when insertion metadata is added.',
        }),
      ]),
    ),
  },
  { ref: 'AvailBlanking', description: 'Avail Blanking' },
)

export type AvailBlanking = Static<typeof AvailBlankingSchema>

export const StringMax256Schema = Type.String({
  ref: '__stringMax256',
  maxLength: 256,
  description: 'Placeholder documentation for __stringMax256',
})

export type StringMax256 = Static<typeof StringMax256Schema>

export const IntegerMinNegative1000Max1000Schema = Type.Integer({
  ref: '__integerMinNegative1000Max1000',
  minimum: -1000,
  maximum: 1000,
  description: 'Placeholder documentation for __integerMinNegative1000Max1000',
})

export type IntegerMinNegative1000Max1000 = Static<typeof IntegerMinNegative1000Max1000Schema>

export const EsamSchema = Type.Object(
  {
    AcquisitionPointId: Type.Intersect([
      StringMax256Schema,
      Type.Any({
        description:
          'Sent as acquisitionPointIdentity to identify the MediaLive channel to the POIS.',
      }),
    ]),
    AdAvailOffset: Type.Optional(
      Type.Intersect([
        IntegerMinNegative1000Max1000Schema,
        Type.Any({
          description:
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
        }),
      ]),
    ),
    PasswordParam: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Documentation update needed' })]),
    ),
    PoisEndpoint: Type.Intersect([
      StringMax2048Schema,
      Type.Any({
        description:
          'The URL of the signal conditioner endpoint on the Placement Opportunity Information System (POIS). MediaLive sends SignalProcessingEvents here when SCTE-35 messages are read.',
      }),
    ]),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Documentation update needed' })]),
    ),
    ZoneIdentity: Type.Optional(
      Type.Intersect([
        StringMax256Schema,
        Type.Any({
          description:
            'Optional data sent as zoneIdentity to identify the MediaLive channel to the POIS.',
        }),
      ]),
    ),
  },
  { ref: 'Esam', description: 'Esam' },
)

export type Esam = Static<typeof EsamSchema>

export const Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema = Type.Union(
  [Type.Literal('FOLLOW'), Type.Literal('IGNORE')],
  {
    ref: 'Scte35SpliceInsertNoRegionalBlackoutBehavior',
    description: 'Scte35 Splice Insert No Regional Blackout Behavior',
  },
)

export type Scte35SpliceInsertNoRegionalBlackoutBehavior = Static<
  typeof Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema
>

export const Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema = Type.Union(
  [Type.Literal('FOLLOW'), Type.Literal('IGNORE')],
  {
    ref: 'Scte35SpliceInsertWebDeliveryAllowedBehavior',
    description: 'Scte35 Splice Insert Web Delivery Allowed Behavior',
  },
)

export type Scte35SpliceInsertWebDeliveryAllowedBehavior = Static<
  typeof Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema
>

export const Scte35SpliceInsertSchema = Type.Object(
  {
    AdAvailOffset: Type.Optional(
      Type.Intersect([
        IntegerMinNegative1000Max1000Schema,
        Type.Any({
          description:
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
        }),
      ]),
    ),
    NoRegionalBlackoutFlag: Type.Optional(
      Type.Intersect([
        Scte35SpliceInsertNoRegionalBlackoutBehaviorSchema,
        Type.Any({
          description:
            'When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
        }),
      ]),
    ),
    WebDeliveryAllowedFlag: Type.Optional(
      Type.Intersect([
        Scte35SpliceInsertWebDeliveryAllowedBehaviorSchema,
        Type.Any({
          description:
            'When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
        }),
      ]),
    ),
  },
  {
    ref: 'Scte35SpliceInsert',
    description:
      'Typical configuration that applies breaks on splice inserts in addition to time signal placement opportunities, breaks, and advertisements.',
  },
)

export type Scte35SpliceInsert = Static<typeof Scte35SpliceInsertSchema>

export const Scte35AposNoRegionalBlackoutBehaviorSchema = Type.Union(
  [Type.Literal('FOLLOW'), Type.Literal('IGNORE')],
  {
    ref: 'Scte35AposNoRegionalBlackoutBehavior',
    description: 'Scte35 Apos No Regional Blackout Behavior',
  },
)

export type Scte35AposNoRegionalBlackoutBehavior = Static<
  typeof Scte35AposNoRegionalBlackoutBehaviorSchema
>

export const Scte35AposWebDeliveryAllowedBehaviorSchema = Type.Union(
  [Type.Literal('FOLLOW'), Type.Literal('IGNORE')],
  {
    ref: 'Scte35AposWebDeliveryAllowedBehavior',
    description: 'Scte35 Apos Web Delivery Allowed Behavior',
  },
)

export type Scte35AposWebDeliveryAllowedBehavior = Static<
  typeof Scte35AposWebDeliveryAllowedBehaviorSchema
>

export const Scte35TimeSignalAposSchema = Type.Object(
  {
    AdAvailOffset: Type.Optional(
      Type.Intersect([
        IntegerMinNegative1000Max1000Schema,
        Type.Any({
          description:
            'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.',
        }),
      ]),
    ),
    NoRegionalBlackoutFlag: Type.Optional(
      Type.Intersect([
        Scte35AposNoRegionalBlackoutBehaviorSchema,
        Type.Any({
          description:
            'When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
        }),
      ]),
    ),
    WebDeliveryAllowedFlag: Type.Optional(
      Type.Intersect([
        Scte35AposWebDeliveryAllowedBehaviorSchema,
        Type.Any({
          description:
            'When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer trigger blackouts or Ad Avail slates',
        }),
      ]),
    ),
  },
  {
    ref: 'Scte35TimeSignalApos',
    description:
      'Atypical configuration that applies segment breaks only on SCTE-35 time signal placement opportunities and breaks.',
  },
)

export type Scte35TimeSignalApos = Static<typeof Scte35TimeSignalAposSchema>

export const AvailSettingsSchema = Type.Object(
  {
    Esam: Type.Optional(Type.Intersect([EsamSchema, Type.Any()])),
    Scte35SpliceInsert: Type.Optional(Type.Intersect([Scte35SpliceInsertSchema, Type.Any()])),
    Scte35TimeSignalApos: Type.Optional(Type.Intersect([Scte35TimeSignalAposSchema, Type.Any()])),
  },
  { ref: 'AvailSettings', description: 'Avail Settings' },
)

export type AvailSettings = Static<typeof AvailSettingsSchema>

export const AvailConfigurationSchema = Type.Object(
  {
    AvailSettings: Type.Optional(
      Type.Intersect([
        AvailSettingsSchema,
        Type.Any({
          description:
            'Controls how SCTE-35 messages create cues. Splice Insert mode treats all segmentation signals traditionally. With Time Signal APOS mode only Time Signal Placement Opportunity and Break messages create segment breaks. With ESAM mode, signals are forwarded to an ESAM server for possible update.',
        }),
      ]),
    ),
  },
  { ref: 'AvailConfiguration', description: 'Avail Configuration' },
)

export type AvailConfiguration = Static<typeof AvailConfigurationSchema>

export const BlackoutSlateNetworkEndBlackoutSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'BlackoutSlateNetworkEndBlackout', description: 'Blackout Slate Network End Blackout' },
)

export type BlackoutSlateNetworkEndBlackout = Static<typeof BlackoutSlateNetworkEndBlackoutSchema>

export const StringMin34Max34Schema = Type.String({
  ref: '__stringMin34Max34',
  minLength: 34,
  maxLength: 34,
  description: 'Placeholder documentation for __stringMin34Max34',
})

export type StringMin34Max34 = Static<typeof StringMin34Max34Schema>

export const BlackoutSlateStateSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'BlackoutSlateState', description: 'Blackout Slate State' },
)

export type BlackoutSlateState = Static<typeof BlackoutSlateStateSchema>

export const BlackoutSlateSchema = Type.Object(
  {
    BlackoutSlateImage: Type.Optional(
      Type.Intersect([
        InputLocationSchema,
        Type.Any({
          description:
            'Blackout slate image to be used. Leave empty for solid black. Only bmp and png images are supported.',
        }),
      ]),
    ),
    NetworkEndBlackout: Type.Optional(
      Type.Intersect([
        BlackoutSlateNetworkEndBlackoutSchema,
        Type.Any({
          description:
            'Setting to enabled causes the encoder to blackout the video, audio, and captions, and raise the "Network Blackout Image" slate when an SCTE104/35 Network End Segmentation Descriptor is encountered. The blackout will be lifted when the Network Start Segmentation Descriptor is encountered. The Network End and Network Start descriptors must contain a network ID that matches the value entered in "Network ID".',
        }),
      ]),
    ),
    NetworkEndBlackoutImage: Type.Optional(
      Type.Intersect([
        InputLocationSchema,
        Type.Any({
          description:
            'Path to local file to use as Network End Blackout image. Image will be scaled to fill the entire output raster.',
        }),
      ]),
    ),
    NetworkId: Type.Optional(
      Type.Intersect([
        StringMin34Max34Schema,
        Type.Any({
          description:
            'Provides Network ID that matches EIDR ID format (e.g., "10.XXXX/XXXX-XXXX-XXXX-XXXX-XXXX-C").',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        BlackoutSlateStateSchema,
        Type.Any({
          description:
            'When set to enabled, causes video, audio and captions to be blanked when indicated by program metadata.',
        }),
      ]),
    ),
  },
  { ref: 'BlackoutSlate', description: 'Blackout Slate' },
)

export type BlackoutSlate = Static<typeof BlackoutSlateSchema>

export const AccessibilityTypeSchema = Type.Union(
  [
    Type.Literal('DOES_NOT_IMPLEMENT_ACCESSIBILITY_FEATURES'),
    Type.Literal('IMPLEMENTS_ACCESSIBILITY_FEATURES'),
  ],
  { ref: 'AccessibilityType', description: 'Accessibility Type' },
)

export type AccessibilityType = Static<typeof AccessibilityTypeSchema>

export const AribDestinationSettingsSchema = Type.Object(
  {},
  { ref: 'AribDestinationSettings', description: 'Arib Destination Settings' },
)

export type AribDestinationSettings = Static<typeof AribDestinationSettingsSchema>

export const BurnInAlignmentSchema = Type.Union(
  [Type.Literal('CENTERED'), Type.Literal('LEFT'), Type.Literal('SMART')],
  { ref: 'BurnInAlignment', description: 'Burn In Alignment' },
)

export type BurnInAlignment = Static<typeof BurnInAlignmentSchema>

export const BurnInBackgroundColorSchema = Type.Union(
  [Type.Literal('BLACK'), Type.Literal('NONE'), Type.Literal('WHITE')],
  { ref: 'BurnInBackgroundColor', description: 'Burn In Background Color' },
)

export type BurnInBackgroundColor = Static<typeof BurnInBackgroundColorSchema>

export const BurnInFontColorSchema = Type.Union(
  [
    Type.Literal('BLACK'),
    Type.Literal('BLUE'),
    Type.Literal('GREEN'),
    Type.Literal('RED'),
    Type.Literal('WHITE'),
    Type.Literal('YELLOW'),
  ],
  { ref: 'BurnInFontColor', description: 'Burn In Font Color' },
)

export type BurnInFontColor = Static<typeof BurnInFontColorSchema>

export const IntegerMin96Max600Schema = Type.Integer({
  ref: '__integerMin96Max600',
  minimum: 96,
  maximum: 600,
  description: 'Placeholder documentation for __integerMin96Max600',
})

export type IntegerMin96Max600 = Static<typeof IntegerMin96Max600Schema>

export const BurnInOutlineColorSchema = Type.Union(
  [
    Type.Literal('BLACK'),
    Type.Literal('BLUE'),
    Type.Literal('GREEN'),
    Type.Literal('RED'),
    Type.Literal('WHITE'),
    Type.Literal('YELLOW'),
  ],
  { ref: 'BurnInOutlineColor', description: 'Burn In Outline Color' },
)

export type BurnInOutlineColor = Static<typeof BurnInOutlineColorSchema>

export const IntegerMin0Max10Schema = Type.Integer({
  ref: '__integerMin0Max10',
  minimum: 0,
  maximum: 10,
  description: 'Placeholder documentation for __integerMin0Max10',
})

export type IntegerMin0Max10 = Static<typeof IntegerMin0Max10Schema>

export const BurnInShadowColorSchema = Type.Union(
  [Type.Literal('BLACK'), Type.Literal('NONE'), Type.Literal('WHITE')],
  { ref: 'BurnInShadowColor', description: 'Burn In Shadow Color' },
)

export type BurnInShadowColor = Static<typeof BurnInShadowColorSchema>

export const IntegerSchema = Type.Integer({
  ref: '__integer',
  description: 'Placeholder documentation for __integer',
})

export type Integer = Static<typeof IntegerSchema>

export const BurnInTeletextGridControlSchema = Type.Union(
  [Type.Literal('FIXED'), Type.Literal('SCALED')],
  { ref: 'BurnInTeletextGridControl', description: 'Burn In Teletext Grid Control' },
)

export type BurnInTeletextGridControl = Static<typeof BurnInTeletextGridControlSchema>

export const BurnInDestinationSettingsSchema = Type.Object(
  {
    Alignment: Type.Optional(
      Type.Intersect([
        BurnInAlignmentSchema,
        Type.Any({
          description:
            'If no explicit xPosition or yPosition is provided, setting alignment to centered will place the captions at the bottom center of the output. Similarly, setting a left alignment will align captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Selecting "smart" justification will left-justify live subtitles and center-justify pre-recorded subtitles.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    BackgroundColor: Type.Optional(
      Type.Intersect([
        BurnInBackgroundColorSchema,
        Type.Any({
          description:
            'Specifies the color of the rectangle behind the captions.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    BackgroundOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specifies the opacity of the background rectangle. 255 is opaque; 0 is transparent. Leaving this parameter out is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    Font: Type.Optional(
      Type.Intersect([
        InputLocationSchema,
        Type.Any({
          description:
            "External font file used for caption burn-in. File extension must be 'ttf' or 'tte'.  Although the user can select output fonts for many different types of input captions,  embedded, STL and teletext sources use a strict grid system. Using external fonts with these caption sources could cause unexpected display of proportional fonts.  All burn-in and DVB-Sub font settings must match.",
        }),
      ]),
    ),
    FontColor: Type.Optional(
      Type.Intersect([
        BurnInFontColorSchema,
        Type.Any({
          description:
            'Specifies the color of the burned-in captions.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    FontOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specifies the opacity of the burned-in captions. 255 is opaque; 0 is transparent.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    FontResolution: Type.Optional(
      Type.Intersect([
        IntegerMin96Max600Schema,
        Type.Any({
          description:
            'Font resolution in DPI (dots per inch); default is 96 dpi.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    FontSize: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "When set to 'auto' fontSize will scale depending on the size of the output.  Giving a positive integer will specify the exact font size in points.  All burn-in and DVB-Sub font settings must match.",
        }),
      ]),
    ),
    OutlineColor: Type.Optional(
      Type.Intersect([
        BurnInOutlineColorSchema,
        Type.Any({
          description:
            'Specifies font outline color. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    OutlineSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max10Schema,
        Type.Any({
          description:
            'Specifies font outline size in pixels. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    ShadowColor: Type.Optional(
      Type.Intersect([
        BurnInShadowColorSchema,
        Type.Any({
          description:
            'Specifies the color of the shadow cast by the captions.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    ShadowOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specifies the opacity of the shadow. 255 is opaque; 0 is transparent. Leaving this parameter out is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    ShadowXOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the horizontal offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    ShadowYOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    TeletextGridControl: Type.Optional(
      Type.Intersect([
        BurnInTeletextGridControlSchema,
        Type.Any({
          description:
            'Controls whether a fixed grid size will be used to generate the output subtitles bitmap. Only applicable for Teletext inputs and DVB-Sub/Burn-in outputs.',
        }),
      ]),
    ),
    XPosition: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Specifies the horizontal position of the caption relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit xPosition is provided, the horizontal caption position will be determined by the alignment parameter.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    YPosition: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Specifies the vertical position of the caption relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit yPosition is provided, the caption will be positioned towards the bottom of the output.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
  },
  { ref: 'BurnInDestinationSettings', description: 'Burn In Destination Settings' },
)

export type BurnInDestinationSettings = Static<typeof BurnInDestinationSettingsSchema>

export const DvbSubDestinationAlignmentSchema = Type.Union(
  [Type.Literal('CENTERED'), Type.Literal('LEFT'), Type.Literal('SMART')],
  { ref: 'DvbSubDestinationAlignment', description: 'Dvb Sub Destination Alignment' },
)

export type DvbSubDestinationAlignment = Static<typeof DvbSubDestinationAlignmentSchema>

export const DvbSubDestinationBackgroundColorSchema = Type.Union(
  [Type.Literal('BLACK'), Type.Literal('NONE'), Type.Literal('WHITE')],
  { ref: 'DvbSubDestinationBackgroundColor', description: 'Dvb Sub Destination Background Color' },
)

export type DvbSubDestinationBackgroundColor = Static<typeof DvbSubDestinationBackgroundColorSchema>

export const DvbSubDestinationFontColorSchema = Type.Union(
  [
    Type.Literal('BLACK'),
    Type.Literal('BLUE'),
    Type.Literal('GREEN'),
    Type.Literal('RED'),
    Type.Literal('WHITE'),
    Type.Literal('YELLOW'),
  ],
  { ref: 'DvbSubDestinationFontColor', description: 'Dvb Sub Destination Font Color' },
)

export type DvbSubDestinationFontColor = Static<typeof DvbSubDestinationFontColorSchema>

export const DvbSubDestinationOutlineColorSchema = Type.Union(
  [
    Type.Literal('BLACK'),
    Type.Literal('BLUE'),
    Type.Literal('GREEN'),
    Type.Literal('RED'),
    Type.Literal('WHITE'),
    Type.Literal('YELLOW'),
  ],
  { ref: 'DvbSubDestinationOutlineColor', description: 'Dvb Sub Destination Outline Color' },
)

export type DvbSubDestinationOutlineColor = Static<typeof DvbSubDestinationOutlineColorSchema>

export const DvbSubDestinationShadowColorSchema = Type.Union(
  [Type.Literal('BLACK'), Type.Literal('NONE'), Type.Literal('WHITE')],
  { ref: 'DvbSubDestinationShadowColor', description: 'Dvb Sub Destination Shadow Color' },
)

export type DvbSubDestinationShadowColor = Static<typeof DvbSubDestinationShadowColorSchema>

export const DvbSubDestinationTeletextGridControlSchema = Type.Union(
  [Type.Literal('FIXED'), Type.Literal('SCALED')],
  {
    ref: 'DvbSubDestinationTeletextGridControl',
    description: 'Dvb Sub Destination Teletext Grid Control',
  },
)

export type DvbSubDestinationTeletextGridControl = Static<
  typeof DvbSubDestinationTeletextGridControlSchema
>

export const DvbSubDestinationSettingsSchema = Type.Object(
  {
    Alignment: Type.Optional(
      Type.Intersect([
        DvbSubDestinationAlignmentSchema,
        Type.Any({
          description:
            'If no explicit xPosition or yPosition is provided, setting alignment to centered will place the captions at the bottom center of the output. Similarly, setting a left alignment will align captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Selecting "smart" justification will left-justify live subtitles and center-justify pre-recorded subtitles.  This option is not valid for source captions that are STL or 608/embedded.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    BackgroundColor: Type.Optional(
      Type.Intersect([
        DvbSubDestinationBackgroundColorSchema,
        Type.Any({
          description:
            'Specifies the color of the rectangle behind the captions.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    BackgroundOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specifies the opacity of the background rectangle. 255 is opaque; 0 is transparent. Leaving this parameter blank is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    Font: Type.Optional(
      Type.Intersect([
        InputLocationSchema,
        Type.Any({
          description:
            "External font file used for caption burn-in. File extension must be 'ttf' or 'tte'.  Although the user can select output fonts for many different types of input captions, embedded, STL and teletext sources use a strict grid system. Using external fonts with these caption sources could cause unexpected display of proportional fonts.  All burn-in and DVB-Sub font settings must match.",
        }),
      ]),
    ),
    FontColor: Type.Optional(
      Type.Intersect([
        DvbSubDestinationFontColorSchema,
        Type.Any({
          description:
            'Specifies the color of the burned-in captions.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    FontOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specifies the opacity of the burned-in captions. 255 is opaque; 0 is transparent.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    FontResolution: Type.Optional(
      Type.Intersect([
        IntegerMin96Max600Schema,
        Type.Any({
          description:
            'Font resolution in DPI (dots per inch); default is 96 dpi.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    FontSize: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'When set to auto fontSize will scale depending on the size of the output.  Giving a positive integer will specify the exact font size in points.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    OutlineColor: Type.Optional(
      Type.Intersect([
        DvbSubDestinationOutlineColorSchema,
        Type.Any({
          description:
            'Specifies font outline color. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    OutlineSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Max10Schema,
        Type.Any({
          description:
            'Specifies font outline size in pixels. This option is not valid for source captions that are either 608/embedded or teletext. These source settings are already pre-defined by the caption stream. All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    ShadowColor: Type.Optional(
      Type.Intersect([
        DvbSubDestinationShadowColorSchema,
        Type.Any({
          description:
            'Specifies the color of the shadow cast by the captions.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    ShadowOpacity: Type.Optional(
      Type.Intersect([
        IntegerMin0Max255Schema,
        Type.Any({
          description:
            'Specifies the opacity of the shadow. 255 is opaque; 0 is transparent. Leaving this parameter blank is equivalent to setting it to 0 (transparent).  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    ShadowXOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the horizontal offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    ShadowYOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    TeletextGridControl: Type.Optional(
      Type.Intersect([
        DvbSubDestinationTeletextGridControlSchema,
        Type.Any({
          description:
            'Controls whether a fixed grid size will be used to generate the output subtitles bitmap. Only applicable for Teletext inputs and DVB-Sub/Burn-in outputs.',
        }),
      ]),
    ),
    XPosition: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Specifies the horizontal position of the caption relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit xPosition is provided, the horizontal caption position will be determined by the alignment parameter.  This option is not valid for source captions that are STL, 608/embedded or teletext. These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
    YPosition: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Specifies the vertical position of the caption relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit yPosition is provided, the caption will be positioned towards the bottom of the output.  This option is not valid for source captions that are STL, 608/embedded or teletext.  These source settings are already pre-defined by the caption stream.  All burn-in and DVB-Sub font settings must match.',
        }),
      ]),
    ),
  },
  { ref: 'DvbSubDestinationSettings', description: 'Dvb Sub Destination Settings' },
)

export type DvbSubDestinationSettings = Static<typeof DvbSubDestinationSettingsSchema>

export const StringMax1000Schema = Type.String({
  ref: '__stringMax1000',
  maxLength: 1000,
  description: 'Placeholder documentation for __stringMax1000',
})

export type StringMax1000 = Static<typeof StringMax1000Schema>

export const EbuTtDFillLineGapControlSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'EbuTtDFillLineGapControl', description: 'Ebu Tt DFill Line Gap Control' },
)

export type EbuTtDFillLineGapControl = Static<typeof EbuTtDFillLineGapControlSchema>

export const EbuTtDDestinationStyleControlSchema = Type.Union(
  [Type.Literal('EXCLUDE'), Type.Literal('INCLUDE')],
  { ref: 'EbuTtDDestinationStyleControl', description: 'Ebu Tt DDestination Style Control' },
)

export type EbuTtDDestinationStyleControl = Static<typeof EbuTtDDestinationStyleControlSchema>

export const EbuTtDDestinationSettingsSchema = Type.Object(
  {
    CopyrightHolder: Type.Optional(
      Type.Intersect([
        StringMax1000Schema,
        Type.Any({
          description:
            'Complete this field if you want to include the name of the copyright holder in the copyright tag in the captions metadata.',
        }),
      ]),
    ),
    FillLineGap: Type.Optional(
      Type.Intersect([
        EbuTtDFillLineGapControlSchema,
        Type.Any({
          description:
            'Specifies how to handle the gap between the lines (in multi-line captions).\n\n- enabled: Fill with the captions background color (as specified in the input captions).\n- disabled: Leave the gap unfilled.',
        }),
      ]),
    ),
    FontFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the font family to include in the font data attached to the EBU-TT captions. Valid only if styleControl is set to include. If you leave this field empty, the font family is set to "monospaced". (If styleControl is set to exclude, the font family is always set to "monospaced".)\n\nYou specify only the font family. All other style information (color, bold, position and so on) is copied from the input captions. The size is always set to 100% to allow the downstream player to choose the size.\n\n- Enter a list of font families, as a comma-separated list of font names, in order of preference. The name can be a font family (such as “Arial”), or a generic font family (such as “serif”), or “default” (to let the downstream player choose the font).\n- Leave blank to set the family to “monospace”.',
        }),
      ]),
    ),
    StyleControl: Type.Optional(
      Type.Intersect([
        EbuTtDDestinationStyleControlSchema,
        Type.Any({
          description:
            'Specifies the style information (font color, font position, and so on) to include in the font data that is attached to the EBU-TT captions.\n\n- include: Take the style information (font color, font position, and so on) from the source captions and include that information in the font data attached to the EBU-TT captions. This option is valid only if the source captions are Embedded or Teletext.\n- exclude: In the font data attached to the EBU-TT captions, set the font family to "monospaced". Do not include any other style information.',
        }),
      ]),
    ),
  },
  { ref: 'EbuTtDDestinationSettings', description: 'Ebu Tt DDestination Settings' },
)

export type EbuTtDDestinationSettings = Static<typeof EbuTtDDestinationSettingsSchema>

export const EmbeddedDestinationSettingsSchema = Type.Object(
  {},
  { ref: 'EmbeddedDestinationSettings', description: 'Embedded Destination Settings' },
)

export type EmbeddedDestinationSettings = Static<typeof EmbeddedDestinationSettingsSchema>

export const EmbeddedPlusScte20DestinationSettingsSchema = Type.Object(
  {},
  {
    ref: 'EmbeddedPlusScte20DestinationSettings',
    description: 'Embedded Plus Scte20 Destination Settings',
  },
)

export type EmbeddedPlusScte20DestinationSettings = Static<
  typeof EmbeddedPlusScte20DestinationSettingsSchema
>

export const RtmpCaptionInfoDestinationSettingsSchema = Type.Object(
  {},
  {
    ref: 'RtmpCaptionInfoDestinationSettings',
    description: 'Rtmp Caption Info Destination Settings',
  },
)

export type RtmpCaptionInfoDestinationSettings = Static<
  typeof RtmpCaptionInfoDestinationSettingsSchema
>

export const Scte20PlusEmbeddedDestinationSettingsSchema = Type.Object(
  {},
  {
    ref: 'Scte20PlusEmbeddedDestinationSettings',
    description: 'Scte20 Plus Embedded Destination Settings',
  },
)

export type Scte20PlusEmbeddedDestinationSettings = Static<
  typeof Scte20PlusEmbeddedDestinationSettingsSchema
>

export const Scte27DestinationSettingsSchema = Type.Object(
  {},
  { ref: 'Scte27DestinationSettings', description: 'Scte27 Destination Settings' },
)

export type Scte27DestinationSettings = Static<typeof Scte27DestinationSettingsSchema>

export const SmpteTtDestinationSettingsSchema = Type.Object(
  {},
  { ref: 'SmpteTtDestinationSettings', description: 'Smpte Tt Destination Settings' },
)

export type SmpteTtDestinationSettings = Static<typeof SmpteTtDestinationSettingsSchema>

export const TeletextDestinationSettingsSchema = Type.Object(
  {},
  { ref: 'TeletextDestinationSettings', description: 'Teletext Destination Settings' },
)

export type TeletextDestinationSettings = Static<typeof TeletextDestinationSettingsSchema>

export const TtmlDestinationStyleControlSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('USE_CONFIGURED')],
  { ref: 'TtmlDestinationStyleControl', description: 'Ttml Destination Style Control' },
)

export type TtmlDestinationStyleControl = Static<typeof TtmlDestinationStyleControlSchema>

export const TtmlDestinationSettingsSchema = Type.Object(
  {
    StyleControl: Type.Optional(
      Type.Intersect([
        TtmlDestinationStyleControlSchema,
        Type.Any({
          description:
            'This field is not currently supported and will not affect the output styling. Leave the default value.',
        }),
      ]),
    ),
  },
  { ref: 'TtmlDestinationSettings', description: 'Ttml Destination Settings' },
)

export type TtmlDestinationSettings = Static<typeof TtmlDestinationSettingsSchema>

export const WebvttDestinationStyleControlSchema = Type.Union(
  [Type.Literal('NO_STYLE_DATA'), Type.Literal('PASSTHROUGH')],
  { ref: 'WebvttDestinationStyleControl', description: 'Webvtt Destination Style Control' },
)

export type WebvttDestinationStyleControl = Static<typeof WebvttDestinationStyleControlSchema>

export const WebvttDestinationSettingsSchema = Type.Object(
  {
    StyleControl: Type.Optional(
      Type.Intersect([
        WebvttDestinationStyleControlSchema,
        Type.Any({
          description:
            "Controls whether the color and position of the source captions is passed through to the WebVTT output captions.  PASSTHROUGH - Valid only if the source captions are EMBEDDED or TELETEXT.  NO_STYLE_DATA - Don't pass through the style. The output captions will not contain any font styling information.",
        }),
      ]),
    ),
  },
  { ref: 'WebvttDestinationSettings', description: 'Webvtt Destination Settings' },
)

export type WebvttDestinationSettings = Static<typeof WebvttDestinationSettingsSchema>

export const CaptionDestinationSettingsSchema = Type.Object(
  {
    AribDestinationSettings: Type.Optional(
      Type.Intersect([AribDestinationSettingsSchema, Type.Any()]),
    ),
    BurnInDestinationSettings: Type.Optional(
      Type.Intersect([BurnInDestinationSettingsSchema, Type.Any()]),
    ),
    DvbSubDestinationSettings: Type.Optional(
      Type.Intersect([DvbSubDestinationSettingsSchema, Type.Any()]),
    ),
    EbuTtDDestinationSettings: Type.Optional(
      Type.Intersect([EbuTtDDestinationSettingsSchema, Type.Any()]),
    ),
    EmbeddedDestinationSettings: Type.Optional(
      Type.Intersect([EmbeddedDestinationSettingsSchema, Type.Any()]),
    ),
    EmbeddedPlusScte20DestinationSettings: Type.Optional(
      Type.Intersect([EmbeddedPlusScte20DestinationSettingsSchema, Type.Any()]),
    ),
    RtmpCaptionInfoDestinationSettings: Type.Optional(
      Type.Intersect([RtmpCaptionInfoDestinationSettingsSchema, Type.Any()]),
    ),
    Scte20PlusEmbeddedDestinationSettings: Type.Optional(
      Type.Intersect([Scte20PlusEmbeddedDestinationSettingsSchema, Type.Any()]),
    ),
    Scte27DestinationSettings: Type.Optional(
      Type.Intersect([Scte27DestinationSettingsSchema, Type.Any()]),
    ),
    SmpteTtDestinationSettings: Type.Optional(
      Type.Intersect([SmpteTtDestinationSettingsSchema, Type.Any()]),
    ),
    TeletextDestinationSettings: Type.Optional(
      Type.Intersect([TeletextDestinationSettingsSchema, Type.Any()]),
    ),
    TtmlDestinationSettings: Type.Optional(
      Type.Intersect([TtmlDestinationSettingsSchema, Type.Any()]),
    ),
    WebvttDestinationSettings: Type.Optional(
      Type.Intersect([WebvttDestinationSettingsSchema, Type.Any()]),
    ),
  },
  { ref: 'CaptionDestinationSettings', description: 'Caption Destination Settings' },
)

export type CaptionDestinationSettings = Static<typeof CaptionDestinationSettingsSchema>

export const CaptionDescriptionSchema = Type.Object(
  {
    Accessibility: Type.Optional(
      Type.Intersect([
        AccessibilityTypeSchema,
        Type.Any({
          description:
            'Indicates whether the caption track implements accessibility features such as written descriptions of spoken dialog, music, and sounds.',
        }),
      ]),
    ),
    CaptionSelectorName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies which input caption selector to use as a caption source when generating output captions. This field should match a captionSelector name.',
      }),
    ]),
    DestinationSettings: Type.Optional(
      Type.Intersect([
        CaptionDestinationSettingsSchema,
        Type.Any({
          description:
            'Additional settings for captions destination that depend on the destination type.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'ISO 639-2 three-digit code: http://www.loc.gov/standards/iso639-2/',
        }),
      ]),
    ),
    LanguageDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Human readable information to indicate captions available for players (eg. English, or Spanish).',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Name of the caption description.  Used to associate a caption description with an output.  Names must be unique within an event.',
      }),
    ]),
  },
  { ref: 'CaptionDescription', description: 'Caption Description' },
)

export type CaptionDescription = Static<typeof CaptionDescriptionSchema>

export const ListOfCaptionDescriptionSchema = Type.Array(CaptionDescriptionSchema, {
  ref: '__listOfCaptionDescription',
  description: 'Placeholder documentation for __listOfCaptionDescription',
})

export type ListOfCaptionDescription = Static<typeof ListOfCaptionDescriptionSchema>

export const FeatureActivationsInputPrepareScheduleActionsSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'FeatureActivationsInputPrepareScheduleActions',
    description: 'Feature Activations Input Prepare Schedule Actions',
  },
)

export type FeatureActivationsInputPrepareScheduleActions = Static<
  typeof FeatureActivationsInputPrepareScheduleActionsSchema
>

export const FeatureActivationsSchema = Type.Object(
  {
    InputPrepareScheduleActions: Type.Optional(
      Type.Intersect([
        FeatureActivationsInputPrepareScheduleActionsSchema,
        Type.Any({
          description:
            'Enables the Input Prepare feature. You can create Input Prepare actions in the schedule only if this feature is enabled.\nIf you disable the feature on an existing schedule, make sure that you first delete all input prepare actions from the schedule.',
        }),
      ]),
    ),
  },
  { ref: 'FeatureActivations', description: 'Feature Activations' },
)

export type FeatureActivations = Static<typeof FeatureActivationsSchema>

export const IntegerMinNegative60Max60Schema = Type.Integer({
  ref: '__integerMinNegative60Max60',
  minimum: -60,
  maximum: 60,
  description: 'Placeholder documentation for __integerMinNegative60Max60',
})

export type IntegerMinNegative60Max60 = Static<typeof IntegerMinNegative60Max60Schema>

export const GlobalConfigurationInputEndActionSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('SWITCH_AND_LOOP_INPUTS')],
  {
    ref: 'GlobalConfigurationInputEndAction',
    description: 'Global Configuration Input End Action',
  },
)

export type GlobalConfigurationInputEndAction = Static<
  typeof GlobalConfigurationInputEndActionSchema
>

export const IntegerMin0Max1000000Schema = Type.Integer({
  ref: '__integerMin0Max1000000',
  minimum: 0,
  maximum: 1000000,
  description: 'Placeholder documentation for __integerMin0Max1000000',
})

export type IntegerMin0Max1000000 = Static<typeof IntegerMin0Max1000000Schema>

export const StringMin6Max6Schema = Type.String({
  ref: '__stringMin6Max6',
  minLength: 6,
  maxLength: 6,
  description: 'Placeholder documentation for __stringMin6Max6',
})

export type StringMin6Max6 = Static<typeof StringMin6Max6Schema>

export const InputLossImageTypeSchema = Type.Union([Type.Literal('COLOR'), Type.Literal('SLATE')], {
  ref: 'InputLossImageType',
  description: 'Input Loss Image Type',
})

export type InputLossImageType = Static<typeof InputLossImageTypeSchema>

export const InputLossBehaviorSchema = Type.Object(
  {
    BlackFrameMsec: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1000000Schema,
        Type.Any({ description: 'Documentation update needed' }),
      ]),
    ),
    InputLossImageColor: Type.Optional(
      Type.Intersect([
        StringMin6Max6Schema,
        Type.Any({
          description:
            'When input loss image type is "color" this field specifies the color to use. Value: 6 hex characters representing the values of RGB.',
        }),
      ]),
    ),
    InputLossImageSlate: Type.Optional(
      Type.Intersect([
        InputLocationSchema,
        Type.Any({
          description:
            'When input loss image type is "slate" these fields specify the parameters for accessing the slate.',
        }),
      ]),
    ),
    InputLossImageType: Type.Optional(
      Type.Intersect([
        InputLossImageTypeSchema,
        Type.Any({
          description:
            'Indicates whether to substitute a solid color or a slate into the output after input loss exceeds blackFrameMsec.',
        }),
      ]),
    ),
    RepeatFrameMsec: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1000000Schema,
        Type.Any({ description: 'Documentation update needed' }),
      ]),
    ),
  },
  { ref: 'InputLossBehavior', description: 'Input Loss Behavior' },
)

export type InputLossBehavior = Static<typeof InputLossBehaviorSchema>

export const GlobalConfigurationOutputLockingModeSchema = Type.Union(
  [Type.Literal('EPOCH_LOCKING'), Type.Literal('PIPELINE_LOCKING')],
  {
    ref: 'GlobalConfigurationOutputLockingMode',
    description: 'Global Configuration Output Locking Mode',
  },
)

export type GlobalConfigurationOutputLockingMode = Static<
  typeof GlobalConfigurationOutputLockingModeSchema
>

export const GlobalConfigurationOutputTimingSourceSchema = Type.Union(
  [Type.Literal('INPUT_CLOCK'), Type.Literal('SYSTEM_CLOCK')],
  {
    ref: 'GlobalConfigurationOutputTimingSource',
    description: 'Global Configuration Output Timing Source',
  },
)

export type GlobalConfigurationOutputTimingSource = Static<
  typeof GlobalConfigurationOutputTimingSourceSchema
>

export const GlobalConfigurationLowFramerateInputsSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'GlobalConfigurationLowFramerateInputs',
    description: 'Global Configuration Low Framerate Inputs',
  },
)

export type GlobalConfigurationLowFramerateInputs = Static<
  typeof GlobalConfigurationLowFramerateInputsSchema
>

export const GlobalConfigurationSchema = Type.Object(
  {
    InitialAudioGain: Type.Optional(
      Type.Intersect([
        IntegerMinNegative60Max60Schema,
        Type.Any({ description: 'Value to set the initial audio gain for the Live Event.' }),
      ]),
    ),
    InputEndAction: Type.Optional(
      Type.Intersect([
        GlobalConfigurationInputEndActionSchema,
        Type.Any({
          description:
            'Indicates the action to take when the current input completes (e.g. end-of-file). When switchAndLoopInputs is configured the encoder will restart at the beginning of the first input.  When "none" is configured the encoder will transcode either black, a solid color, or a user specified slate images per the "Input Loss Behavior" configuration until the next input switch occurs (which is controlled through the Channel Schedule API).',
        }),
      ]),
    ),
    InputLossBehavior: Type.Optional(
      Type.Intersect([
        InputLossBehaviorSchema,
        Type.Any({ description: 'Settings for system actions when input is lost.' }),
      ]),
    ),
    OutputLockingMode: Type.Optional(
      Type.Intersect([
        GlobalConfigurationOutputLockingModeSchema,
        Type.Any({
          description:
            'Indicates how MediaLive pipelines are synchronized.\n\nPIPELINE_LOCKING - MediaLive will attempt to synchronize the output of each pipeline to the other.\nEPOCH_LOCKING - MediaLive will attempt to synchronize the output of each pipeline to the Unix epoch.',
        }),
      ]),
    ),
    OutputTimingSource: Type.Optional(
      Type.Intersect([
        GlobalConfigurationOutputTimingSourceSchema,
        Type.Any({
          description:
            'Indicates whether the rate of frames emitted by the Live encoder should be paced by its system clock (which optionally may be locked to another source via NTP) or should be locked to the clock of the source that is providing the input stream.',
        }),
      ]),
    ),
    SupportLowFramerateInputs: Type.Optional(
      Type.Intersect([
        GlobalConfigurationLowFramerateInputsSchema,
        Type.Any({
          description:
            'Adjusts video input buffer for streams with very low video framerates. This is commonly set to enabled for music channels with less than one video frame per second.',
        }),
      ]),
    ),
  },
  { ref: 'GlobalConfiguration', description: 'Global Configuration' },
)

export type GlobalConfiguration = Static<typeof GlobalConfigurationSchema>

export const MotionGraphicsInsertionSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'MotionGraphicsInsertion', description: 'Motion Graphics Insertion' },
)

export type MotionGraphicsInsertion = Static<typeof MotionGraphicsInsertionSchema>

export const HtmlMotionGraphicsSettingsSchema = Type.Object(
  {},
  { ref: 'HtmlMotionGraphicsSettings', description: 'Html Motion Graphics Settings' },
)

export type HtmlMotionGraphicsSettings = Static<typeof HtmlMotionGraphicsSettingsSchema>

export const MotionGraphicsSettingsSchema = Type.Object(
  {
    HtmlMotionGraphicsSettings: Type.Optional(
      Type.Intersect([HtmlMotionGraphicsSettingsSchema, Type.Any()]),
    ),
  },
  { ref: 'MotionGraphicsSettings', description: 'Motion Graphics Settings' },
)

export type MotionGraphicsSettings = Static<typeof MotionGraphicsSettingsSchema>

export const MotionGraphicsConfigurationSchema = Type.Object(
  {
    MotionGraphicsInsertion: Type.Optional(
      Type.Intersect([MotionGraphicsInsertionSchema, Type.Any()]),
    ),
    MotionGraphicsSettings: Type.Intersect([
      MotionGraphicsSettingsSchema,
      Type.Any({ description: 'Motion Graphics Settings' }),
    ]),
  },
  { ref: 'MotionGraphicsConfiguration', description: 'Motion Graphics Configuration' },
)

export type MotionGraphicsConfiguration = Static<typeof MotionGraphicsConfigurationSchema>

export const NielsenPcmToId3TaggingStateSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'NielsenPcmToId3TaggingState', description: 'State of Nielsen PCM to ID3 tagging' },
)

export type NielsenPcmToId3TaggingState = Static<typeof NielsenPcmToId3TaggingStateSchema>

export const NielsenConfigurationSchema = Type.Object(
  {
    DistributorId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Enter the Distributor ID assigned to your organization by Nielsen.',
        }),
      ]),
    ),
    NielsenPcmToId3Tagging: Type.Optional(
      Type.Intersect([
        NielsenPcmToId3TaggingStateSchema,
        Type.Any({ description: 'Enables Nielsen PCM to ID3 tagging' }),
      ]),
    ),
  },
  { ref: 'NielsenConfiguration', description: 'Nielsen Configuration' },
)

export type NielsenConfiguration = Static<typeof NielsenConfigurationSchema>

export const StringMax32Schema = Type.String({
  ref: '__stringMax32',
  maxLength: 32,
  description: 'Placeholder documentation for __stringMax32',
})

export type StringMax32 = Static<typeof StringMax32Schema>

export const S3CannedAclSchema = Type.Union(
  [
    Type.Literal('AUTHENTICATED_READ'),
    Type.Literal('BUCKET_OWNER_FULL_CONTROL'),
    Type.Literal('BUCKET_OWNER_READ'),
    Type.Literal('PUBLIC_READ'),
  ],
  { ref: 'S3CannedAcl', description: 'S3 Canned Acl' },
)

export type S3CannedAcl = Static<typeof S3CannedAclSchema>

export const ArchiveS3SettingsSchema = Type.Object(
  {
    CannedAcl: Type.Optional(
      Type.Intersect([
        S3CannedAclSchema,
        Type.Any({
          description: 'Specify the canned ACL to apply to each S3 request. Defaults to none.',
        }),
      ]),
    ),
  },
  { ref: 'ArchiveS3Settings', description: 'Archive S3 Settings' },
)

export type ArchiveS3Settings = Static<typeof ArchiveS3SettingsSchema>

export const ArchiveCdnSettingsSchema = Type.Object(
  { ArchiveS3Settings: Type.Optional(Type.Intersect([ArchiveS3SettingsSchema, Type.Any()])) },
  { ref: 'ArchiveCdnSettings', description: 'Archive Cdn Settings' },
)

export type ArchiveCdnSettings = Static<typeof ArchiveCdnSettingsSchema>

export const OutputLocationRefSchema = Type.Object(
  { DestinationRefId: Type.Optional(Type.Intersect([StringSchema, Type.Any()])) },
  {
    ref: 'OutputLocationRef',
    description: 'Reference to an OutputDestination ID defined in the channel',
  },
)

export type OutputLocationRef = Static<typeof OutputLocationRefSchema>

export const ArchiveGroupSettingsSchema = Type.Object(
  {
    ArchiveCdnSettings: Type.Optional(
      Type.Intersect([
        ArchiveCdnSettingsSchema,
        Type.Any({ description: 'Parameters that control interactions with the CDN.' }),
      ]),
    ),
    Destination: Type.Intersect([
      OutputLocationRefSchema,
      Type.Any({
        description: 'A directory and base filename where archive files should be written.',
      }),
    ]),
    RolloverInterval: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Number of seconds to write to archive file before closing and starting a new one.',
        }),
      ]),
    ),
  },
  { ref: 'ArchiveGroupSettings', description: 'Archive Group Settings' },
)

export type ArchiveGroupSettings = Static<typeof ArchiveGroupSettingsSchema>

export const FrameCaptureS3SettingsSchema = Type.Object(
  {
    CannedAcl: Type.Optional(
      Type.Intersect([
        S3CannedAclSchema,
        Type.Any({
          description: 'Specify the canned ACL to apply to each S3 request. Defaults to none.',
        }),
      ]),
    ),
  },
  { ref: 'FrameCaptureS3Settings', description: 'Frame Capture S3 Settings' },
)

export type FrameCaptureS3Settings = Static<typeof FrameCaptureS3SettingsSchema>

export const FrameCaptureCdnSettingsSchema = Type.Object(
  {
    FrameCaptureS3Settings: Type.Optional(
      Type.Intersect([FrameCaptureS3SettingsSchema, Type.Any()]),
    ),
  },
  { ref: 'FrameCaptureCdnSettings', description: 'Frame Capture Cdn Settings' },
)

export type FrameCaptureCdnSettings = Static<typeof FrameCaptureCdnSettingsSchema>

export const FrameCaptureGroupSettingsSchema = Type.Object(
  {
    Destination: Type.Intersect([
      OutputLocationRefSchema,
      Type.Any({
        description:
          'The destination for the frame capture files. Either the URI for an Amazon S3 bucket and object, plus a file name prefix (for example, s3ssl://sportsDelivery/highlights/20180820/curling-) or the URI for a MediaStore container, plus a file name prefix (for example, mediastoressl://sportsDelivery/20180820/curling-). The final file names consist of the prefix from the destination field (for example, "curling-") + name modifier + the counter (5 digits, starting from 00001) + extension (which is always .jpg).  For example, curling-low.00001.jpg',
      }),
    ]),
    FrameCaptureCdnSettings: Type.Optional(
      Type.Intersect([
        FrameCaptureCdnSettingsSchema,
        Type.Any({ description: 'Parameters that control interactions with the CDN.' }),
      ]),
    ),
  },
  { ref: 'FrameCaptureGroupSettings', description: 'Frame Capture Group Settings' },
)

export type FrameCaptureGroupSettings = Static<typeof FrameCaptureGroupSettingsSchema>

export const HlsAdMarkersSchema = Type.Union(
  [Type.Literal('ADOBE'), Type.Literal('ELEMENTAL'), Type.Literal('ELEMENTAL_SCTE35')],
  { ref: 'HlsAdMarkers', description: 'Hls Ad Markers' },
)

export type HlsAdMarkers = Static<typeof HlsAdMarkersSchema>

export const ListOfHlsAdMarkersSchema = Type.Array(HlsAdMarkersSchema, {
  ref: '__listOfHlsAdMarkers',
  description: 'Placeholder documentation for __listOfHlsAdMarkers',
})

export type ListOfHlsAdMarkers = Static<typeof ListOfHlsAdMarkersSchema>

export const IntegerMin1Max4Schema = Type.Integer({
  ref: '__integerMin1Max4',
  minimum: 1,
  maximum: 4,
  description: 'Placeholder documentation for __integerMin1Max4',
})

export type IntegerMin1Max4 = Static<typeof IntegerMin1Max4Schema>

export const StringMin3Max3Schema = Type.String({
  ref: '__stringMin3Max3',
  minLength: 3,
  maxLength: 3,
  description: 'Placeholder documentation for __stringMin3Max3',
})

export type StringMin3Max3 = Static<typeof StringMin3Max3Schema>

export const CaptionLanguageMappingSchema = Type.Object(
  {
    CaptionChannel: Type.Intersect([
      IntegerMin1Max4Schema,
      Type.Any({
        description:
          'The closed caption channel being described by this CaptionLanguageMapping.  Each channel mapping must have a unique channel number (maximum of 4)',
      }),
    ]),
    LanguageCode: Type.Intersect([
      StringMin3Max3Schema,
      Type.Any({
        description:
          'Three character ISO 639-2 language code (see http://www.loc.gov/standards/iso639-2)',
      }),
    ]),
    LanguageDescription: Type.Intersect([
      StringMin1Schema,
      Type.Any({ description: 'Textual description of language' }),
    ]),
  },
  {
    ref: 'CaptionLanguageMapping',
    description:
      'Maps a caption channel to an ISO 693-2 language code (http://www.loc.gov/standards/iso639-2), with an optional description.',
  },
)

export type CaptionLanguageMapping = Static<typeof CaptionLanguageMappingSchema>

export const ListOfCaptionLanguageMappingSchema = Type.Array(CaptionLanguageMappingSchema, {
  ref: '__listOfCaptionLanguageMapping',
  description: 'Placeholder documentation for __listOfCaptionLanguageMapping',
})

export type ListOfCaptionLanguageMapping = Static<typeof ListOfCaptionLanguageMappingSchema>

export const HlsCaptionLanguageSettingSchema = Type.Union(
  [Type.Literal('INSERT'), Type.Literal('NONE'), Type.Literal('OMIT')],
  { ref: 'HlsCaptionLanguageSetting', description: 'Hls Caption Language Setting' },
)

export type HlsCaptionLanguageSetting = Static<typeof HlsCaptionLanguageSettingSchema>

export const HlsClientCacheSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'HlsClientCache', description: 'Hls Client Cache' },
)

export type HlsClientCache = Static<typeof HlsClientCacheSchema>

export const HlsCodecSpecificationSchema = Type.Union(
  [Type.Literal('RFC_4281'), Type.Literal('RFC_6381')],
  { ref: 'HlsCodecSpecification', description: 'Hls Codec Specification' },
)

export type HlsCodecSpecification = Static<typeof HlsCodecSpecificationSchema>

export const StringMin32Max32Schema = Type.String({
  ref: '__stringMin32Max32',
  minLength: 32,
  maxLength: 32,
  description: 'Placeholder documentation for __stringMin32Max32',
})

export type StringMin32Max32 = Static<typeof StringMin32Max32Schema>

export const HlsDirectoryStructureSchema = Type.Union(
  [Type.Literal('SINGLE_DIRECTORY'), Type.Literal('SUBDIRECTORY_PER_STREAM')],
  { ref: 'HlsDirectoryStructure', description: 'Hls Directory Structure' },
)

export type HlsDirectoryStructure = Static<typeof HlsDirectoryStructureSchema>

export const HlsDiscontinuityTagsSchema = Type.Union(
  [Type.Literal('INSERT'), Type.Literal('NEVER_INSERT')],
  { ref: 'HlsDiscontinuityTags', description: 'Hls Discontinuity Tags' },
)

export type HlsDiscontinuityTags = Static<typeof HlsDiscontinuityTagsSchema>

export const HlsEncryptionTypeSchema = Type.Union(
  [Type.Literal('AES128'), Type.Literal('SAMPLE_AES')],
  { ref: 'HlsEncryptionType', description: 'Hls Encryption Type' },
)

export type HlsEncryptionType = Static<typeof HlsEncryptionTypeSchema>

export const IntegerMin0Max600Schema = Type.Integer({
  ref: '__integerMin0Max600',
  minimum: 0,
  maximum: 600,
  description: 'Placeholder documentation for __integerMin0Max600',
})

export type IntegerMin0Max600 = Static<typeof IntegerMin0Max600Schema>

export const HlsAkamaiHttpTransferModeSchema = Type.Union(
  [Type.Literal('CHUNKED'), Type.Literal('NON_CHUNKED')],
  { ref: 'HlsAkamaiHttpTransferMode', description: 'Hls Akamai Http Transfer Mode' },
)

export type HlsAkamaiHttpTransferMode = Static<typeof HlsAkamaiHttpTransferModeSchema>

export const HlsAkamaiSettingsSchema = Type.Object(
  {
    ConnectionRetryInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
        }),
      ]),
    ),
    FilecacheDuration: Type.Optional(
      Type.Intersect([
        IntegerMin0Max600Schema,
        Type.Any({ description: 'Size in seconds of file cache for streaming outputs.' }),
      ]),
    ),
    HttpTransferMode: Type.Optional(
      Type.Intersect([
        HlsAkamaiHttpTransferModeSchema,
        Type.Any({
          description:
            'Specify whether or not to use chunked transfer encoding to Akamai. User should contact Akamai to enable this feature.',
        }),
      ]),
    ),
    NumRetries: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
        }),
      ]),
    ),
    RestartDelay: Type.Optional(
      Type.Intersect([
        IntegerMin0Max15Schema,
        Type.Any({
          description:
            'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
        }),
      ]),
    ),
    Salt: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Salt for authenticated Akamai.' })]),
    ),
    Token: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Token parameter for authenticated akamai. If not specified, _gda_ is used.',
        }),
      ]),
    ),
  },
  { ref: 'HlsAkamaiSettings', description: 'Hls Akamai Settings' },
)

export type HlsAkamaiSettings = Static<typeof HlsAkamaiSettingsSchema>

export const HlsBasicPutSettingsSchema = Type.Object(
  {
    ConnectionRetryInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
        }),
      ]),
    ),
    FilecacheDuration: Type.Optional(
      Type.Intersect([
        IntegerMin0Max600Schema,
        Type.Any({ description: 'Size in seconds of file cache for streaming outputs.' }),
      ]),
    ),
    NumRetries: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
        }),
      ]),
    ),
    RestartDelay: Type.Optional(
      Type.Intersect([
        IntegerMin0Max15Schema,
        Type.Any({
          description:
            'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
        }),
      ]),
    ),
  },
  { ref: 'HlsBasicPutSettings', description: 'Hls Basic Put Settings' },
)

export type HlsBasicPutSettings = Static<typeof HlsBasicPutSettingsSchema>

export const HlsMediaStoreStorageClassSchema = Type.Literal('TEMPORAL', {
  ref: 'HlsMediaStoreStorageClass',
  description: 'Hls Media Store Storage Class',
})

export type HlsMediaStoreStorageClass = Static<typeof HlsMediaStoreStorageClassSchema>

export const HlsMediaStoreSettingsSchema = Type.Object(
  {
    ConnectionRetryInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
        }),
      ]),
    ),
    FilecacheDuration: Type.Optional(
      Type.Intersect([
        IntegerMin0Max600Schema,
        Type.Any({ description: 'Size in seconds of file cache for streaming outputs.' }),
      ]),
    ),
    MediaStoreStorageClass: Type.Optional(
      Type.Intersect([
        HlsMediaStoreStorageClassSchema,
        Type.Any({
          description:
            'When set to temporal, output files are stored in non-persistent memory for faster reading and writing.',
        }),
      ]),
    ),
    NumRetries: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
        }),
      ]),
    ),
    RestartDelay: Type.Optional(
      Type.Intersect([
        IntegerMin0Max15Schema,
        Type.Any({
          description:
            'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
        }),
      ]),
    ),
  },
  { ref: 'HlsMediaStoreSettings', description: 'Hls Media Store Settings' },
)

export type HlsMediaStoreSettings = Static<typeof HlsMediaStoreSettingsSchema>

export const HlsS3SettingsSchema = Type.Object(
  {
    CannedAcl: Type.Optional(
      Type.Intersect([
        S3CannedAclSchema,
        Type.Any({
          description: 'Specify the canned ACL to apply to each S3 request. Defaults to none.',
        }),
      ]),
    ),
  },
  { ref: 'HlsS3Settings', description: 'Hls S3 Settings' },
)

export type HlsS3Settings = Static<typeof HlsS3SettingsSchema>

export const HlsWebdavHttpTransferModeSchema = Type.Union(
  [Type.Literal('CHUNKED'), Type.Literal('NON_CHUNKED')],
  { ref: 'HlsWebdavHttpTransferMode', description: 'Hls Webdav Http Transfer Mode' },
)

export type HlsWebdavHttpTransferMode = Static<typeof HlsWebdavHttpTransferModeSchema>

export const HlsWebdavSettingsSchema = Type.Object(
  {
    ConnectionRetryInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Number of seconds to wait before retrying connection to the CDN if the connection is lost.',
        }),
      ]),
    ),
    FilecacheDuration: Type.Optional(
      Type.Intersect([
        IntegerMin0Max600Schema,
        Type.Any({ description: 'Size in seconds of file cache for streaming outputs.' }),
      ]),
    ),
    HttpTransferMode: Type.Optional(
      Type.Intersect([
        HlsWebdavHttpTransferModeSchema,
        Type.Any({
          description: 'Specify whether or not to use chunked transfer encoding to WebDAV.',
        }),
      ]),
    ),
    NumRetries: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Number of retry attempts that will be made before the Live Event is put into an error state. Applies only if the CDN destination URI begins with "s3" or "mediastore". For other URIs, the value is always 3.',
        }),
      ]),
    ),
    RestartDelay: Type.Optional(
      Type.Intersect([
        IntegerMin0Max15Schema,
        Type.Any({
          description:
            'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
        }),
      ]),
    ),
  },
  { ref: 'HlsWebdavSettings', description: 'Hls Webdav Settings' },
)

export type HlsWebdavSettings = Static<typeof HlsWebdavSettingsSchema>

export const HlsCdnSettingsSchema = Type.Object(
  {
    HlsAkamaiSettings: Type.Optional(Type.Intersect([HlsAkamaiSettingsSchema, Type.Any()])),
    HlsBasicPutSettings: Type.Optional(Type.Intersect([HlsBasicPutSettingsSchema, Type.Any()])),
    HlsMediaStoreSettings: Type.Optional(Type.Intersect([HlsMediaStoreSettingsSchema, Type.Any()])),
    HlsS3Settings: Type.Optional(Type.Intersect([HlsS3SettingsSchema, Type.Any()])),
    HlsWebdavSettings: Type.Optional(Type.Intersect([HlsWebdavSettingsSchema, Type.Any()])),
  },
  { ref: 'HlsCdnSettings', description: 'Hls Cdn Settings' },
)

export type HlsCdnSettings = Static<typeof HlsCdnSettingsSchema>

export const HlsId3SegmentTaggingStateSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'HlsId3SegmentTaggingState', description: 'State of HLS ID3 Segment Tagging' },
)

export type HlsId3SegmentTaggingState = Static<typeof HlsId3SegmentTaggingStateSchema>

export const IFrameOnlyPlaylistTypeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('STANDARD')],
  {
    ref: 'IFrameOnlyPlaylistType',
    description:
      'When set to "standard", an I-Frame only playlist will be written out for each video output in the output group. This I-Frame only playlist will contain byte range offsets pointing to the I-frame(s) in each segment.',
  },
)

export type IFrameOnlyPlaylistType = Static<typeof IFrameOnlyPlaylistTypeSchema>

export const HlsIncompleteSegmentBehaviorSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('SUPPRESS')],
  { ref: 'HlsIncompleteSegmentBehavior', description: 'Hls Incomplete Segment Behavior' },
)

export type HlsIncompleteSegmentBehavior = Static<typeof HlsIncompleteSegmentBehaviorSchema>

export const IntegerMin3Schema = Type.Integer({
  ref: '__integerMin3',
  minimum: 3,
  description: 'Placeholder documentation for __integerMin3',
})

export type IntegerMin3 = Static<typeof IntegerMin3Schema>

export const InputLossActionForHlsOutSchema = Type.Union(
  [Type.Literal('EMIT_OUTPUT'), Type.Literal('PAUSE_OUTPUT')],
  { ref: 'InputLossActionForHlsOut', description: 'Input Loss Action For Hls Out' },
)

export type InputLossActionForHlsOut = Static<typeof InputLossActionForHlsOutSchema>

export const HlsIvInManifestSchema = Type.Union(
  [Type.Literal('EXCLUDE'), Type.Literal('INCLUDE')],
  { ref: 'HlsIvInManifest', description: 'Hls Iv In Manifest' },
)

export type HlsIvInManifest = Static<typeof HlsIvInManifestSchema>

export const HlsIvSourceSchema = Type.Union(
  [Type.Literal('EXPLICIT'), Type.Literal('FOLLOWS_SEGMENT_NUMBER')],
  { ref: 'HlsIvSource', description: 'Hls Iv Source' },
)

export type HlsIvSource = Static<typeof HlsIvSourceSchema>

export const StaticKeySettingsSchema = Type.Object(
  {
    KeyProviderServer: Type.Optional(
      Type.Intersect([
        InputLocationSchema,
        Type.Any({ description: 'The URL of the license server used for protecting content.' }),
      ]),
    ),
    StaticKeyValue: Type.Intersect([
      StringMin32Max32Schema,
      Type.Any({ description: 'Static key value as a 32 character hexadecimal string.' }),
    ]),
  },
  { ref: 'StaticKeySettings', description: 'Static Key Settings' },
)

export type StaticKeySettings = Static<typeof StaticKeySettingsSchema>

export const KeyProviderSettingsSchema = Type.Object(
  { StaticKeySettings: Type.Optional(Type.Intersect([StaticKeySettingsSchema, Type.Any()])) },
  { ref: 'KeyProviderSettings', description: 'Key Provider Settings' },
)

export type KeyProviderSettings = Static<typeof KeyProviderSettingsSchema>

export const HlsManifestCompressionSchema = Type.Union(
  [Type.Literal('GZIP'), Type.Literal('NONE')],
  { ref: 'HlsManifestCompression', description: 'Hls Manifest Compression' },
)

export type HlsManifestCompression = Static<typeof HlsManifestCompressionSchema>

export const HlsManifestDurationFormatSchema = Type.Union(
  [Type.Literal('FLOATING_POINT'), Type.Literal('INTEGER')],
  { ref: 'HlsManifestDurationFormat', description: 'Hls Manifest Duration Format' },
)

export type HlsManifestDurationFormat = Static<typeof HlsManifestDurationFormatSchema>

export const HlsModeSchema = Type.Union([Type.Literal('LIVE'), Type.Literal('VOD')], {
  ref: 'HlsMode',
  description: 'Hls Mode',
})

export type HlsMode = Static<typeof HlsModeSchema>

export const HlsOutputSelectionSchema = Type.Union(
  [
    Type.Literal('MANIFESTS_AND_SEGMENTS'),
    Type.Literal('SEGMENTS_ONLY'),
    Type.Literal('VARIANT_MANIFESTS_AND_SEGMENTS'),
  ],
  { ref: 'HlsOutputSelection', description: 'Hls Output Selection' },
)

export type HlsOutputSelection = Static<typeof HlsOutputSelectionSchema>

export const HlsProgramDateTimeSchema = Type.Union(
  [Type.Literal('EXCLUDE'), Type.Literal('INCLUDE')],
  { ref: 'HlsProgramDateTime', description: 'Hls Program Date Time' },
)

export type HlsProgramDateTime = Static<typeof HlsProgramDateTimeSchema>

export const HlsProgramDateTimeClockSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_OUTPUT_TIMECODE'), Type.Literal('SYSTEM_CLOCK')],
  { ref: 'HlsProgramDateTimeClock', description: 'Hls Program Date Time Clock' },
)

export type HlsProgramDateTimeClock = Static<typeof HlsProgramDateTimeClockSchema>

export const IntegerMin0Max3600Schema = Type.Integer({
  ref: '__integerMin0Max3600',
  minimum: 0,
  maximum: 3600,
  description: 'Placeholder documentation for __integerMin0Max3600',
})

export type IntegerMin0Max3600 = Static<typeof IntegerMin0Max3600Schema>

export const HlsRedundantManifestSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'HlsRedundantManifest', description: 'Hls Redundant Manifest' },
)

export type HlsRedundantManifest = Static<typeof HlsRedundantManifestSchema>

export const HlsSegmentationModeSchema = Type.Union(
  [Type.Literal('USE_INPUT_SEGMENTATION'), Type.Literal('USE_SEGMENT_DURATION')],
  { ref: 'HlsSegmentationMode', description: 'Hls Segmentation Mode' },
)

export type HlsSegmentationMode = Static<typeof HlsSegmentationModeSchema>

export const HlsStreamInfResolutionSchema = Type.Union(
  [Type.Literal('EXCLUDE'), Type.Literal('INCLUDE')],
  { ref: 'HlsStreamInfResolution', description: 'Hls Stream Inf Resolution' },
)

export type HlsStreamInfResolution = Static<typeof HlsStreamInfResolutionSchema>

export const HlsTimedMetadataId3FrameSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('PRIV'), Type.Literal('TDRL')],
  { ref: 'HlsTimedMetadataId3Frame', description: 'Hls Timed Metadata Id3 Frame' },
)

export type HlsTimedMetadataId3Frame = Static<typeof HlsTimedMetadataId3FrameSchema>

export const HlsTsFileModeSchema = Type.Union(
  [Type.Literal('SEGMENTED_FILES'), Type.Literal('SINGLE_FILE')],
  { ref: 'HlsTsFileMode', description: 'Hls Ts File Mode' },
)

export type HlsTsFileMode = Static<typeof HlsTsFileModeSchema>

export const HlsGroupSettingsSchema = Type.Object(
  {
    AdMarkers: Type.Optional(
      Type.Intersect([
        ListOfHlsAdMarkersSchema,
        Type.Any({
          description:
            'Choose one or more ad marker types to pass SCTE35 signals through to this group of Apple HLS outputs.',
        }),
      ]),
    ),
    BaseUrlContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
        }),
      ]),
    ),
    BaseUrlContent1: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Optional. One value per output group.\n\nThis field is required only if you are completing Base URL content A, and the downstream system has notified you that the media files for pipeline 1 of all outputs are in a location different from the media files for pipeline 0.',
        }),
      ]),
    ),
    BaseUrlManifest: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
        }),
      ]),
    ),
    BaseUrlManifest1: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Optional. One value per output group.\n\nComplete this field only if you are completing Base URL manifest A, and the downstream system has notified you that the child manifest files for pipeline 1 of all outputs are in a location different from the child manifest files for pipeline 0.',
        }),
      ]),
    ),
    CaptionLanguageMappings: Type.Optional(
      Type.Intersect([
        ListOfCaptionLanguageMappingSchema,
        Type.Any({
          description:
            'Mapping of up to 4 caption channels to caption languages.  Is only meaningful if captionLanguageSetting is set to "insert".',
        }),
      ]),
    ),
    CaptionLanguageSetting: Type.Optional(
      Type.Intersect([
        HlsCaptionLanguageSettingSchema,
        Type.Any({
          description:
            'Applies only to 608 Embedded output captions.\ninsert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions.\nnone: Include CLOSED-CAPTIONS=NONE line in the manifest.\nomit: Omit any CLOSED-CAPTIONS line from the manifest.',
        }),
      ]),
    ),
    ClientCache: Type.Optional(
      Type.Intersect([
        HlsClientCacheSchema,
        Type.Any({
          description:
            'When set to "disabled", sets the #EXT-X-ALLOW-CACHE:no tag in the manifest, which prevents clients from saving media segments for later replay.',
        }),
      ]),
    ),
    CodecSpecification: Type.Optional(
      Type.Intersect([
        HlsCodecSpecificationSchema,
        Type.Any({
          description:
            'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
        }),
      ]),
    ),
    ConstantIv: Type.Optional(
      Type.Intersect([
        StringMin32Max32Schema,
        Type.Any({
          description:
            'For use with encryptionType. This is a 128-bit, 16-byte hex value represented by a 32-character text string. If ivSource is set to "explicit" then this parameter is required and is used as the IV for encryption.',
        }),
      ]),
    ),
    Destination: Type.Intersect([
      OutputLocationRefSchema,
      Type.Any({
        description:
          'A directory or HTTP destination for the HLS segments, manifest files, and encryption keys (if enabled).',
      }),
    ]),
    DirectoryStructure: Type.Optional(
      Type.Intersect([
        HlsDirectoryStructureSchema,
        Type.Any({ description: 'Place segments in subdirectories.' }),
      ]),
    ),
    DiscontinuityTags: Type.Optional(
      Type.Intersect([
        HlsDiscontinuityTagsSchema,
        Type.Any({
          description:
            'Specifies whether to insert EXT-X-DISCONTINUITY tags in the HLS child manifests for this output group.\nTypically, choose Insert because these tags are required in the manifest (according to the HLS specification) and serve an important purpose.\nChoose Never Insert only if the downstream system is doing real-time failover (without using the MediaLive automatic failover feature) and only if that downstream system has advised you to exclude the tags.',
        }),
      ]),
    ),
    EncryptionType: Type.Optional(
      Type.Intersect([
        HlsEncryptionTypeSchema,
        Type.Any({
          description:
            'Encrypts the segments with the given encryption scheme.  Exclude this parameter if no encryption is desired.',
        }),
      ]),
    ),
    HlsCdnSettings: Type.Optional(
      Type.Intersect([
        HlsCdnSettingsSchema,
        Type.Any({ description: 'Parameters that control interactions with the CDN.' }),
      ]),
    ),
    HlsId3SegmentTagging: Type.Optional(
      Type.Intersect([
        HlsId3SegmentTaggingStateSchema,
        Type.Any({ description: 'State of HLS ID3 Segment Tagging' }),
      ]),
    ),
    IFrameOnlyPlaylists: Type.Optional(
      Type.Intersect([
        IFrameOnlyPlaylistTypeSchema,
        Type.Any({
          description:
            'DISABLED: Do not create an I-frame-only manifest, but do create the master and media manifests (according to the Output Selection field).\n\nSTANDARD: Create an I-frame-only manifest for each output that contains video, as well as the other manifests (according to the Output Selection field). The I-frame manifest contains a #EXT-X-I-FRAMES-ONLY tag to indicate it is I-frame only, and one or more #EXT-X-BYTERANGE entries identifying the I-frame position. For example, #EXT-X-BYTERANGE:160364@1461888"',
        }),
      ]),
    ),
    IncompleteSegmentBehavior: Type.Optional(
      Type.Intersect([
        HlsIncompleteSegmentBehaviorSchema,
        Type.Any({
          description:
            'Specifies whether to include the final (incomplete) segment in the media output when the pipeline stops producing output because of a channel stop, a channel pause or a loss of input to the pipeline.\nAuto means that MediaLive decides whether to include the final segment, depending on the channel class and the types of output groups.\nSuppress means to never include the incomplete segment. We recommend you choose Auto and let MediaLive control the behavior.',
        }),
      ]),
    ),
    IndexNSegments: Type.Optional(
      Type.Intersect([
        IntegerMin3Schema,
        Type.Any({
          description:
            'Applies only if Mode field is LIVE.\n\nSpecifies the maximum number of segments in the media manifest file. After this maximum, older segments are removed from the media manifest. This number must be smaller than the number in the Keep Segments field.',
        }),
      ]),
    ),
    InputLossAction: Type.Optional(
      Type.Intersect([
        InputLossActionForHlsOutSchema,
        Type.Any({ description: 'Parameter that control output group behavior on input loss.' }),
      ]),
    ),
    IvInManifest: Type.Optional(
      Type.Intersect([
        HlsIvInManifestSchema,
        Type.Any({
          description:
            'For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in conjunction with the key for encrypting blocks. If set to "include", IV is listed in the manifest, otherwise the IV is not in the manifest.',
        }),
      ]),
    ),
    IvSource: Type.Optional(
      Type.Intersect([
        HlsIvSourceSchema,
        Type.Any({
          description:
            'For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in conjunction with the key for encrypting blocks. If this setting is "followsSegmentNumber", it will cause the IV to change every segment (to match the segment number). If this is set to "explicit", you must enter a constantIv value.',
        }),
      ]),
    ),
    KeepSegments: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Applies only if Mode field is LIVE.\n\nSpecifies the number of media segments to retain in the destination directory. This number should be bigger than indexNSegments (Num segments). We recommend (value = (2 x indexNsegments) + 1).\n\nIf this "keep segments" number is too low, the following might happen: the player is still reading a media manifest file that lists this segment, but that segment has been removed from the destination directory (as directed by indexNSegments). This situation would result in a 404 HTTP error on the player.',
        }),
      ]),
    ),
    KeyFormat: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value specifies how the key is represented in the resource identified by the URI.  If parameter is absent, an implicit value of "identity" is used.  A reverse DNS string can also be given.',
        }),
      ]),
    ),
    KeyFormatVersions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Either a single positive integer version value or a slash delimited list of version values (1/2/3).',
        }),
      ]),
    ),
    KeyProviderSettings: Type.Optional(
      Type.Intersect([
        KeyProviderSettingsSchema,
        Type.Any({ description: 'The key provider settings.' }),
      ]),
    ),
    ManifestCompression: Type.Optional(
      Type.Intersect([
        HlsManifestCompressionSchema,
        Type.Any({ description: 'When set to gzip, compresses HLS playlist.' }),
      ]),
    ),
    ManifestDurationFormat: Type.Optional(
      Type.Intersect([
        HlsManifestDurationFormatSchema,
        Type.Any({
          description:
            'Indicates whether the output manifest should use floating point or integer values for segment duration.',
        }),
      ]),
    ),
    MinSegmentLength: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Minimum length of MPEG-2 Transport Stream segments in seconds. When set, minimum segment length is enforced by looking ahead and back within the specified range for a nearby avail and extending the segment size if needed.',
        }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        HlsModeSchema,
        Type.Any({
          description:
            'If "vod", all segments are indexed and kept permanently in the destination and manifest. If "live", only the number segments specified in keepSegments and indexNSegments are kept; newer segments replace older segments, which may prevent players from rewinding all the way to the beginning of the event.\n\nVOD mode uses HLS EXT-X-PLAYLIST-TYPE of EVENT while the channel is running, converting it to a "VOD" type manifest on completion of the stream.',
        }),
      ]),
    ),
    OutputSelection: Type.Optional(
      Type.Intersect([
        HlsOutputSelectionSchema,
        Type.Any({
          description:
            'MANIFESTS_AND_SEGMENTS: Generates manifests (master manifest, if applicable, and media manifests) for this output group.\n\nVARIANT_MANIFESTS_AND_SEGMENTS: Generates media manifests for this output group, but not a master manifest.\n\nSEGMENTS_ONLY: Does not generate any manifests for this output group.',
        }),
      ]),
    ),
    ProgramDateTime: Type.Optional(
      Type.Intersect([
        HlsProgramDateTimeSchema,
        Type.Any({
          description:
            'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated using the program date time clock.',
        }),
      ]),
    ),
    ProgramDateTimeClock: Type.Optional(
      Type.Intersect([
        HlsProgramDateTimeClockSchema,
        Type.Any({
          description:
            'Specifies the algorithm used to drive the HLS EXT-X-PROGRAM-DATE-TIME clock. Options include:\n\nINITIALIZE_FROM_OUTPUT_TIMECODE: The PDT clock is initialized as a function of the first output timecode, then incremented by the EXTINF duration of each encoded segment.\n\nSYSTEM_CLOCK: The PDT clock is initialized as a function of the UTC wall clock, then incremented by the EXTINF duration of each encoded segment. If the PDT clock diverges from the wall clock by more than 500ms, it is resynchronized to the wall clock.',
        }),
      ]),
    ),
    ProgramDateTimePeriod: Type.Optional(
      Type.Intersect([
        IntegerMin0Max3600Schema,
        Type.Any({
          description: 'Period of insertion of EXT-X-PROGRAM-DATE-TIME entry, in seconds.',
        }),
      ]),
    ),
    RedundantManifest: Type.Optional(
      Type.Intersect([
        HlsRedundantManifestSchema,
        Type.Any({
          description:
            'ENABLED: The master manifest (.m3u8 file) for each pipeline includes information about both pipelines: first its own media files, then the media files of the other pipeline. This feature allows playout device that support stale manifest detection to switch from one manifest to the other, when the current manifest seems to be stale. There are still two destinations and two master manifests, but both master manifests reference the media files from both pipelines.\n\nDISABLED: The master manifest (.m3u8 file) for each pipeline includes information about its own pipeline only.\n\nFor an HLS output group with MediaPackage as the destination, the DISABLED behavior is always followed. MediaPackage regenerates the manifests it serves to players so a redundant manifest from MediaLive is irrelevant.',
        }),
      ]),
    ),
    SegmentLength: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Length of MPEG-2 Transport Stream segments to create in seconds. Note that segments will end on the next keyframe after this duration, so actual segment length may be longer.',
        }),
      ]),
    ),
    SegmentationMode: Type.Optional(
      Type.Intersect([
        HlsSegmentationModeSchema,
        Type.Any({
          description:
            'useInputSegmentation has been deprecated. The configured segment size is always used.',
        }),
      ]),
    ),
    SegmentsPerSubdirectory: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Number of segments to write to a subdirectory before starting a new one. directoryStructure must be subdirectoryPerStream for this setting to have an effect.',
        }),
      ]),
    ),
    StreamInfResolution: Type.Optional(
      Type.Intersect([
        HlsStreamInfResolutionSchema,
        Type.Any({
          description:
            'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
        }),
      ]),
    ),
    TimedMetadataId3Frame: Type.Optional(
      Type.Intersect([
        HlsTimedMetadataId3FrameSchema,
        Type.Any({ description: 'Indicates ID3 frame that has the timecode.' }),
      ]),
    ),
    TimedMetadataId3Period: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({ description: 'Timed Metadata interval in seconds.' }),
      ]),
    ),
    TimestampDeltaMilliseconds: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description: 'Provides an extra millisecond delta offset to fine tune the timestamps.',
        }),
      ]),
    ),
    TsFileMode: Type.Optional(
      Type.Intersect([
        HlsTsFileModeSchema,
        Type.Any({
          description:
            'SEGMENTED_FILES: Emit the program as segments - multiple .ts media files.\n\nSINGLE_FILE: Applies only if Mode field is VOD. Emit the program as a single .ts media file. The media manifest includes #EXT-X-BYTERANGE tags to index segments for playback. A typical use for this value is when sending the output to AWS Elemental MediaConvert, which can accept only a single media file. Playback while the channel is running is not guaranteed due to HTTP server caching.',
        }),
      ]),
    ),
  },
  { ref: 'HlsGroupSettings', description: 'Hls Group Settings' },
)

export type HlsGroupSettings = Static<typeof HlsGroupSettingsSchema>

export const MediaPackageGroupSettingsSchema = Type.Object(
  {
    Destination: Type.Intersect([
      OutputLocationRefSchema,
      Type.Any({ description: 'MediaPackage channel destination.' }),
    ]),
  },
  { ref: 'MediaPackageGroupSettings', description: 'Media Package Group Settings' },
)

export type MediaPackageGroupSettings = Static<typeof MediaPackageGroupSettingsSchema>

export const SmoothGroupAudioOnlyTimecodeControlSchema = Type.Union(
  [Type.Literal('PASSTHROUGH'), Type.Literal('USE_CONFIGURED_CLOCK')],
  {
    ref: 'SmoothGroupAudioOnlyTimecodeControl',
    description: 'Smooth Group Audio Only Timecode Control',
  },
)

export type SmoothGroupAudioOnlyTimecodeControl = Static<
  typeof SmoothGroupAudioOnlyTimecodeControlSchema
>

export const SmoothGroupCertificateModeSchema = Type.Union(
  [Type.Literal('SELF_SIGNED'), Type.Literal('VERIFY_AUTHENTICITY')],
  { ref: 'SmoothGroupCertificateMode', description: 'Smooth Group Certificate Mode' },
)

export type SmoothGroupCertificateMode = Static<typeof SmoothGroupCertificateModeSchema>

export const SmoothGroupEventIdModeSchema = Type.Union(
  [Type.Literal('NO_EVENT_ID'), Type.Literal('USE_CONFIGURED'), Type.Literal('USE_TIMESTAMP')],
  { ref: 'SmoothGroupEventIdMode', description: 'Smooth Group Event Id Mode' },
)

export type SmoothGroupEventIdMode = Static<typeof SmoothGroupEventIdModeSchema>

export const SmoothGroupEventStopBehaviorSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('SEND_EOS')],
  { ref: 'SmoothGroupEventStopBehavior', description: 'Smooth Group Event Stop Behavior' },
)

export type SmoothGroupEventStopBehavior = Static<typeof SmoothGroupEventStopBehaviorSchema>

export const InputLossActionForMsSmoothOutSchema = Type.Union(
  [Type.Literal('EMIT_OUTPUT'), Type.Literal('PAUSE_OUTPUT')],
  { ref: 'InputLossActionForMsSmoothOut', description: 'Input Loss Action For Ms Smooth Out' },
)

export type InputLossActionForMsSmoothOut = Static<typeof InputLossActionForMsSmoothOutSchema>

export const SmoothGroupSegmentationModeSchema = Type.Union(
  [Type.Literal('USE_INPUT_SEGMENTATION'), Type.Literal('USE_SEGMENT_DURATION')],
  { ref: 'SmoothGroupSegmentationMode', description: 'Smooth Group Segmentation Mode' },
)

export type SmoothGroupSegmentationMode = Static<typeof SmoothGroupSegmentationModeSchema>

export const IntegerMin0Max10000Schema = Type.Integer({
  ref: '__integerMin0Max10000',
  minimum: 0,
  maximum: 10000,
  description: 'Placeholder documentation for __integerMin0Max10000',
})

export type IntegerMin0Max10000 = Static<typeof IntegerMin0Max10000Schema>

export const SmoothGroupSparseTrackTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('SCTE_35'), Type.Literal('SCTE_35_WITHOUT_SEGMENTATION')],
  { ref: 'SmoothGroupSparseTrackType', description: 'Smooth Group Sparse Track Type' },
)

export type SmoothGroupSparseTrackType = Static<typeof SmoothGroupSparseTrackTypeSchema>

export const SmoothGroupStreamManifestBehaviorSchema = Type.Union(
  [Type.Literal('DO_NOT_SEND'), Type.Literal('SEND')],
  {
    ref: 'SmoothGroupStreamManifestBehavior',
    description: 'Smooth Group Stream Manifest Behavior',
  },
)

export type SmoothGroupStreamManifestBehavior = Static<
  typeof SmoothGroupStreamManifestBehaviorSchema
>

export const SmoothGroupTimestampOffsetModeSchema = Type.Union(
  [Type.Literal('USE_CONFIGURED_OFFSET'), Type.Literal('USE_EVENT_START_DATE')],
  { ref: 'SmoothGroupTimestampOffsetMode', description: 'Smooth Group Timestamp Offset Mode' },
)

export type SmoothGroupTimestampOffsetMode = Static<typeof SmoothGroupTimestampOffsetModeSchema>

export const MsSmoothGroupSettingsSchema = Type.Object(
  {
    AcquisitionPointId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID to include in each message in the sparse track. Ignored if sparseTrackType is NONE.',
        }),
      ]),
    ),
    AudioOnlyTimecodeControl: Type.Optional(
      Type.Intersect([
        SmoothGroupAudioOnlyTimecodeControlSchema,
        Type.Any({
          description:
            'If set to passthrough for an audio-only MS Smooth output, the fragment absolute time will be set to the current timecode. This option does not write timecodes to the audio elementary stream.',
        }),
      ]),
    ),
    CertificateMode: Type.Optional(
      Type.Intersect([
        SmoothGroupCertificateModeSchema,
        Type.Any({
          description:
            'If set to verifyAuthenticity, verify the https certificate chain to a trusted Certificate Authority (CA).  This will cause https outputs to self-signed certificates to fail.',
        }),
      ]),
    ),
    ConnectionRetryInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Number of seconds to wait before retrying connection to the IIS server if the connection is lost. Content will be cached during this time and the cache will be be delivered to the IIS server once the connection is re-established.',
        }),
      ]),
    ),
    Destination: Type.Intersect([
      OutputLocationRefSchema,
      Type.Any({
        description:
          'Smooth Streaming publish point on an IIS server. Elemental Live acts as a "Push" encoder to IIS.',
      }),
    ]),
    EventId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'MS Smooth event ID to be sent to the IIS server.\n\nShould only be specified if eventIdMode is set to useConfigured.',
        }),
      ]),
    ),
    EventIdMode: Type.Optional(
      Type.Intersect([
        SmoothGroupEventIdModeSchema,
        Type.Any({
          description:
            'Specifies whether or not to send an event ID to the IIS server. If no event ID is sent and the same Live Event is used without changing the publishing point, clients might see cached video from the previous run.\n\nOptions:\n- "useConfigured" - use the value provided in eventId\n- "useTimestamp" - generate and send an event ID based on the current timestamp\n- "noEventId" - do not send an event ID to the IIS server.',
        }),
      ]),
    ),
    EventStopBehavior: Type.Optional(
      Type.Intersect([
        SmoothGroupEventStopBehaviorSchema,
        Type.Any({
          description: 'When set to sendEos, send EOS signal to IIS server when stopping the event',
        }),
      ]),
    ),
    FilecacheDuration: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({ description: 'Size in seconds of file cache for streaming outputs.' }),
      ]),
    ),
    FragmentLength: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Length of mp4 fragments to generate (in seconds). Fragment length must be compatible with GOP size and framerate.',
        }),
      ]),
    ),
    InputLossAction: Type.Optional(
      Type.Intersect([
        InputLossActionForMsSmoothOutSchema,
        Type.Any({ description: 'Parameter that control output group behavior on input loss.' }),
      ]),
    ),
    NumRetries: Type.Optional(
      Type.Intersect([IntegerMin0Schema, Type.Any({ description: 'Number of retry attempts.' })]),
    ),
    RestartDelay: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Number of seconds before initiating a restart due to output failure, due to exhausting the numRetries on one segment, or exceeding filecacheDuration.',
        }),
      ]),
    ),
    SegmentationMode: Type.Optional(
      Type.Intersect([
        SmoothGroupSegmentationModeSchema,
        Type.Any({
          description:
            'useInputSegmentation has been deprecated. The configured segment size is always used.',
        }),
      ]),
    ),
    SendDelayMs: Type.Optional(
      Type.Intersect([
        IntegerMin0Max10000Schema,
        Type.Any({
          description: 'Number of milliseconds to delay the output from the second pipeline.',
        }),
      ]),
    ),
    SparseTrackType: Type.Optional(
      Type.Intersect([
        SmoothGroupSparseTrackTypeSchema,
        Type.Any({
          description:
            "Identifies the type of data to place in the sparse track:\n- SCTE35: Insert SCTE-35 messages from the source content. With each message, insert an IDR frame to start a new segment.\n- SCTE35_WITHOUT_SEGMENTATION: Insert SCTE-35 messages from the source content. With each message, insert an IDR frame but don't start a new segment.\n- NONE: Don't generate a sparse track for any outputs in this output group.",
        }),
      ]),
    ),
    StreamManifestBehavior: Type.Optional(
      Type.Intersect([
        SmoothGroupStreamManifestBehaviorSchema,
        Type.Any({
          description:
            "When set to send, send stream manifest so publishing point doesn't start until all streams start.",
        }),
      ]),
    ),
    TimestampOffset: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Timestamp offset for the event.  Only used if timestampOffsetMode is set to useConfiguredOffset.',
        }),
      ]),
    ),
    TimestampOffsetMode: Type.Optional(
      Type.Intersect([
        SmoothGroupTimestampOffsetModeSchema,
        Type.Any({
          description:
            'Type of timestamp date offset to use.\n- useEventStartDate: Use the date the event was started as the offset\n- useConfiguredOffset: Use an explicitly configured date as the offset',
        }),
      ]),
    ),
  },
  { ref: 'MsSmoothGroupSettings', description: 'Ms Smooth Group Settings' },
)

export type MsSmoothGroupSettings = Static<typeof MsSmoothGroupSettingsSchema>

export const MultiplexGroupSettingsSchema = Type.Object(
  {},
  { ref: 'MultiplexGroupSettings', description: 'Multiplex Group Settings' },
)

export type MultiplexGroupSettings = Static<typeof MultiplexGroupSettingsSchema>

export const RtmpAdMarkersSchema = Type.Literal('ON_CUE_POINT_SCTE35', {
  ref: 'RtmpAdMarkers',
  description: 'Rtmp Ad Markers',
})

export type RtmpAdMarkers = Static<typeof RtmpAdMarkersSchema>

export const ListOfRtmpAdMarkersSchema = Type.Array(RtmpAdMarkersSchema, {
  ref: '__listOfRtmpAdMarkers',
  description: 'Placeholder documentation for __listOfRtmpAdMarkers',
})

export type ListOfRtmpAdMarkers = Static<typeof ListOfRtmpAdMarkersSchema>

export const AuthenticationSchemeSchema = Type.Union(
  [Type.Literal('AKAMAI'), Type.Literal('COMMON')],
  { ref: 'AuthenticationScheme', description: 'Authentication Scheme' },
)

export type AuthenticationScheme = Static<typeof AuthenticationSchemeSchema>

export const RtmpCacheFullBehaviorSchema = Type.Union(
  [Type.Literal('DISCONNECT_IMMEDIATELY'), Type.Literal('WAIT_FOR_SERVER')],
  { ref: 'RtmpCacheFullBehavior', description: 'Rtmp Cache Full Behavior' },
)

export type RtmpCacheFullBehavior = Static<typeof RtmpCacheFullBehaviorSchema>

export const IntegerMin30Schema = Type.Integer({
  ref: '__integerMin30',
  minimum: 30,
  description: 'Placeholder documentation for __integerMin30',
})

export type IntegerMin30 = Static<typeof IntegerMin30Schema>

export const RtmpCaptionDataSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('FIELD1_608'), Type.Literal('FIELD1_AND_FIELD2_608')],
  { ref: 'RtmpCaptionData', description: 'Rtmp Caption Data' },
)

export type RtmpCaptionData = Static<typeof RtmpCaptionDataSchema>

export const InputLossActionForRtmpOutSchema = Type.Union(
  [Type.Literal('EMIT_OUTPUT'), Type.Literal('PAUSE_OUTPUT')],
  { ref: 'InputLossActionForRtmpOut', description: 'Input Loss Action For Rtmp Out' },
)

export type InputLossActionForRtmpOut = Static<typeof InputLossActionForRtmpOutSchema>

export const RtmpGroupSettingsSchema = Type.Object(
  {
    AdMarkers: Type.Optional(
      Type.Intersect([
        ListOfRtmpAdMarkersSchema,
        Type.Any({
          description:
            'Choose the ad marker type for this output group. MediaLive will create a message based on the content of each SCTE-35 message, format it for that marker type, and insert it in the datastream.',
        }),
      ]),
    ),
    AuthenticationScheme: Type.Optional(
      Type.Intersect([
        AuthenticationSchemeSchema,
        Type.Any({ description: 'Authentication scheme to use when connecting with CDN' }),
      ]),
    ),
    CacheFullBehavior: Type.Optional(
      Type.Intersect([
        RtmpCacheFullBehaviorSchema,
        Type.Any({
          description:
            "Controls behavior when content cache fills up. If remote origin server stalls the RTMP connection and does not accept content fast enough the 'Media Cache' will fill up. When the cache reaches the duration specified by cacheLength the cache will stop accepting new content. If set to disconnectImmediately, the RTMP output will force a disconnect. Clear the media cache, and reconnect after restartDelay seconds. If set to waitForServer, the RTMP output will wait up to 5 minutes to allow the origin server to begin accepting data again.",
        }),
      ]),
    ),
    CacheLength: Type.Optional(
      Type.Intersect([
        IntegerMin30Schema,
        Type.Any({ description: 'Cache length, in seconds, is used to calculate buffer size.' }),
      ]),
    ),
    CaptionData: Type.Optional(
      Type.Intersect([
        RtmpCaptionDataSchema,
        Type.Any({
          description:
            "Controls the types of data that passes to onCaptionInfo outputs.  If set to 'all' then 608 and 708 carried DTVCC data will be passed.  If set to 'field1AndField2608' then DTVCC data will be stripped out, but 608 data from both fields will be passed. If set to 'field1608' then only the data carried in 608 from field 1 video will be passed.",
        }),
      ]),
    ),
    InputLossAction: Type.Optional(
      Type.Intersect([
        InputLossActionForRtmpOutSchema,
        Type.Any({
          description:
            'Controls the behavior of this RTMP group if input becomes unavailable.\n\n- emitOutput: Emit a slate until input returns.\n- pauseOutput: Stop transmitting data until input returns. This does not close the underlying RTMP connection.',
        }),
      ]),
    ),
    RestartDelay: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'If a streaming output fails, number of seconds to wait until a restart is initiated. A value of 0 means never restart.',
        }),
      ]),
    ),
  },
  { ref: 'RtmpGroupSettings', description: 'Rtmp Group Settings' },
)

export type RtmpGroupSettings = Static<typeof RtmpGroupSettingsSchema>

export const InputLossActionForUdpOutSchema = Type.Union(
  [Type.Literal('DROP_PROGRAM'), Type.Literal('DROP_TS'), Type.Literal('EMIT_PROGRAM')],
  { ref: 'InputLossActionForUdpOut', description: 'Input Loss Action For Udp Out' },
)

export type InputLossActionForUdpOut = Static<typeof InputLossActionForUdpOutSchema>

export const UdpTimedMetadataId3FrameSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('PRIV'), Type.Literal('TDRL')],
  { ref: 'UdpTimedMetadataId3Frame', description: 'Udp Timed Metadata Id3 Frame' },
)

export type UdpTimedMetadataId3Frame = Static<typeof UdpTimedMetadataId3FrameSchema>

export const UdpGroupSettingsSchema = Type.Object(
  {
    InputLossAction: Type.Optional(
      Type.Intersect([
        InputLossActionForUdpOutSchema,
        Type.Any({
          description:
            'Specifies behavior of last resort when input video is lost, and no more backup inputs are available. When dropTs is selected the entire transport stream will stop being emitted.  When dropProgram is selected the program can be dropped from the transport stream (and replaced with null packets to meet the TS bitrate requirement).  Or, when emitProgram is chosen the transport stream will continue to be produced normally with repeat frames, black frames, or slate frames substituted for the absent input video.',
        }),
      ]),
    ),
    TimedMetadataId3Frame: Type.Optional(
      Type.Intersect([
        UdpTimedMetadataId3FrameSchema,
        Type.Any({ description: 'Indicates ID3 frame that has the timecode.' }),
      ]),
    ),
    TimedMetadataId3Period: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({ description: 'Timed Metadata interval in seconds.' }),
      ]),
    ),
  },
  { ref: 'UdpGroupSettings', description: 'Udp Group Settings' },
)

export type UdpGroupSettings = Static<typeof UdpGroupSettingsSchema>

export const OutputGroupSettingsSchema = Type.Object(
  {
    ArchiveGroupSettings: Type.Optional(Type.Intersect([ArchiveGroupSettingsSchema, Type.Any()])),
    FrameCaptureGroupSettings: Type.Optional(
      Type.Intersect([FrameCaptureGroupSettingsSchema, Type.Any()]),
    ),
    HlsGroupSettings: Type.Optional(Type.Intersect([HlsGroupSettingsSchema, Type.Any()])),
    MediaPackageGroupSettings: Type.Optional(
      Type.Intersect([MediaPackageGroupSettingsSchema, Type.Any()]),
    ),
    MsSmoothGroupSettings: Type.Optional(Type.Intersect([MsSmoothGroupSettingsSchema, Type.Any()])),
    MultiplexGroupSettings: Type.Optional(
      Type.Intersect([MultiplexGroupSettingsSchema, Type.Any()]),
    ),
    RtmpGroupSettings: Type.Optional(Type.Intersect([RtmpGroupSettingsSchema, Type.Any()])),
    UdpGroupSettings: Type.Optional(Type.Intersect([UdpGroupSettingsSchema, Type.Any()])),
  },
  { ref: 'OutputGroupSettings', description: 'Output Group Settings' },
)

export type OutputGroupSettings = Static<typeof OutputGroupSettingsSchema>

export const StringMin1Max255Schema = Type.String({
  ref: '__stringMin1Max255',
  minLength: 1,
  maxLength: 255,
  description: 'Placeholder documentation for __stringMin1Max255',
})

export type StringMin1Max255 = Static<typeof StringMin1Max255Schema>

export const M2tsAbsentInputAudioBehaviorSchema = Type.Union(
  [Type.Literal('DROP'), Type.Literal('ENCODE_SILENCE')],
  { ref: 'M2tsAbsentInputAudioBehavior', description: 'M2ts Absent Input Audio Behavior' },
)

export type M2tsAbsentInputAudioBehavior = Static<typeof M2tsAbsentInputAudioBehaviorSchema>

export const M2tsAribSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'M2tsArib',
  description: 'M2ts Arib',
})

export type M2tsArib = Static<typeof M2tsAribSchema>

export const M2tsAribCaptionsPidControlSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('USE_CONFIGURED')],
  { ref: 'M2tsAribCaptionsPidControl', description: 'M2ts Arib Captions Pid Control' },
)

export type M2tsAribCaptionsPidControl = Static<typeof M2tsAribCaptionsPidControlSchema>

export const M2tsAudioBufferModelSchema = Type.Union([Type.Literal('ATSC'), Type.Literal('DVB')], {
  ref: 'M2tsAudioBufferModel',
  description: 'M2ts Audio Buffer Model',
})

export type M2tsAudioBufferModel = Static<typeof M2tsAudioBufferModelSchema>

export const M2tsAudioStreamTypeSchema = Type.Union([Type.Literal('ATSC'), Type.Literal('DVB')], {
  ref: 'M2tsAudioStreamType',
  description: 'M2ts Audio Stream Type',
})

export type M2tsAudioStreamType = Static<typeof M2tsAudioStreamTypeSchema>

export const M2tsBufferModelSchema = Type.Union([Type.Literal('MULTIPLEX'), Type.Literal('NONE')], {
  ref: 'M2tsBufferModel',
  description: 'M2ts Buffer Model',
})

export type M2tsBufferModel = Static<typeof M2tsBufferModelSchema>

export const M2tsCcDescriptorSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'M2tsCcDescriptor', description: 'M2ts Cc Descriptor' },
)

export type M2tsCcDescriptor = Static<typeof M2tsCcDescriptorSchema>

export const IntegerMin0Max65536Schema = Type.Integer({
  ref: '__integerMin0Max65536',
  minimum: 0,
  maximum: 65536,
  description: 'Placeholder documentation for __integerMin0Max65536',
})

export type IntegerMin0Max65536 = Static<typeof IntegerMin0Max65536Schema>

export const StringMin1Max256Schema = Type.String({
  ref: '__stringMin1Max256',
  minLength: 1,
  maxLength: 256,
  description: 'Placeholder documentation for __stringMin1Max256',
})

export type StringMin1Max256 = Static<typeof StringMin1Max256Schema>

export const IntegerMin25Max10000Schema = Type.Integer({
  ref: '__integerMin25Max10000',
  minimum: 25,
  maximum: 10000,
  description: 'Placeholder documentation for __integerMin25Max10000',
})

export type IntegerMin25Max10000 = Static<typeof IntegerMin25Max10000Schema>

export const DvbNitSettingsSchema = Type.Object(
  {
    NetworkId: Type.Intersect([
      IntegerMin0Max65536Schema,
      Type.Any({ description: 'The numeric value placed in the Network Information Table (NIT).' }),
    ]),
    NetworkName: Type.Intersect([
      StringMin1Max256Schema,
      Type.Any({
        description:
          'The network name text placed in the networkNameDescriptor inside the Network Information Table. Maximum length is 256 characters.',
      }),
    ]),
    RepInterval: Type.Optional(
      Type.Intersect([
        IntegerMin25Max10000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream.',
        }),
      ]),
    ),
  },
  { ref: 'DvbNitSettings', description: 'DVB Network Information Table (NIT)' },
)

export type DvbNitSettings = Static<typeof DvbNitSettingsSchema>

export const DvbSdtOutputSdtSchema = Type.Union(
  [
    Type.Literal('SDT_FOLLOW'),
    Type.Literal('SDT_FOLLOW_IF_PRESENT'),
    Type.Literal('SDT_MANUAL'),
    Type.Literal('SDT_NONE'),
  ],
  { ref: 'DvbSdtOutputSdt', description: 'Dvb Sdt Output Sdt' },
)

export type DvbSdtOutputSdt = Static<typeof DvbSdtOutputSdtSchema>

export const IntegerMin25Max2000Schema = Type.Integer({
  ref: '__integerMin25Max2000',
  minimum: 25,
  maximum: 2000,
  description: 'Placeholder documentation for __integerMin25Max2000',
})

export type IntegerMin25Max2000 = Static<typeof IntegerMin25Max2000Schema>

export const DvbSdtSettingsSchema = Type.Object(
  {
    OutputSdt: Type.Optional(
      Type.Intersect([
        DvbSdtOutputSdtSchema,
        Type.Any({
          description:
            'Selects method of inserting SDT information into output stream. The sdtFollow setting copies SDT information from input stream to output stream. The sdtFollowIfPresent setting copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. The sdtManual setting means user will enter the SDT information. The sdtNone setting means output stream will not contain SDT information.',
        }),
      ]),
    ),
    RepInterval: Type.Optional(
      Type.Intersect([
        IntegerMin25Max2000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream.',
        }),
      ]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([
        StringMin1Max256Schema,
        Type.Any({
          description:
            'The service name placed in the serviceDescriptor in the Service Description Table. Maximum length is 256 characters.',
        }),
      ]),
    ),
    ServiceProviderName: Type.Optional(
      Type.Intersect([
        StringMin1Max256Schema,
        Type.Any({
          description:
            'The service provider name placed in the serviceDescriptor in the Service Description Table. Maximum length is 256 characters.',
        }),
      ]),
    ),
  },
  { ref: 'DvbSdtSettings', description: 'DVB Service Description Table (SDT)' },
)

export type DvbSdtSettings = Static<typeof DvbSdtSettingsSchema>

export const IntegerMin1000Max30000Schema = Type.Integer({
  ref: '__integerMin1000Max30000',
  minimum: 1000,
  maximum: 30000,
  description: 'Placeholder documentation for __integerMin1000Max30000',
})

export type IntegerMin1000Max30000 = Static<typeof IntegerMin1000Max30000Schema>

export const DvbTdtSettingsSchema = Type.Object(
  {
    RepInterval: Type.Optional(
      Type.Intersect([
        IntegerMin1000Max30000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream.',
        }),
      ]),
    ),
  },
  { ref: 'DvbTdtSettings', description: 'DVB Time and Date Table (SDT)' },
)

export type DvbTdtSettings = Static<typeof DvbTdtSettingsSchema>

export const M2tsEbifControlSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('PASSTHROUGH')],
  { ref: 'M2tsEbifControl', description: 'M2ts Ebif Control' },
)

export type M2tsEbifControl = Static<typeof M2tsEbifControlSchema>

export const M2tsAudioIntervalSchema = Type.Union(
  [Type.Literal('VIDEO_AND_FIXED_INTERVALS'), Type.Literal('VIDEO_INTERVAL')],
  { ref: 'M2tsAudioInterval', description: 'M2ts Audio Interval' },
)

export type M2tsAudioInterval = Static<typeof M2tsAudioIntervalSchema>

export const M2tsEbpPlacementSchema = Type.Union(
  [Type.Literal('VIDEO_AND_AUDIO_PIDS'), Type.Literal('VIDEO_PID')],
  { ref: 'M2tsEbpPlacement', description: 'M2ts Ebp Placement' },
)

export type M2tsEbpPlacement = Static<typeof M2tsEbpPlacementSchema>

export const M2tsEsRateInPesSchema = Type.Union(
  [Type.Literal('EXCLUDE'), Type.Literal('INCLUDE')],
  { ref: 'M2tsEsRateInPes', description: 'M2ts Es Rate In Pes' },
)

export type M2tsEsRateInPes = Static<typeof M2tsEsRateInPesSchema>

export const DoubleMin0Schema = Type.Number({
  ref: '__doubleMin0',
  description: 'Placeholder documentation for __doubleMin0',
})

export type DoubleMin0 = Static<typeof DoubleMin0Schema>

export const M2tsKlvSchema = Type.Union([Type.Literal('NONE'), Type.Literal('PASSTHROUGH')], {
  ref: 'M2tsKlv',
  description: 'M2ts Klv',
})

export type M2tsKlv = Static<typeof M2tsKlvSchema>

export const M2tsNielsenId3BehaviorSchema = Type.Union(
  [Type.Literal('NO_PASSTHROUGH'), Type.Literal('PASSTHROUGH')],
  { ref: 'M2tsNielsenId3Behavior', description: 'M2ts Nielsen Id3 Behavior' },
)

export type M2tsNielsenId3Behavior = Static<typeof M2tsNielsenId3BehaviorSchema>

export const IntegerMin0Max1000Schema = Type.Integer({
  ref: '__integerMin0Max1000',
  minimum: 0,
  maximum: 1000,
  description: 'Placeholder documentation for __integerMin0Max1000',
})

export type IntegerMin0Max1000 = Static<typeof IntegerMin0Max1000Schema>

export const M2tsPcrControlSchema = Type.Union(
  [Type.Literal('CONFIGURED_PCR_PERIOD'), Type.Literal('PCR_EVERY_PES_PACKET')],
  { ref: 'M2tsPcrControl', description: 'M2ts Pcr Control' },
)

export type M2tsPcrControl = Static<typeof M2tsPcrControlSchema>

export const IntegerMin0Max500Schema = Type.Integer({
  ref: '__integerMin0Max500',
  minimum: 0,
  maximum: 500,
  description: 'Placeholder documentation for __integerMin0Max500',
})

export type IntegerMin0Max500 = Static<typeof IntegerMin0Max500Schema>

export const IntegerMin0Max65535Schema = Type.Integer({
  ref: '__integerMin0Max65535',
  minimum: 0,
  maximum: 65535,
  description: 'Placeholder documentation for __integerMin0Max65535',
})

export type IntegerMin0Max65535 = Static<typeof IntegerMin0Max65535Schema>

export const M2tsRateModeSchema = Type.Union([Type.Literal('CBR'), Type.Literal('VBR')], {
  ref: 'M2tsRateMode',
  description: 'M2ts Rate Mode',
})

export type M2tsRateMode = Static<typeof M2tsRateModeSchema>

export const M2tsScte35ControlSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('PASSTHROUGH')],
  { ref: 'M2tsScte35Control', description: 'M2ts Scte35 Control' },
)

export type M2tsScte35Control = Static<typeof M2tsScte35ControlSchema>

export const M2tsSegmentationMarkersSchema = Type.Union(
  [
    Type.Literal('EBP'),
    Type.Literal('EBP_LEGACY'),
    Type.Literal('NONE'),
    Type.Literal('PSI_SEGSTART'),
    Type.Literal('RAI_ADAPT'),
    Type.Literal('RAI_SEGSTART'),
  ],
  { ref: 'M2tsSegmentationMarkers', description: 'M2ts Segmentation Markers' },
)

export type M2tsSegmentationMarkers = Static<typeof M2tsSegmentationMarkersSchema>

export const M2tsSegmentationStyleSchema = Type.Union(
  [Type.Literal('MAINTAIN_CADENCE'), Type.Literal('RESET_CADENCE')],
  { ref: 'M2tsSegmentationStyle', description: 'M2ts Segmentation Style' },
)

export type M2tsSegmentationStyle = Static<typeof M2tsSegmentationStyleSchema>

export const DoubleMin1Schema = Type.Number({
  ref: '__doubleMin1',
  description: 'Placeholder documentation for __doubleMin1',
})

export type DoubleMin1 = Static<typeof DoubleMin1Schema>

export const M2tsTimedMetadataBehaviorSchema = Type.Union(
  [Type.Literal('NO_PASSTHROUGH'), Type.Literal('PASSTHROUGH')],
  { ref: 'M2tsTimedMetadataBehavior', description: 'M2ts Timed Metadata Behavior' },
)

export type M2tsTimedMetadataBehavior = Static<typeof M2tsTimedMetadataBehaviorSchema>

export const DoubleMin0Max5000Schema = Type.Number({
  ref: '__doubleMin0Max5000',
  description: 'Placeholder documentation for __doubleMin0Max5000',
})

export type DoubleMin0Max5000 = Static<typeof DoubleMin0Max5000Schema>

export const M2tsSettingsSchema = Type.Object(
  {
    AbsentInputAudioBehavior: Type.Optional(
      Type.Intersect([
        M2tsAbsentInputAudioBehaviorSchema,
        Type.Any({
          description:
            'When set to drop, output audio streams will be removed from the program if the selected input audio stream is removed from the input. This allows the output audio configuration to dynamically change based on input configuration. If this is set to encodeSilence, all output audio streams will output encoded silence when not connected to an active input stream.',
        }),
      ]),
    ),
    Arib: Type.Optional(
      Type.Intersect([
        M2tsAribSchema,
        Type.Any({
          description:
            'When set to enabled, uses ARIB-compliant field muxing and removes video descriptor.',
        }),
      ]),
    ),
    AribCaptionsPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) for ARIB Captions in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    AribCaptionsPidControl: Type.Optional(
      Type.Intersect([
        M2tsAribCaptionsPidControlSchema,
        Type.Any({
          description:
            'If set to auto, pid number used for ARIB Captions will be auto-selected from unused pids.  If set to useConfigured, ARIB Captions will be on the configured pid number.',
        }),
      ]),
    ),
    AudioBufferModel: Type.Optional(
      Type.Intersect([
        M2tsAudioBufferModelSchema,
        Type.Any({
          description:
            'When set to dvb, uses DVB buffer model for Dolby Digital audio.  When set to atsc, the ATSC model is used.',
        }),
      ]),
    ),
    AudioFramesPerPes: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({ description: 'The number of audio frames to insert for each PES packet.' }),
      ]),
    ),
    AudioPids: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values. Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    AudioStreamType: Type.Optional(
      Type.Intersect([
        M2tsAudioStreamTypeSchema,
        Type.Any({
          description:
            'When set to atsc, uses stream type = 0x81 for AC3 and stream type = 0x87 for EAC3. When set to dvb, uses stream type = 0x06.',
        }),
      ]),
    ),
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'The output bitrate of the transport stream in bits per second. Setting to 0 lets the muxer automatically determine the appropriate bitrate.',
        }),
      ]),
    ),
    BufferModel: Type.Optional(
      Type.Intersect([
        M2tsBufferModelSchema,
        Type.Any({
          description:
            'Controls the timing accuracy for output network traffic. Leave as MULTIPLEX to ensure accurate network packet timing. Or set to NONE, which might result in lower latency but will result in more variability in output network packet timing. This variability might cause interruptions, jitter, or bursty behavior in your playback or receiving devices.',
        }),
      ]),
    ),
    CcDescriptor: Type.Optional(
      Type.Intersect([
        M2tsCcDescriptorSchema,
        Type.Any({
          description: 'When set to enabled, generates captionServiceDescriptor in PMT.',
        }),
      ]),
    ),
    DvbNitSettings: Type.Optional(
      Type.Intersect([
        DvbNitSettingsSchema,
        Type.Any({
          description:
            'Inserts DVB Network Information Table (NIT) at the specified table repetition interval.',
        }),
      ]),
    ),
    DvbSdtSettings: Type.Optional(
      Type.Intersect([
        DvbSdtSettingsSchema,
        Type.Any({
          description:
            'Inserts DVB Service Description Table (SDT) at the specified table repetition interval.',
        }),
      ]),
    ),
    DvbSubPids: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) for input source DVB Subtitle data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    DvbTdtSettings: Type.Optional(
      Type.Intersect([
        DvbTdtSettingsSchema,
        Type.Any({
          description:
            'Inserts DVB Time and Date Table (TDT) at the specified table repetition interval.',
        }),
      ]),
    ),
    DvbTeletextPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) for input source DVB Teletext data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    Ebif: Type.Optional(
      Type.Intersect([
        M2tsEbifControlSchema,
        Type.Any({
          description:
            'If set to passthrough, passes any EBIF data from the input source to this output.',
        }),
      ]),
    ),
    EbpAudioInterval: Type.Optional(
      Type.Intersect([
        M2tsAudioIntervalSchema,
        Type.Any({
          description:
            'When videoAndFixedIntervals is selected, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. Only available when EBP Cablelabs segmentation markers are selected.  Partitions 1 and 2 will always follow the video interval.',
        }),
      ]),
    ),
    EbpLookaheadMs: Type.Optional(
      Type.Intersect([
        IntegerMin0Max10000Schema,
        Type.Any({
          description:
            'When set, enforces that Encoder Boundary Points do not come within the specified time interval of each other by looking ahead at input video. If another EBP is going to come in within the specified time interval, the current EBP is not emitted, and the segment is "stretched" to the next marker.  The lookahead value does not add latency to the system. The Live Event must be configured elsewhere to create sufficient latency to make the lookahead accurate.',
        }),
      ]),
    ),
    EbpPlacement: Type.Optional(
      Type.Intersect([
        M2tsEbpPlacementSchema,
        Type.Any({
          description:
            'Controls placement of EBP on Audio PIDs. If set to videoAndAudioPids, EBP markers will be placed on the video PID and all audio PIDs.  If set to videoPid, EBP markers will be placed on only the video PID.',
        }),
      ]),
    ),
    EcmPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This field is unused and deprecated.' }),
      ]),
    ),
    EsRateInPes: Type.Optional(
      Type.Intersect([
        M2tsEsRateInPesSchema,
        Type.Any({ description: 'Include or exclude the ES Rate field in the PES header.' }),
      ]),
    ),
    EtvPlatformPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) for input source ETV Platform data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    EtvSignalPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) for input source ETV Signal data to this output. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    FragmentTime: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description: 'The length in seconds of each fragment. Only used with EBP markers.',
        }),
      ]),
    ),
    Klv: Type.Optional(
      Type.Intersect([
        M2tsKlvSchema,
        Type.Any({
          description:
            'If set to passthrough, passes any KLV data from the input source to this output.',
        }),
      ]),
    ),
    KlvDataPids: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) for input source KLV data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    NielsenId3Behavior: Type.Optional(
      Type.Intersect([
        M2tsNielsenId3BehaviorSchema,
        Type.Any({
          description:
            'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
        }),
      ]),
    ),
    NullPacketBitrate: Type.Optional(
      Type.Intersect([
        DoubleMin0Schema,
        Type.Any({
          description:
            'Value in bits per second of extra null packets to insert into the transport stream. This can be used if a downstream encryption system requires periodic null packets.',
        }),
      ]),
    ),
    PatInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream.  Valid values are 0, 10..1000.',
        }),
      ]),
    ),
    PcrControl: Type.Optional(
      Type.Intersect([
        M2tsPcrControlSchema,
        Type.Any({
          description:
            'When set to pcrEveryPesPacket, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
        }),
      ]),
    ),
    PcrPeriod: Type.Optional(
      Type.Intersect([
        IntegerMin0Max500Schema,
        Type.Any({
          description:
            'Maximum time in milliseconds between Program Clock Reference (PCRs) inserted into the transport stream.',
        }),
      ]),
    ),
    PcrPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    PmtInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream. Valid values are 0, 10..1000.',
        }),
      ]),
    ),
    PmtPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. Can be entered as a decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    ProgramNum: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description: 'The value of the program number field in the Program Map Table.',
        }),
      ]),
    ),
    RateMode: Type.Optional(
      Type.Intersect([
        M2tsRateModeSchema,
        Type.Any({
          description:
            'When vbr, does not insert null packets into transport stream to fill specified bitrate. The bitrate setting acts as the maximum bitrate when vbr is set.',
        }),
      ]),
    ),
    Scte27Pids: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) for input source SCTE-27 data to this output. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.  Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    Scte35Control: Type.Optional(
      Type.Intersect([
        M2tsScte35ControlSchema,
        Type.Any({
          description: 'Optionally pass SCTE-35 signals from the input source to this output.',
        }),
      ]),
    ),
    Scte35Pid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the SCTE-35 stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    SegmentationMarkers: Type.Optional(
      Type.Intersect([
        M2tsSegmentationMarkersSchema,
        Type.Any({
          description:
            'Inserts segmentation markers at each segmentationTime period. raiSegstart sets the Random Access Indicator bit in the adaptation field. raiAdapt sets the RAI bit and adds the current timecode in the private data bytes. psiSegstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebpLegacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
        }),
      ]),
    ),
    SegmentationStyle: Type.Optional(
      Type.Intersect([
        M2tsSegmentationStyleSchema,
        Type.Any({
          description:
            'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted.\n\nWhen a segmentation style of "resetCadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of $segmentationTime seconds.\n\nWhen a segmentation style of "maintainCadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentationTime seconds. Note that EBP lookahead is a slight exception to this rule.',
        }),
      ]),
    ),
    SegmentationTime: Type.Optional(
      Type.Intersect([
        DoubleMin1Schema,
        Type.Any({
          description:
            'The length in seconds of each segment. Required unless markers is set to _none_.',
        }),
      ]),
    ),
    TimedMetadataBehavior: Type.Optional(
      Type.Intersect([
        M2tsTimedMetadataBehaviorSchema,
        Type.Any({
          description:
            'When set to passthrough, timed metadata will be passed through from input to output.',
        }),
      ]),
    ),
    TimedMetadataPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the timed metadata stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    TransportStreamId: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description: 'The value of the transport stream ID field in the Program Map Table.',
        }),
      ]),
    ),
    VideoPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the elementary video stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    Scte35PrerollPullupMilliseconds: Type.Optional(
      Type.Intersect([
        DoubleMin0Max5000Schema,
        Type.Any({
          description:
            "Defines the amount SCTE-35 preroll will be increased (in milliseconds) on the output. Preroll is the amount of time between the presence of a SCTE-35 indication in a transport stream and the PTS of the video frame it references. Zero means don't add pullup (it doesn't mean set the preroll to zero). Negative pullup is not supported, which means that you can't make the preroll shorter. Be aware that latency in the output will increase by the pullup amount.",
        }),
      ]),
    ),
  },
  { ref: 'M2tsSettings', description: 'M2ts Settings' },
)

export type M2tsSettings = Static<typeof M2tsSettingsSchema>

export const RawSettingsSchema = Type.Object(
  {},
  { ref: 'RawSettings', description: 'Raw Settings' },
)

export type RawSettings = Static<typeof RawSettingsSchema>

export const ArchiveContainerSettingsSchema = Type.Object(
  {
    M2tsSettings: Type.Optional(Type.Intersect([M2tsSettingsSchema, Type.Any()])),
    RawSettings: Type.Optional(Type.Intersect([RawSettingsSchema, Type.Any()])),
  },
  { ref: 'ArchiveContainerSettings', description: 'Archive Container Settings' },
)

export type ArchiveContainerSettings = Static<typeof ArchiveContainerSettingsSchema>

export const ArchiveOutputSettingsSchema = Type.Object(
  {
    ContainerSettings: Type.Intersect([
      ArchiveContainerSettingsSchema,
      Type.Any({ description: 'Settings specific to the container type of the file.' }),
    ]),
    Extension: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Output file extension. If excluded, this will be auto-selected from the container type.',
        }),
      ]),
    ),
    NameModifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'String concatenated to the end of the destination filename.  Required for multiple outputs of the same type.',
        }),
      ]),
    ),
  },
  { ref: 'ArchiveOutputSettings', description: 'Archive Output Settings' },
)

export type ArchiveOutputSettings = Static<typeof ArchiveOutputSettingsSchema>

export const FrameCaptureOutputSettingsSchema = Type.Object(
  {
    NameModifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Required if the output group contains more than one output. This modifier forms part of the output file name.',
        }),
      ]),
    ),
  },
  { ref: 'FrameCaptureOutputSettings', description: 'Frame Capture Output Settings' },
)

export type FrameCaptureOutputSettings = Static<typeof FrameCaptureOutputSettingsSchema>

export const HlsH265PackagingTypeSchema = Type.Union([Type.Literal('HEV1'), Type.Literal('HVC1')], {
  ref: 'HlsH265PackagingType',
  description: 'Hls H265 Packaging Type',
})

export type HlsH265PackagingType = Static<typeof HlsH265PackagingTypeSchema>

export const AudioOnlyHlsTrackTypeSchema = Type.Union(
  [
    Type.Literal('ALTERNATE_AUDIO_AUTO_SELECT'),
    Type.Literal('ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT'),
    Type.Literal('ALTERNATE_AUDIO_NOT_AUTO_SELECT'),
    Type.Literal('AUDIO_ONLY_VARIANT_STREAM'),
  ],
  { ref: 'AudioOnlyHlsTrackType', description: 'Audio Only Hls Track Type' },
)

export type AudioOnlyHlsTrackType = Static<typeof AudioOnlyHlsTrackTypeSchema>

export const AudioOnlyHlsSegmentTypeSchema = Type.Union(
  [Type.Literal('AAC'), Type.Literal('FMP4')],
  { ref: 'AudioOnlyHlsSegmentType', description: 'Audio Only Hls Segment Type' },
)

export type AudioOnlyHlsSegmentType = Static<typeof AudioOnlyHlsSegmentTypeSchema>

export const AudioOnlyHlsSettingsSchema = Type.Object(
  {
    AudioGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the group to which the audio Rendition belongs.' }),
      ]),
    ),
    AudioOnlyImage: Type.Optional(
      Type.Intersect([
        InputLocationSchema,
        Type.Any({
          description:
            'Optional. Specifies the .jpg or .png image to use as the cover art for an audio-only output. We recommend a low bit-size file because the image increases the output audio bandwidth.\n\nThe image is attached to the audio as an ID3 tag, frame type APIC, picture type 0x10, as per the "ID3 tag version 2.4.0 - Native Frames" standard.',
        }),
      ]),
    ),
    AudioTrackType: Type.Optional(
      Type.Intersect([
        AudioOnlyHlsTrackTypeSchema,
        Type.Any({
          description:
            'Four types of audio-only tracks are supported:\n\nAudio-Only Variant Stream\nThe client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest.\n\nAlternate Audio, Auto Select, Default\nAlternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES\n\nAlternate Audio, Auto Select, Not Default\nAlternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES\n\nAlternate Audio, not Auto Select\nAlternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
        }),
      ]),
    ),
    SegmentType: Type.Optional(
      Type.Intersect([
        AudioOnlyHlsSegmentTypeSchema,
        Type.Any({ description: 'Specifies the segment type.' }),
      ]),
    ),
  },
  { ref: 'AudioOnlyHlsSettings', description: 'Audio Only Hls Settings' },
)

export type AudioOnlyHlsSettings = Static<typeof AudioOnlyHlsSettingsSchema>

export const Fmp4NielsenId3BehaviorSchema = Type.Union(
  [Type.Literal('NO_PASSTHROUGH'), Type.Literal('PASSTHROUGH')],
  { ref: 'Fmp4NielsenId3Behavior', description: 'Fmp4 Nielsen Id3 Behavior' },
)

export type Fmp4NielsenId3Behavior = Static<typeof Fmp4NielsenId3BehaviorSchema>

export const Fmp4TimedMetadataBehaviorSchema = Type.Union(
  [Type.Literal('NO_PASSTHROUGH'), Type.Literal('PASSTHROUGH')],
  { ref: 'Fmp4TimedMetadataBehavior', description: 'Fmp4 Timed Metadata Behavior' },
)

export type Fmp4TimedMetadataBehavior = Static<typeof Fmp4TimedMetadataBehaviorSchema>

export const Fmp4HlsSettingsSchema = Type.Object(
  {
    AudioRenditionSets: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
        }),
      ]),
    ),
    NielsenId3Behavior: Type.Optional(
      Type.Intersect([
        Fmp4NielsenId3BehaviorSchema,
        Type.Any({
          description:
            'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
        }),
      ]),
    ),
    TimedMetadataBehavior: Type.Optional(
      Type.Intersect([
        Fmp4TimedMetadataBehaviorSchema,
        Type.Any({
          description:
            'When set to passthrough, timed metadata is passed through from input to output.',
        }),
      ]),
    ),
  },
  { ref: 'Fmp4HlsSettings', description: 'Fmp4 Hls Settings' },
)

export type Fmp4HlsSettings = Static<typeof Fmp4HlsSettingsSchema>

export const FrameCaptureHlsSettingsSchema = Type.Object(
  {},
  { ref: 'FrameCaptureHlsSettings', description: 'Frame Capture Hls Settings' },
)

export type FrameCaptureHlsSettings = Static<typeof FrameCaptureHlsSettingsSchema>

export const M3u8NielsenId3BehaviorSchema = Type.Union(
  [Type.Literal('NO_PASSTHROUGH'), Type.Literal('PASSTHROUGH')],
  { ref: 'M3u8NielsenId3Behavior', description: 'M3u8 Nielsen Id3 Behavior' },
)

export type M3u8NielsenId3Behavior = Static<typeof M3u8NielsenId3BehaviorSchema>

export const M3u8PcrControlSchema = Type.Union(
  [Type.Literal('CONFIGURED_PCR_PERIOD'), Type.Literal('PCR_EVERY_PES_PACKET')],
  { ref: 'M3u8PcrControl', description: 'M3u8 Pcr Control' },
)

export type M3u8PcrControl = Static<typeof M3u8PcrControlSchema>

export const M3u8Scte35BehaviorSchema = Type.Union(
  [Type.Literal('NO_PASSTHROUGH'), Type.Literal('PASSTHROUGH')],
  { ref: 'M3u8Scte35Behavior', description: 'M3u8 Scte35 Behavior' },
)

export type M3u8Scte35Behavior = Static<typeof M3u8Scte35BehaviorSchema>

export const M3u8TimedMetadataBehaviorSchema = Type.Union(
  [Type.Literal('NO_PASSTHROUGH'), Type.Literal('PASSTHROUGH')],
  { ref: 'M3u8TimedMetadataBehavior', description: 'M3u8 Timed Metadata Behavior' },
)

export type M3u8TimedMetadataBehavior = Static<typeof M3u8TimedMetadataBehaviorSchema>

export const M3u8SettingsSchema = Type.Object(
  {
    AudioFramesPerPes: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({ description: 'The number of audio frames to insert for each PES packet.' }),
      ]),
    ),
    AudioPids: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or hexadecimal values.',
        }),
      ]),
    ),
    EcmPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This parameter is unused and deprecated.' }),
      ]),
    ),
    NielsenId3Behavior: Type.Optional(
      Type.Intersect([
        M3u8NielsenId3BehaviorSchema,
        Type.Any({
          description:
            'If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
        }),
      ]),
    ),
    PatInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream. A value of \\"0\\" writes out the PMT once per segment file.',
        }),
      ]),
    ),
    PcrControl: Type.Optional(
      Type.Intersect([
        M3u8PcrControlSchema,
        Type.Any({
          description:
            'When set to pcrEveryPesPacket, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
        }),
      ]),
    ),
    PcrPeriod: Type.Optional(
      Type.Intersect([
        IntegerMin0Max500Schema,
        Type.Any({
          description:
            'Maximum time in milliseconds between Program Clock References (PCRs) inserted into the transport stream.',
        }),
      ]),
    ),
    PcrPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID. Can be entered as a decimal or hexadecimal value.',
        }),
      ]),
    ),
    PmtInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max1000Schema,
        Type.Any({
          description:
            'The number of milliseconds between instances of this table in the output transport stream. A value of \\"0\\" writes out the PMT once per segment file.',
        }),
      ]),
    ),
    PmtPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. Can be entered as a decimal or hexadecimal value.',
        }),
      ]),
    ),
    ProgramNum: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description: 'The value of the program number field in the Program Map Table.',
        }),
      ]),
    ),
    Scte35Behavior: Type.Optional(
      Type.Intersect([
        M3u8Scte35BehaviorSchema,
        Type.Any({
          description:
            'If set to passthrough, passes any SCTE-35 signals from the input source to this output.',
        }),
      ]),
    ),
    Scte35Pid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the SCTE-35 stream in the transport stream. Can be entered as a decimal or hexadecimal value.',
        }),
      ]),
    ),
    TimedMetadataBehavior: Type.Optional(
      Type.Intersect([
        M3u8TimedMetadataBehaviorSchema,
        Type.Any({
          description:
            'When set to passthrough, timed metadata is passed through from input to output.',
        }),
      ]),
    ),
    TimedMetadataPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the timed metadata stream in the transport stream. Can be entered as a decimal or hexadecimal value.  Valid values are 32 (or 0x20)..8182 (or 0x1ff6).',
        }),
      ]),
    ),
    TransportStreamId: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65535Schema,
        Type.Any({
          description: 'The value of the transport stream ID field in the Program Map Table.',
        }),
      ]),
    ),
    VideoPid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Packet Identifier (PID) of the elementary video stream in the transport stream. Can be entered as a decimal or hexadecimal value.',
        }),
      ]),
    ),
  },
  { ref: 'M3u8Settings', description: 'Settings information for the .m3u8 container' },
)

export type M3u8Settings = Static<typeof M3u8SettingsSchema>

export const StandardHlsSettingsSchema = Type.Object(
  {
    AudioRenditionSets: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
        }),
      ]),
    ),
    M3u8Settings: Type.Intersect([M3u8SettingsSchema, Type.Any()]),
  },
  { ref: 'StandardHlsSettings', description: 'Standard Hls Settings' },
)

export type StandardHlsSettings = Static<typeof StandardHlsSettingsSchema>

export const HlsSettingsSchema = Type.Object(
  {
    AudioOnlyHlsSettings: Type.Optional(Type.Intersect([AudioOnlyHlsSettingsSchema, Type.Any()])),
    Fmp4HlsSettings: Type.Optional(Type.Intersect([Fmp4HlsSettingsSchema, Type.Any()])),
    FrameCaptureHlsSettings: Type.Optional(
      Type.Intersect([FrameCaptureHlsSettingsSchema, Type.Any()]),
    ),
    StandardHlsSettings: Type.Optional(Type.Intersect([StandardHlsSettingsSchema, Type.Any()])),
  },
  { ref: 'HlsSettings', description: 'Hls Settings' },
)

export type HlsSettings = Static<typeof HlsSettingsSchema>

export const HlsOutputSettingsSchema = Type.Object(
  {
    H265PackagingType: Type.Optional(
      Type.Intersect([
        HlsH265PackagingTypeSchema,
        Type.Any({
          description:
            'Only applicable when this output is referencing an H.265 video description.\nSpecifies whether MP4 segments should be packaged as HEV1 or HVC1.',
        }),
      ]),
    ),
    HlsSettings: Type.Intersect([
      HlsSettingsSchema,
      Type.Any({
        description:
          'Settings regarding the underlying stream. These settings are different for audio-only outputs.',
      }),
    ]),
    NameModifier: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({
          description:
            'String concatenated to the end of the destination filename. Accepts \\"Format Identifiers\\":#formatIdentifierParameters.',
        }),
      ]),
    ),
    SegmentModifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'String concatenated to end of segment filenames.' }),
      ]),
    ),
  },
  { ref: 'HlsOutputSettings', description: 'Hls Output Settings' },
)

export type HlsOutputSettings = Static<typeof HlsOutputSettingsSchema>

export const MediaPackageOutputSettingsSchema = Type.Object(
  {},
  { ref: 'MediaPackageOutputSettings', description: 'Media Package Output Settings' },
)

export type MediaPackageOutputSettings = Static<typeof MediaPackageOutputSettingsSchema>

export const MsSmoothH265PackagingTypeSchema = Type.Union(
  [Type.Literal('HEV1'), Type.Literal('HVC1')],
  { ref: 'MsSmoothH265PackagingType', description: 'Ms Smooth H265 Packaging Type' },
)

export type MsSmoothH265PackagingType = Static<typeof MsSmoothH265PackagingTypeSchema>

export const MsSmoothOutputSettingsSchema = Type.Object(
  {
    H265PackagingType: Type.Optional(
      Type.Intersect([
        MsSmoothH265PackagingTypeSchema,
        Type.Any({
          description:
            'Only applicable when this output is referencing an H.265 video description.\nSpecifies whether MP4 segments should be packaged as HEV1 or HVC1.',
        }),
      ]),
    ),
    NameModifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'String concatenated to the end of the destination filename.  Required for multiple outputs of the same type.',
        }),
      ]),
    ),
  },
  { ref: 'MsSmoothOutputSettings', description: 'Ms Smooth Output Settings' },
)

export type MsSmoothOutputSettings = Static<typeof MsSmoothOutputSettingsSchema>

export const MultiplexOutputSettingsSchema = Type.Object(
  {
    Destination: Type.Intersect([
      OutputLocationRefSchema,
      Type.Any({ description: 'Destination is a Multiplex.' }),
    ]),
  },
  { ref: 'MultiplexOutputSettings', description: 'Multiplex Output Settings' },
)

export type MultiplexOutputSettings = Static<typeof MultiplexOutputSettingsSchema>

export const RtmpOutputCertificateModeSchema = Type.Union(
  [Type.Literal('SELF_SIGNED'), Type.Literal('VERIFY_AUTHENTICITY')],
  { ref: 'RtmpOutputCertificateMode', description: 'Rtmp Output Certificate Mode' },
)

export type RtmpOutputCertificateMode = Static<typeof RtmpOutputCertificateModeSchema>

export const RtmpOutputSettingsSchema = Type.Object(
  {
    CertificateMode: Type.Optional(
      Type.Intersect([
        RtmpOutputCertificateModeSchema,
        Type.Any({
          description:
            'If set to verifyAuthenticity, verify the tls certificate chain to a trusted Certificate Authority (CA).  This will cause rtmps outputs with self-signed certificates to fail.',
        }),
      ]),
    ),
    ConnectionRetryInterval: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Number of seconds to wait before retrying a connection to the Flash Media server if the connection is lost.',
        }),
      ]),
    ),
    Destination: Type.Intersect([
      OutputLocationRefSchema,
      Type.Any({
        description:
          'The RTMP endpoint excluding the stream name (eg. rtmp://host/appname). For connection to Akamai, a username and password must be supplied. URI fields accept format identifiers.',
      }),
    ]),
    NumRetries: Type.Optional(
      Type.Intersect([IntegerMin0Schema, Type.Any({ description: 'Number of retry attempts.' })]),
    ),
  },
  { ref: 'RtmpOutputSettings', description: 'Rtmp Output Settings' },
)

export type RtmpOutputSettings = Static<typeof RtmpOutputSettingsSchema>

export const UdpContainerSettingsSchema = Type.Object(
  { M2tsSettings: Type.Optional(Type.Intersect([M2tsSettingsSchema, Type.Any()])) },
  { ref: 'UdpContainerSettings', description: 'Udp Container Settings' },
)

export type UdpContainerSettings = Static<typeof UdpContainerSettingsSchema>

export const IntegerMin4Max20Schema = Type.Integer({
  ref: '__integerMin4Max20',
  minimum: 4,
  maximum: 20,
  description: 'Placeholder documentation for __integerMin4Max20',
})

export type IntegerMin4Max20 = Static<typeof IntegerMin4Max20Schema>

export const FecOutputIncludeFecSchema = Type.Union(
  [Type.Literal('COLUMN'), Type.Literal('COLUMN_AND_ROW')],
  { ref: 'FecOutputIncludeFec', description: 'Fec Output Include Fec' },
)

export type FecOutputIncludeFec = Static<typeof FecOutputIncludeFecSchema>

export const IntegerMin1Max20Schema = Type.Integer({
  ref: '__integerMin1Max20',
  minimum: 1,
  maximum: 20,
  description: 'Placeholder documentation for __integerMin1Max20',
})

export type IntegerMin1Max20 = Static<typeof IntegerMin1Max20Schema>

export const FecOutputSettingsSchema = Type.Object(
  {
    ColumnDepth: Type.Optional(
      Type.Intersect([
        IntegerMin4Max20Schema,
        Type.Any({
          description:
            'Parameter D from SMPTE 2022-1. The height of the FEC protection matrix.  The number of transport stream packets per column error correction packet. Must be between 4 and 20, inclusive.',
        }),
      ]),
    ),
    IncludeFec: Type.Optional(
      Type.Intersect([
        FecOutputIncludeFecSchema,
        Type.Any({ description: 'Enables column only or column and row based FEC' }),
      ]),
    ),
    RowLength: Type.Optional(
      Type.Intersect([
        IntegerMin1Max20Schema,
        Type.Any({
          description:
            'Parameter L from SMPTE 2022-1. The width of the FEC protection matrix.  Must be between 1 and 20, inclusive. If only Column FEC is used, then larger values increase robustness.  If Row FEC is used, then this is the number of transport stream packets per row error correction packet, and the value must be between 4 and 20, inclusive, if includeFec is columnAndRow. If includeFec is column, this value must be 1 to 20, inclusive.',
        }),
      ]),
    ),
  },
  { ref: 'FecOutputSettings', description: 'Fec Output Settings' },
)

export type FecOutputSettings = Static<typeof FecOutputSettingsSchema>

export const UdpOutputSettingsSchema = Type.Object(
  {
    BufferMsec: Type.Optional(
      Type.Intersect([
        IntegerMin0Max10000Schema,
        Type.Any({
          description:
            'UDP output buffering in milliseconds. Larger values increase latency through the transcoder but simultaneously assist the transcoder in maintaining a constant, low-jitter UDP/RTP output while accommodating clock recovery, input switching, input disruptions, picture reordering, etc.',
        }),
      ]),
    ),
    ContainerSettings: Type.Intersect([UdpContainerSettingsSchema, Type.Any()]),
    Destination: Type.Intersect([
      OutputLocationRefSchema,
      Type.Any({
        description:
          'Destination address and port number for RTP or UDP packets. Can be unicast or multicast RTP or UDP (eg. rtp://239.10.10.10:5001 or udp://10.100.100.100:5002).',
      }),
    ]),
    FecOutputSettings: Type.Optional(
      Type.Intersect([
        FecOutputSettingsSchema,
        Type.Any({
          description:
            'Settings for enabling and adjusting Forward Error Correction on UDP outputs.',
        }),
      ]),
    ),
  },
  { ref: 'UdpOutputSettings', description: 'Udp Output Settings' },
)

export type UdpOutputSettings = Static<typeof UdpOutputSettingsSchema>

export const OutputSettingsSchema = Type.Object(
  {
    ArchiveOutputSettings: Type.Optional(Type.Intersect([ArchiveOutputSettingsSchema, Type.Any()])),
    FrameCaptureOutputSettings: Type.Optional(
      Type.Intersect([FrameCaptureOutputSettingsSchema, Type.Any()]),
    ),
    HlsOutputSettings: Type.Optional(Type.Intersect([HlsOutputSettingsSchema, Type.Any()])),
    MediaPackageOutputSettings: Type.Optional(
      Type.Intersect([MediaPackageOutputSettingsSchema, Type.Any()]),
    ),
    MsSmoothOutputSettings: Type.Optional(
      Type.Intersect([MsSmoothOutputSettingsSchema, Type.Any()]),
    ),
    MultiplexOutputSettings: Type.Optional(
      Type.Intersect([MultiplexOutputSettingsSchema, Type.Any()]),
    ),
    RtmpOutputSettings: Type.Optional(Type.Intersect([RtmpOutputSettingsSchema, Type.Any()])),
    UdpOutputSettings: Type.Optional(Type.Intersect([UdpOutputSettingsSchema, Type.Any()])),
  },
  { ref: 'OutputSettings', description: 'Output Settings' },
)

export type OutputSettings = Static<typeof OutputSettingsSchema>

export const OutputSchema = Type.Object(
  {
    AudioDescriptionNames: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'The names of the AudioDescriptions used as audio sources for this output.',
        }),
      ]),
    ),
    CaptionDescriptionNames: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The names of the CaptionDescriptions used as caption sources for this output.',
        }),
      ]),
    ),
    OutputName: Type.Optional(
      Type.Intersect([
        StringMin1Max255Schema,
        Type.Any({ description: 'The name used to identify an output.' }),
      ]),
    ),
    OutputSettings: Type.Intersect([
      OutputSettingsSchema,
      Type.Any({ description: 'Output type-specific settings.' }),
    ]),
    VideoDescriptionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the VideoDescription used as the source for this output.',
        }),
      ]),
    ),
  },
  { ref: 'Output', description: 'Output settings. There can be multiple outputs within a group.' },
)

export type Output = Static<typeof OutputSchema>

export const ListOfOutputSchema = Type.Array(OutputSchema, {
  ref: '__listOfOutput',
  description: 'Placeholder documentation for __listOfOutput',
})

export type ListOfOutput = Static<typeof ListOfOutputSchema>

export const OutputGroupSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringMax32Schema,
        Type.Any({ description: 'Custom output group name optionally defined by the user.' }),
      ]),
    ),
    OutputGroupSettings: Type.Intersect([
      OutputGroupSettingsSchema,
      Type.Any({ description: 'Settings associated with the output group.' }),
    ]),
    Outputs: Type.Intersect([ListOfOutputSchema, Type.Any()]),
  },
  {
    ref: 'OutputGroup',
    description:
      'Output groups for this Live Event. Output groups contain information about where streams should be distributed.',
  },
)

export type OutputGroup = Static<typeof OutputGroupSchema>

export const ListOfOutputGroupSchema = Type.Array(OutputGroupSchema, {
  ref: '__listOfOutputGroup',
  description: 'Placeholder documentation for __listOfOutputGroup',
})

export type ListOfOutputGroup = Static<typeof ListOfOutputGroupSchema>

export const TimecodeConfigSourceSchema = Type.Union(
  [Type.Literal('EMBEDDED'), Type.Literal('SYSTEMCLOCK'), Type.Literal('ZEROBASED')],
  { ref: 'TimecodeConfigSource', description: 'Timecode Config Source' },
)

export type TimecodeConfigSource = Static<typeof TimecodeConfigSourceSchema>

export const IntegerMin1Max1000000Schema = Type.Integer({
  ref: '__integerMin1Max1000000',
  minimum: 1,
  maximum: 1000000,
  description: 'Placeholder documentation for __integerMin1Max1000000',
})

export type IntegerMin1Max1000000 = Static<typeof IntegerMin1Max1000000Schema>

export const TimecodeConfigSchema = Type.Object(
  {
    Source: Type.Intersect([
      TimecodeConfigSourceSchema,
      Type.Any({
        description:
          'Identifies the source for the timecode that will be associated with the events outputs.\n-Embedded (embedded): Initialize the output timecode with timecode from the the source.  If no embedded timecode is detected in the source, the system falls back to using "Start at 0" (zerobased).\n-System Clock (systemclock): Use the UTC time.\n-Start at 0 (zerobased): The time of the first frame of the event will be 00:00:00:00.',
      }),
    ]),
    SyncThreshold: Type.Optional(
      Type.Intersect([
        IntegerMin1Max1000000Schema,
        Type.Any({
          description:
            'Threshold in frames beyond which output timecode is resynchronized to the input timecode. Discrepancies below this threshold are permitted to avoid unnecessary discontinuities in the output timecode. No timecode sync when this is not specified.',
        }),
      ]),
    ),
  },
  { ref: 'TimecodeConfig', description: 'Timecode Config' },
)

export type TimecodeConfig = Static<typeof TimecodeConfigSchema>

export const IntegerMin1Max3600000Schema = Type.Integer({
  ref: '__integerMin1Max3600000',
  minimum: 1,
  maximum: 3600000,
  description: 'Placeholder documentation for __integerMin1Max3600000',
})

export type IntegerMin1Max3600000 = Static<typeof IntegerMin1Max3600000Schema>

export const FrameCaptureIntervalUnitSchema = Type.Union(
  [Type.Literal('MILLISECONDS'), Type.Literal('SECONDS')],
  { ref: 'FrameCaptureIntervalUnit', description: 'Frame Capture Interval Unit' },
)

export type FrameCaptureIntervalUnit = Static<typeof FrameCaptureIntervalUnitSchema>

export const TimecodeBurninFontSizeSchema = Type.Union(
  [
    Type.Literal('EXTRA_SMALL_10'),
    Type.Literal('LARGE_48'),
    Type.Literal('MEDIUM_32'),
    Type.Literal('SMALL_16'),
  ],
  { ref: 'TimecodeBurninFontSize', description: 'Timecode Burnin Font Size' },
)

export type TimecodeBurninFontSize = Static<typeof TimecodeBurninFontSizeSchema>

export const TimecodeBurninPositionSchema = Type.Union(
  [
    Type.Literal('BOTTOM_CENTER'),
    Type.Literal('BOTTOM_LEFT'),
    Type.Literal('BOTTOM_RIGHT'),
    Type.Literal('MIDDLE_CENTER'),
    Type.Literal('MIDDLE_LEFT'),
    Type.Literal('MIDDLE_RIGHT'),
    Type.Literal('TOP_CENTER'),
    Type.Literal('TOP_LEFT'),
    Type.Literal('TOP_RIGHT'),
  ],
  { ref: 'TimecodeBurninPosition', description: 'Timecode Burnin Position' },
)

export type TimecodeBurninPosition = Static<typeof TimecodeBurninPositionSchema>

export const TimecodeBurninSettingsSchema = Type.Object(
  {
    FontSize: Type.Intersect([
      TimecodeBurninFontSizeSchema,
      Type.Any({ description: 'Choose a timecode burn-in font size' }),
    ]),
    Position: Type.Intersect([
      TimecodeBurninPositionSchema,
      Type.Any({ description: 'Choose a timecode burn-in output position' }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        StringMax255Schema,
        Type.Any({ description: 'Create a timecode burn-in prefix (optional)' }),
      ]),
    ),
  },
  { ref: 'TimecodeBurninSettings', description: 'Timecode Burnin Settings' },
)

export type TimecodeBurninSettings = Static<typeof TimecodeBurninSettingsSchema>

export const FrameCaptureSettingsSchema = Type.Object(
  {
    CaptureInterval: Type.Optional(
      Type.Intersect([
        IntegerMin1Max3600000Schema,
        Type.Any({
          description:
            'The frequency at which to capture frames for inclusion in the output. May be specified in either seconds or milliseconds, as specified by captureIntervalUnits.',
        }),
      ]),
    ),
    CaptureIntervalUnits: Type.Optional(
      Type.Intersect([
        FrameCaptureIntervalUnitSchema,
        Type.Any({ description: 'Unit for the frame capture interval.' }),
      ]),
    ),
    TimecodeBurninSettings: Type.Optional(
      Type.Intersect([
        TimecodeBurninSettingsSchema,
        Type.Any({ description: 'Timecode burn-in settings' }),
      ]),
    ),
  },
  { ref: 'FrameCaptureSettings', description: 'Frame Capture Settings' },
)

export type FrameCaptureSettings = Static<typeof FrameCaptureSettingsSchema>

export const H264AdaptiveQuantizationSchema = Type.Union(
  [
    Type.Literal('AUTO'),
    Type.Literal('HIGH'),
    Type.Literal('HIGHER'),
    Type.Literal('LOW'),
    Type.Literal('MAX'),
    Type.Literal('MEDIUM'),
    Type.Literal('OFF'),
  ],
  { ref: 'H264AdaptiveQuantization', description: 'H264 Adaptive Quantization' },
)

export type H264AdaptiveQuantization = Static<typeof H264AdaptiveQuantizationSchema>

export const AfdSignalingSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('FIXED'), Type.Literal('NONE')],
  { ref: 'AfdSignaling', description: 'Afd Signaling' },
)

export type AfdSignaling = Static<typeof AfdSignalingSchema>

export const IntegerMin1000Schema = Type.Integer({
  ref: '__integerMin1000',
  minimum: 1000,
  description: 'Placeholder documentation for __integerMin1000',
})

export type IntegerMin1000 = Static<typeof IntegerMin1000Schema>

export const H264ColorMetadataSchema = Type.Union(
  [Type.Literal('IGNORE'), Type.Literal('INSERT')],
  { ref: 'H264ColorMetadata', description: 'H264 Color Metadata' },
)

export type H264ColorMetadata = Static<typeof H264ColorMetadataSchema>

export const ColorSpacePassthroughSettingsSchema = Type.Object(
  {},
  {
    ref: 'ColorSpacePassthroughSettings',
    description: 'Passthrough applies no color space conversion to the output',
  },
)

export type ColorSpacePassthroughSettings = Static<typeof ColorSpacePassthroughSettingsSchema>

export const Rec601SettingsSchema = Type.Object(
  {},
  { ref: 'Rec601Settings', description: 'Rec601 Settings' },
)

export type Rec601Settings = Static<typeof Rec601SettingsSchema>

export const Rec709SettingsSchema = Type.Object(
  {},
  { ref: 'Rec709Settings', description: 'Rec709 Settings' },
)

export type Rec709Settings = Static<typeof Rec709SettingsSchema>

export const H264ColorSpaceSettingsSchema = Type.Object(
  {
    ColorSpacePassthroughSettings: Type.Optional(
      Type.Intersect([ColorSpacePassthroughSettingsSchema, Type.Any()]),
    ),
    Rec601Settings: Type.Optional(Type.Intersect([Rec601SettingsSchema, Type.Any()])),
    Rec709Settings: Type.Optional(Type.Intersect([Rec709SettingsSchema, Type.Any()])),
  },
  { ref: 'H264ColorSpaceSettings', description: 'H264 Color Space Settings' },
)

export type H264ColorSpaceSettings = Static<typeof H264ColorSpaceSettingsSchema>

export const H264EntropyEncodingSchema = Type.Union(
  [Type.Literal('CABAC'), Type.Literal('CAVLC')],
  { ref: 'H264EntropyEncoding', description: 'H264 Entropy Encoding' },
)

export type H264EntropyEncoding = Static<typeof H264EntropyEncodingSchema>

export const TemporalFilterPostFilterSharpeningSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  {
    ref: 'TemporalFilterPostFilterSharpening',
    description: 'Temporal Filter Post Filter Sharpening',
  },
)

export type TemporalFilterPostFilterSharpening = Static<
  typeof TemporalFilterPostFilterSharpeningSchema
>

export const TemporalFilterStrengthSchema = Type.Union(
  [
    Type.Literal('AUTO'),
    Type.Literal('STRENGTH_1'),
    Type.Literal('STRENGTH_2'),
    Type.Literal('STRENGTH_3'),
    Type.Literal('STRENGTH_4'),
    Type.Literal('STRENGTH_5'),
    Type.Literal('STRENGTH_6'),
    Type.Literal('STRENGTH_7'),
    Type.Literal('STRENGTH_8'),
    Type.Literal('STRENGTH_9'),
    Type.Literal('STRENGTH_10'),
    Type.Literal('STRENGTH_11'),
    Type.Literal('STRENGTH_12'),
    Type.Literal('STRENGTH_13'),
    Type.Literal('STRENGTH_14'),
    Type.Literal('STRENGTH_15'),
    Type.Literal('STRENGTH_16'),
  ],
  { ref: 'TemporalFilterStrength', description: 'Temporal Filter Strength' },
)

export type TemporalFilterStrength = Static<typeof TemporalFilterStrengthSchema>

export const TemporalFilterSettingsSchema = Type.Object(
  {
    PostFilterSharpening: Type.Optional(
      Type.Intersect([
        TemporalFilterPostFilterSharpeningSchema,
        Type.Any({
          description:
            'If you enable this filter, the results are the following:\n- If the source content is noisy (it contains excessive digital artifacts), the filter cleans up the source.\n- If the source content is already clean, the filter tends to decrease the bitrate, especially when the rate control mode is QVBR.',
        }),
      ]),
    ),
    Strength: Type.Optional(
      Type.Intersect([
        TemporalFilterStrengthSchema,
        Type.Any({
          description:
            'Choose a filter strength. We recommend a strength of 1 or 2. A higher strength might take out good information, resulting in an image that is overly soft.',
        }),
      ]),
    ),
  },
  { ref: 'TemporalFilterSettings', description: 'Temporal Filter Settings' },
)

export type TemporalFilterSettings = Static<typeof TemporalFilterSettingsSchema>

export const H264FilterSettingsSchema = Type.Object(
  {
    TemporalFilterSettings: Type.Optional(
      Type.Intersect([TemporalFilterSettingsSchema, Type.Any()]),
    ),
  },
  { ref: 'H264FilterSettings', description: 'H264 Filter Settings' },
)

export type H264FilterSettings = Static<typeof H264FilterSettingsSchema>

export const FixedAfdSchema = Type.Union(
  [
    Type.Literal('AFD_0000'),
    Type.Literal('AFD_0010'),
    Type.Literal('AFD_0011'),
    Type.Literal('AFD_0100'),
    Type.Literal('AFD_1000'),
    Type.Literal('AFD_1001'),
    Type.Literal('AFD_1010'),
    Type.Literal('AFD_1011'),
    Type.Literal('AFD_1101'),
    Type.Literal('AFD_1110'),
    Type.Literal('AFD_1111'),
  ],
  { ref: 'FixedAfd', description: 'Fixed Afd' },
)

export type FixedAfd = Static<typeof FixedAfdSchema>

export const H264FlickerAqSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'H264FlickerAq',
  description: 'H264 Flicker Aq',
})

export type H264FlickerAq = Static<typeof H264FlickerAqSchema>

export const H264ForceFieldPicturesSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'H264ForceFieldPictures', description: 'H264 Force Field Pictures' },
)

export type H264ForceFieldPictures = Static<typeof H264ForceFieldPicturesSchema>

export const H264FramerateControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  { ref: 'H264FramerateControl', description: 'H264 Framerate Control' },
)

export type H264FramerateControl = Static<typeof H264FramerateControlSchema>

export const H264GopBReferenceSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'H264GopBReference', description: 'H264 Gop BReference' },
)

export type H264GopBReference = Static<typeof H264GopBReferenceSchema>

export const H264GopSizeUnitsSchema = Type.Union(
  [Type.Literal('FRAMES'), Type.Literal('SECONDS')],
  { ref: 'H264GopSizeUnits', description: 'H264 Gop Size Units' },
)

export type H264GopSizeUnits = Static<typeof H264GopSizeUnitsSchema>

export const H264LevelSchema = Type.Union(
  [
    Type.Literal('H264_LEVEL_1'),
    Type.Literal('H264_LEVEL_1_1'),
    Type.Literal('H264_LEVEL_1_2'),
    Type.Literal('H264_LEVEL_1_3'),
    Type.Literal('H264_LEVEL_2'),
    Type.Literal('H264_LEVEL_2_1'),
    Type.Literal('H264_LEVEL_2_2'),
    Type.Literal('H264_LEVEL_3'),
    Type.Literal('H264_LEVEL_3_1'),
    Type.Literal('H264_LEVEL_3_2'),
    Type.Literal('H264_LEVEL_4'),
    Type.Literal('H264_LEVEL_4_1'),
    Type.Literal('H264_LEVEL_4_2'),
    Type.Literal('H264_LEVEL_5'),
    Type.Literal('H264_LEVEL_5_1'),
    Type.Literal('H264_LEVEL_5_2'),
    Type.Literal('H264_LEVEL_AUTO'),
  ],
  { ref: 'H264Level', description: 'H264 Level' },
)

export type H264Level = Static<typeof H264LevelSchema>

export const H264LookAheadRateControlSchema = Type.Union(
  [Type.Literal('HIGH'), Type.Literal('LOW'), Type.Literal('MEDIUM')],
  { ref: 'H264LookAheadRateControl', description: 'H264 Look Ahead Rate Control' },
)

export type H264LookAheadRateControl = Static<typeof H264LookAheadRateControlSchema>

export const IntegerMin0Max30Schema = Type.Integer({
  ref: '__integerMin0Max30',
  minimum: 0,
  maximum: 30,
  description: 'Placeholder documentation for __integerMin0Max30',
})

export type IntegerMin0Max30 = Static<typeof IntegerMin0Max30Schema>

export const IntegerMin1Max6Schema = Type.Integer({
  ref: '__integerMin1Max6',
  minimum: 1,
  maximum: 6,
  description: 'Placeholder documentation for __integerMin1Max6',
})

export type IntegerMin1Max6 = Static<typeof IntegerMin1Max6Schema>

export const H264ParControlSchema = Type.Union(
  [Type.Literal('INITIALIZE_FROM_SOURCE'), Type.Literal('SPECIFIED')],
  { ref: 'H264ParControl', description: 'H264 Par Control' },
)

export type H264ParControl = Static<typeof H264ParControlSchema>

export const H264ProfileSchema = Type.Union(
  [
    Type.Literal('BASELINE'),
    Type.Literal('HIGH'),
    Type.Literal('HIGH_10BIT'),
    Type.Literal('HIGH_422'),
    Type.Literal('HIGH_422_10BIT'),
    Type.Literal('MAIN'),
  ],
  { ref: 'H264Profile', description: 'H264 Profile' },
)

export type H264Profile = Static<typeof H264ProfileSchema>

export const H264QualityLevelSchema = Type.Union(
  [Type.Literal('ENHANCED_QUALITY'), Type.Literal('STANDARD_QUALITY')],
  { ref: 'H264QualityLevel', description: 'H264 Quality Level' },
)

export type H264QualityLevel = Static<typeof H264QualityLevelSchema>

export const IntegerMin1Max10Schema = Type.Integer({
  ref: '__integerMin1Max10',
  minimum: 1,
  maximum: 10,
  description: 'Placeholder documentation for __integerMin1Max10',
})

export type IntegerMin1Max10 = Static<typeof IntegerMin1Max10Schema>

export const H264RateControlModeSchema = Type.Union(
  [Type.Literal('CBR'), Type.Literal('MULTIPLEX'), Type.Literal('QVBR'), Type.Literal('VBR')],
  { ref: 'H264RateControlMode', description: 'H264 Rate Control Mode' },
)

export type H264RateControlMode = Static<typeof H264RateControlModeSchema>

export const H264ScanTypeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('PROGRESSIVE')],
  { ref: 'H264ScanType', description: 'H264 Scan Type' },
)

export type H264ScanType = Static<typeof H264ScanTypeSchema>

export const H264SceneChangeDetectSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'H264SceneChangeDetect', description: 'H264 Scene Change Detect' },
)

export type H264SceneChangeDetect = Static<typeof H264SceneChangeDetectSchema>

export const IntegerMin1Max32Schema = Type.Integer({
  ref: '__integerMin1Max32',
  minimum: 1,
  maximum: 32,
  description: 'Placeholder documentation for __integerMin1Max32',
})

export type IntegerMin1Max32 = Static<typeof IntegerMin1Max32Schema>

export const IntegerMin0Max128Schema = Type.Integer({
  ref: '__integerMin0Max128',
  minimum: 0,
  maximum: 128,
  description: 'Placeholder documentation for __integerMin0Max128',
})

export type IntegerMin0Max128 = Static<typeof IntegerMin0Max128Schema>

export const H264SpatialAqSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'H264SpatialAq',
  description: 'H264 Spatial Aq',
})

export type H264SpatialAq = Static<typeof H264SpatialAqSchema>

export const H264SubGopLengthSchema = Type.Union([Type.Literal('DYNAMIC'), Type.Literal('FIXED')], {
  ref: 'H264SubGopLength',
  description: 'H264 Sub Gop Length',
})

export type H264SubGopLength = Static<typeof H264SubGopLengthSchema>

export const H264SyntaxSchema = Type.Union([Type.Literal('DEFAULT'), Type.Literal('RP2027')], {
  ref: 'H264Syntax',
  description: 'H264 Syntax',
})

export type H264Syntax = Static<typeof H264SyntaxSchema>

export const H264TemporalAqSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'H264TemporalAq', description: 'H264 Temporal Aq' },
)

export type H264TemporalAq = Static<typeof H264TemporalAqSchema>

export const H264TimecodeInsertionBehaviorSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('PIC_TIMING_SEI')],
  { ref: 'H264TimecodeInsertionBehavior', description: 'H264 Timecode Insertion Behavior' },
)

export type H264TimecodeInsertionBehavior = Static<typeof H264TimecodeInsertionBehaviorSchema>

export const H264SettingsSchema = Type.Object(
  {
    AdaptiveQuantization: Type.Optional(
      Type.Intersect([
        H264AdaptiveQuantizationSchema,
        Type.Any({
          description:
            'Enables or disables adaptive quantization, which is a technique MediaLive can apply to video on a frame-by-frame basis to produce more compression without losing quality. There are three types of adaptive quantization: flicker, spatial, and temporal. Set the field in one of these ways: Set to Auto. Recommended. For each type of AQ, MediaLive will determine if AQ is needed, and if so, the appropriate strength. Set a strength (a value other than Auto or Disable). This strength will apply to any of the AQ fields that you choose to enable. Set to Disabled to disable all types of adaptive quantization.',
        }),
      ]),
    ),
    AfdSignaling: Type.Optional(
      Type.Intersect([
        AfdSignalingSchema,
        Type.Any({
          description:
            'Indicates that AFD values will be written into the output stream.  If afdSignaling is "auto", the system will try to preserve the input AFD value (in cases where multiple AFD values are valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd parameter.',
        }),
      ]),
    ),
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Schema,
        Type.Any({
          description:
            'Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for QVBR. In an MS Smooth output group, each output must have a unique value when its bitrate is rounded down to the nearest multiple of 1000.',
        }),
      ]),
    ),
    BufFillPct: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            'Percentage of the buffer that should initially be filled (HRD buffer model).',
        }),
      ]),
    ),
    BufSize: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({ description: 'Size of buffer (HRD buffer model) in bits.' }),
      ]),
    ),
    ColorMetadata: Type.Optional(
      Type.Intersect([
        H264ColorMetadataSchema,
        Type.Any({ description: 'Includes colorspace metadata in the output.' }),
      ]),
    ),
    ColorSpaceSettings: Type.Optional(
      Type.Intersect([
        H264ColorSpaceSettingsSchema,
        Type.Any({ description: 'Color Space settings' }),
      ]),
    ),
    EntropyEncoding: Type.Optional(
      Type.Intersect([
        H264EntropyEncodingSchema,
        Type.Any({
          description:
            'Entropy encoding mode.  Use cabac (must be in Main or High profile) or cavlc.',
        }),
      ]),
    ),
    FilterSettings: Type.Optional(
      Type.Intersect([
        H264FilterSettingsSchema,
        Type.Any({ description: 'Optional filters that you can apply to an encode.' }),
      ]),
    ),
    FixedAfd: Type.Optional(
      Type.Intersect([
        FixedAfdSchema,
        Type.Any({
          description:
            "Four bit AFD value to write on all frames of video in the output stream. Only valid when afdSignaling is set to 'Fixed'.",
        }),
      ]),
    ),
    FlickerAq: Type.Optional(
      Type.Intersect([
        H264FlickerAqSchema,
        Type.Any({
          description:
            "Flicker AQ makes adjustments within each frame to reduce flicker or 'pop' on I-frames. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if flicker AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply flicker AQ using the specified strength. Disabled: MediaLive won't apply flicker AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply flicker AQ.",
        }),
      ]),
    ),
    ForceFieldPictures: Type.Optional(
      Type.Intersect([
        H264ForceFieldPicturesSchema,
        Type.Any({
          description:
            'This setting applies only when scan type is "interlaced." It controls whether coding is performed on a field basis or on a frame basis. (When the video is progressive, the coding is always performed on a frame basis.)\nenabled: Force MediaLive to code on a field basis, so that odd and even sets of fields are coded separately.\ndisabled: Code the two sets of fields separately (on a field basis) or together (on a frame basis using PAFF), depending on what is most appropriate for the content.',
        }),
      ]),
    ),
    FramerateControl: Type.Optional(
      Type.Intersect([
        H264FramerateControlSchema,
        Type.Any({
          description:
            'This field indicates how the output video frame rate is specified.  If "specified" is selected then the output video frame rate is determined by framerateNumerator and framerateDenominator, else if "initializeFromSource" is selected then the output video frame rate will be set equal to the input video frame rate of the first input.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Optional(
      Type.Intersect([IntegerMin1Schema, Type.Any({ description: 'Framerate denominator.' })]),
    ),
    FramerateNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps.',
        }),
      ]),
    ),
    GopBReference: Type.Optional(
      Type.Intersect([
        H264GopBReferenceSchema,
        Type.Any({ description: 'Documentation update needed' }),
      ]),
    ),
    GopClosedCadence: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
        }),
      ]),
    ),
    GopNumBFrames: Type.Optional(
      Type.Intersect([
        IntegerMin0Max7Schema,
        Type.Any({ description: 'Number of B-frames between reference frames.' }),
      ]),
    ),
    GopSize: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits.\nIf gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.',
        }),
      ]),
    ),
    GopSizeUnits: Type.Optional(
      Type.Intersect([
        H264GopSizeUnitsSchema,
        Type.Any({
          description:
            'Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert the gopSize into a frame count at run time.',
        }),
      ]),
    ),
    Level: Type.Optional(
      Type.Intersect([H264LevelSchema, Type.Any({ description: 'H.264 Level.' })]),
    ),
    LookAheadRateControl: Type.Optional(
      Type.Intersect([
        H264LookAheadRateControlSchema,
        Type.Any({
          description:
            'Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce better quality for certain content.',
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000Schema,
        Type.Any({
          description:
            'For QVBR: See the tooltip for Quality level\n\nFor VBR: Set the maximum bitrate in order to accommodate expected spikes in the complexity of the video.',
        }),
      ]),
    ),
    MinIInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max30Schema,
        Type.Any({
          description:
            'Only meaningful if sceneChangeDetect is set to enabled.  Defaults to 5 if multiplex rate control is used.  Enforces separation between repeated (cadence) I-frames and I-frames inserted by Scene Change Detection. If a scene change I-frame is within I-interval frames of a cadence I-frame, the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling lookahead as well as setting I-interval. The normal cadence resumes for the next GOP. Note: Maximum GOP stretch = GOP size + Min-I-interval - 1',
        }),
      ]),
    ),
    NumRefFrames: Type.Optional(
      Type.Intersect([
        IntegerMin1Max6Schema,
        Type.Any({
          description:
            'Number of reference frames to use. The encoder may use more than requested if using B-frames and/or interlaced encoding.',
        }),
      ]),
    ),
    ParControl: Type.Optional(
      Type.Intersect([
        H264ParControlSchema,
        Type.Any({
          description:
            'This field indicates how the output pixel aspect ratio is specified.  If "specified" is selected then the output video pixel aspect ratio is determined by parNumerator and parDenominator, else if "initializeFromSource" is selected then the output pixsel aspect ratio will be set equal to the input video pixel aspect ratio of the first input.',
        }),
      ]),
    ),
    ParDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({ description: 'Pixel Aspect Ratio denominator.' }),
      ]),
    ),
    ParNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({ description: 'Pixel Aspect Ratio numerator.' }),
      ]),
    ),
    Profile: Type.Optional(
      Type.Intersect([H264ProfileSchema, Type.Any({ description: 'H.264 Profile.' })]),
    ),
    QualityLevel: Type.Optional(
      Type.Intersect([
        H264QualityLevelSchema,
        Type.Any({
          description:
            'Leave as STANDARD_QUALITY or choose a different value (which might result in additional costs to run the channel).\n- ENHANCED_QUALITY: Produces a slightly better video quality without an increase in the bitrate. Has an effect only when the Rate control mode is QVBR or CBR. If this channel is in a MediaLive multiplex, the value must be ENHANCED_QUALITY.\n- STANDARD_QUALITY: Valid for any Rate control mode.',
        }),
      ]),
    ),
    QvbrQualityLevel: Type.Optional(
      Type.Intersect([
        IntegerMin1Max10Schema,
        Type.Any({
          description:
            'Controls the target quality for the video encode. Applies only when the rate control mode is QVBR. You can set a target quality or you can let MediaLive determine the best quality. To set a target quality, enter values in the QVBR quality level field and the Max bitrate field. Enter values that suit your most important viewing devices. Recommended values are:\n- Primary screen: Quality level: 8 to 10. Max bitrate: 4M\n- PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M\n- Smartphone: Quality level: 6. Max bitrate: 1M to 1.5M\nTo let MediaLive decide, leave the QVBR quality level field empty, and in Max bitrate enter the maximum rate you want in the video. For more information, see the section called "Video - rate control mode" in the MediaLive user guide',
        }),
      ]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([
        H264RateControlModeSchema,
        Type.Any({
          description:
            'Rate control mode.\n\nQVBR: Quality will match the specified quality level except when it is constrained by the\nmaximum bitrate.  Recommended if you or your viewers pay for bandwidth.\n\nVBR: Quality and bitrate vary, depending on the video complexity. Recommended instead of QVBR\nif you want to maintain a specific average bitrate over the duration of the channel.\n\nCBR: Quality varies, depending on the video complexity. Recommended only if you distribute\nyour assets to devices that cannot handle variable bitrates.\n\nMultiplex: This rate control mode is only supported (and is required) when the video is being\ndelivered to a MediaLive Multiplex in which case the rate control configuration is controlled\nby the properties within the Multiplex Program.',
        }),
      ]),
    ),
    ScanType: Type.Optional(
      Type.Intersect([
        H264ScanTypeSchema,
        Type.Any({
          description:
            'Sets the scan type of the output to progressive or top-field-first interlaced.',
        }),
      ]),
    ),
    SceneChangeDetect: Type.Optional(
      Type.Intersect([
        H264SceneChangeDetectSchema,
        Type.Any({
          description:
            'Scene change detection.\n\n- On: inserts I-frames when scene change is detected.\n- Off: does not force an I-frame when scene change is detected.',
        }),
      ]),
    ),
    Slices: Type.Optional(
      Type.Intersect([
        IntegerMin1Max32Schema,
        Type.Any({
          description:
            'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.\nThis field is optional; when no value is specified the encoder will choose the number of slices based on encode resolution.',
        }),
      ]),
    ),
    Softness: Type.Optional(
      Type.Intersect([
        IntegerMin0Max128Schema,
        Type.Any({
          description:
            'Softness. Selects quantizer matrix, larger values reduce high-frequency content in the encoded image.  If not set to zero, must be greater than 15.',
        }),
      ]),
    ),
    SpatialAq: Type.Optional(
      Type.Intersect([
        H264SpatialAqSchema,
        Type.Any({
          description:
            "Spatial AQ makes adjustments within each frame based on spatial variation of content complexity. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if spatial AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply spatial AQ using the specified strength. Disabled: MediaLive won't apply spatial AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply spatial AQ.",
        }),
      ]),
    ),
    SubgopLength: Type.Optional(
      Type.Intersect([
        H264SubGopLengthSchema,
        Type.Any({
          description:
            'If set to fixed, use gopNumBFrames B-frames per sub-GOP. If set to dynamic, optimize the number of B-frames used for each sub-GOP to improve visual quality.',
        }),
      ]),
    ),
    Syntax: Type.Optional(
      Type.Intersect([
        H264SyntaxSchema,
        Type.Any({ description: 'Produces a bitstream compliant with SMPTE RP-2027.' }),
      ]),
    ),
    TemporalAq: Type.Optional(
      Type.Intersect([
        H264TemporalAqSchema,
        Type.Any({
          description:
            "Temporal makes adjustments within each frame based on temporal variation of content complexity. The value to enter in this field depends on the value in the Adaptive quantization field: If you have set the Adaptive quantization field to Auto, MediaLive ignores any value in this field. MediaLive will determine if temporal AQ is appropriate and will apply the appropriate strength. If you have set the Adaptive quantization field to a strength, you can set this field to Enabled or Disabled. Enabled: MediaLive will apply temporal AQ using the specified strength. Disabled: MediaLive won't apply temporal AQ. If you have set the Adaptive quantization to Disabled, MediaLive ignores any value in this field and doesn't apply temporal AQ.",
        }),
      ]),
    ),
    TimecodeInsertion: Type.Optional(
      Type.Intersect([
        H264TimecodeInsertionBehaviorSchema,
        Type.Any({
          description:
            "Determines how timecodes should be inserted into the video elementary stream.\n- 'disabled': Do not include timecodes\n- 'picTimingSei': Pass through picture timing SEI messages from the source specified in Timecode Config",
        }),
      ]),
    ),
    TimecodeBurninSettings: Type.Optional(
      Type.Intersect([
        TimecodeBurninSettingsSchema,
        Type.Any({ description: 'Timecode burn-in settings' }),
      ]),
    ),
  },
  { ref: 'H264Settings', description: 'H264 Settings' },
)

export type H264Settings = Static<typeof H264SettingsSchema>

export const H265AdaptiveQuantizationSchema = Type.Union(
  [
    Type.Literal('AUTO'),
    Type.Literal('HIGH'),
    Type.Literal('HIGHER'),
    Type.Literal('LOW'),
    Type.Literal('MAX'),
    Type.Literal('MEDIUM'),
    Type.Literal('OFF'),
  ],
  { ref: 'H265AdaptiveQuantization', description: 'H265 Adaptive Quantization' },
)

export type H265AdaptiveQuantization = Static<typeof H265AdaptiveQuantizationSchema>

export const H265AlternativeTransferFunctionSchema = Type.Union(
  [Type.Literal('INSERT'), Type.Literal('OMIT')],
  { ref: 'H265AlternativeTransferFunction', description: 'H265 Alternative Transfer Function' },
)

export type H265AlternativeTransferFunction = Static<typeof H265AlternativeTransferFunctionSchema>

export const IntegerMin100000Max40000000Schema = Type.Integer({
  ref: '__integerMin100000Max40000000',
  minimum: 100000,
  maximum: 40000000,
  description: 'Placeholder documentation for __integerMin100000Max40000000',
})

export type IntegerMin100000Max40000000 = Static<typeof IntegerMin100000Max40000000Schema>

export const IntegerMin100000Max80000000Schema = Type.Integer({
  ref: '__integerMin100000Max80000000',
  minimum: 100000,
  maximum: 80000000,
  description: 'Placeholder documentation for __integerMin100000Max80000000',
})

export type IntegerMin100000Max80000000 = Static<typeof IntegerMin100000Max80000000Schema>

export const H265ColorMetadataSchema = Type.Union(
  [Type.Literal('IGNORE'), Type.Literal('INSERT')],
  { ref: 'H265ColorMetadata', description: 'H265 Color Metadata' },
)

export type H265ColorMetadata = Static<typeof H265ColorMetadataSchema>

export const DolbyVision81SettingsSchema = Type.Object(
  {},
  { ref: 'DolbyVision81Settings', description: 'Dolby Vision81 Settings' },
)

export type DolbyVision81Settings = Static<typeof DolbyVision81SettingsSchema>

export const IntegerMin0Max32768Schema = Type.Integer({
  ref: '__integerMin0Max32768',
  minimum: 0,
  maximum: 32768,
  description: 'Placeholder documentation for __integerMin0Max32768',
})

export type IntegerMin0Max32768 = Static<typeof IntegerMin0Max32768Schema>

export const Hdr10SettingsSchema = Type.Object(
  {
    MaxCll: Type.Optional(
      Type.Intersect([
        IntegerMin0Max32768Schema,
        Type.Any({
          description:
            'Maximum Content Light Level\nAn integer metadata value defining the maximum light level, in nits,\nof any single pixel within an encoded HDR video stream or file.',
        }),
      ]),
    ),
    MaxFall: Type.Optional(
      Type.Intersect([
        IntegerMin0Max32768Schema,
        Type.Any({
          description:
            'Maximum Frame Average Light Level\nAn integer metadata value defining the maximum average light level, in nits,\nfor any single frame within an encoded HDR video stream or file.',
        }),
      ]),
    ),
  },
  { ref: 'Hdr10Settings', description: 'Hdr10 Settings' },
)

export type Hdr10Settings = Static<typeof Hdr10SettingsSchema>

export const H265ColorSpaceSettingsSchema = Type.Object(
  {
    ColorSpacePassthroughSettings: Type.Optional(
      Type.Intersect([ColorSpacePassthroughSettingsSchema, Type.Any()]),
    ),
    DolbyVision81Settings: Type.Optional(Type.Intersect([DolbyVision81SettingsSchema, Type.Any()])),
    Hdr10Settings: Type.Optional(Type.Intersect([Hdr10SettingsSchema, Type.Any()])),
    Rec601Settings: Type.Optional(Type.Intersect([Rec601SettingsSchema, Type.Any()])),
    Rec709Settings: Type.Optional(Type.Intersect([Rec709SettingsSchema, Type.Any()])),
  },
  { ref: 'H265ColorSpaceSettings', description: 'H265 Color Space Settings' },
)

export type H265ColorSpaceSettings = Static<typeof H265ColorSpaceSettingsSchema>

export const H265FilterSettingsSchema = Type.Object(
  {
    TemporalFilterSettings: Type.Optional(
      Type.Intersect([TemporalFilterSettingsSchema, Type.Any()]),
    ),
  },
  { ref: 'H265FilterSettings', description: 'H265 Filter Settings' },
)

export type H265FilterSettings = Static<typeof H265FilterSettingsSchema>

export const H265FlickerAqSchema = Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')], {
  ref: 'H265FlickerAq',
  description: 'H265 Flicker Aq',
})

export type H265FlickerAq = Static<typeof H265FlickerAqSchema>

export const IntegerMin1Max3003Schema = Type.Integer({
  ref: '__integerMin1Max3003',
  minimum: 1,
  maximum: 3003,
  description: 'Placeholder documentation for __integerMin1Max3003',
})

export type IntegerMin1Max3003 = Static<typeof IntegerMin1Max3003Schema>

export const H265GopSizeUnitsSchema = Type.Union(
  [Type.Literal('FRAMES'), Type.Literal('SECONDS')],
  { ref: 'H265GopSizeUnits', description: 'H265 Gop Size Units' },
)

export type H265GopSizeUnits = Static<typeof H265GopSizeUnitsSchema>

export const H265LevelSchema = Type.Union(
  [
    Type.Literal('H265_LEVEL_1'),
    Type.Literal('H265_LEVEL_2'),
    Type.Literal('H265_LEVEL_2_1'),
    Type.Literal('H265_LEVEL_3'),
    Type.Literal('H265_LEVEL_3_1'),
    Type.Literal('H265_LEVEL_4'),
    Type.Literal('H265_LEVEL_4_1'),
    Type.Literal('H265_LEVEL_5'),
    Type.Literal('H265_LEVEL_5_1'),
    Type.Literal('H265_LEVEL_5_2'),
    Type.Literal('H265_LEVEL_6'),
    Type.Literal('H265_LEVEL_6_1'),
    Type.Literal('H265_LEVEL_6_2'),
    Type.Literal('H265_LEVEL_AUTO'),
  ],
  { ref: 'H265Level', description: 'H265 Level' },
)

export type H265Level = Static<typeof H265LevelSchema>

export const H265LookAheadRateControlSchema = Type.Union(
  [Type.Literal('HIGH'), Type.Literal('LOW'), Type.Literal('MEDIUM')],
  { ref: 'H265LookAheadRateControl', description: 'H265 Look Ahead Rate Control' },
)

export type H265LookAheadRateControl = Static<typeof H265LookAheadRateControlSchema>

export const H265ProfileSchema = Type.Union([Type.Literal('MAIN'), Type.Literal('MAIN_10BIT')], {
  ref: 'H265Profile',
  description: 'H265 Profile',
})

export type H265Profile = Static<typeof H265ProfileSchema>

export const H265RateControlModeSchema = Type.Union(
  [Type.Literal('CBR'), Type.Literal('MULTIPLEX'), Type.Literal('QVBR')],
  { ref: 'H265RateControlMode', description: 'H265 Rate Control Mode' },
)

export type H265RateControlMode = Static<typeof H265RateControlModeSchema>

export const H265ScanTypeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('PROGRESSIVE')],
  { ref: 'H265ScanType', description: 'H265 Scan Type' },
)

export type H265ScanType = Static<typeof H265ScanTypeSchema>

export const H265SceneChangeDetectSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'H265SceneChangeDetect', description: 'H265 Scene Change Detect' },
)

export type H265SceneChangeDetect = Static<typeof H265SceneChangeDetectSchema>

export const H265TierSchema = Type.Union([Type.Literal('HIGH'), Type.Literal('MAIN')], {
  ref: 'H265Tier',
  description: 'H265 Tier',
})

export type H265Tier = Static<typeof H265TierSchema>

export const H265TimecodeInsertionBehaviorSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('PIC_TIMING_SEI')],
  { ref: 'H265TimecodeInsertionBehavior', description: 'H265 Timecode Insertion Behavior' },
)

export type H265TimecodeInsertionBehavior = Static<typeof H265TimecodeInsertionBehaviorSchema>

export const H265SettingsSchema = Type.Object(
  {
    AdaptiveQuantization: Type.Optional(
      Type.Intersect([
        H265AdaptiveQuantizationSchema,
        Type.Any({
          description:
            'Adaptive quantization. Allows intra-frame quantizers to vary to improve visual quality.',
        }),
      ]),
    ),
    AfdSignaling: Type.Optional(
      Type.Intersect([
        AfdSignalingSchema,
        Type.Any({
          description:
            'Indicates that AFD values will be written into the output stream.  If afdSignaling is "auto", the system will try to preserve the input AFD value (in cases where multiple AFD values are valid). If set to "fixed", the AFD value will be the value configured in the fixedAfd parameter.',
        }),
      ]),
    ),
    AlternativeTransferFunction: Type.Optional(
      Type.Intersect([
        H265AlternativeTransferFunctionSchema,
        Type.Any({
          description:
            'Whether or not EML should insert an Alternative Transfer Function SEI message to support backwards compatibility with non-HDR decoders and displays.',
        }),
      ]),
    ),
    Bitrate: Type.Optional(
      Type.Intersect([
        IntegerMin100000Max40000000Schema,
        Type.Any({
          description:
            'Average bitrate in bits/second. Required when the rate control mode is VBR or CBR. Not used for QVBR. In an MS Smooth output group, each output must have a unique value when its bitrate is rounded down to the nearest multiple of 1000.',
        }),
      ]),
    ),
    BufSize: Type.Optional(
      Type.Intersect([
        IntegerMin100000Max80000000Schema,
        Type.Any({ description: 'Size of buffer (HRD buffer model) in bits.' }),
      ]),
    ),
    ColorMetadata: Type.Optional(
      Type.Intersect([
        H265ColorMetadataSchema,
        Type.Any({ description: 'Includes colorspace metadata in the output.' }),
      ]),
    ),
    ColorSpaceSettings: Type.Optional(
      Type.Intersect([
        H265ColorSpaceSettingsSchema,
        Type.Any({ description: 'Color Space settings' }),
      ]),
    ),
    FilterSettings: Type.Optional(
      Type.Intersect([
        H265FilterSettingsSchema,
        Type.Any({ description: 'Optional filters that you can apply to an encode.' }),
      ]),
    ),
    FixedAfd: Type.Optional(
      Type.Intersect([
        FixedAfdSchema,
        Type.Any({
          description:
            "Four bit AFD value to write on all frames of video in the output stream. Only valid when afdSignaling is set to 'Fixed'.",
        }),
      ]),
    ),
    FlickerAq: Type.Optional(
      Type.Intersect([
        H265FlickerAqSchema,
        Type.Any({
          description:
            "If set to enabled, adjust quantization within each frame to reduce flicker or 'pop' on I-frames.",
        }),
      ]),
    ),
    FramerateDenominator: Type.Intersect([
      IntegerMin1Max3003Schema,
      Type.Any({ description: 'Framerate denominator.' }),
    ]),
    FramerateNumerator: Type.Intersect([
      IntegerMin1Schema,
      Type.Any({
        description:
          'Framerate numerator - framerate is a fraction, e.g. 24000 / 1001 = 23.976 fps.',
      }),
    ]),
    GopClosedCadence: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
        }),
      ]),
    ),
    GopSize: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'GOP size (keyframe interval) in units of either frames or seconds per gopSizeUnits.\nIf gopSizeUnits is frames, gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, gopSize must be greater than 0, but need not be an integer.',
        }),
      ]),
    ),
    GopSizeUnits: Type.Optional(
      Type.Intersect([
        H265GopSizeUnitsSchema,
        Type.Any({
          description:
            'Indicates if the gopSize is specified in frames or seconds. If seconds the system will convert the gopSize into a frame count at run time.',
        }),
      ]),
    ),
    Level: Type.Optional(
      Type.Intersect([H265LevelSchema, Type.Any({ description: 'H.265 Level.' })]),
    ),
    LookAheadRateControl: Type.Optional(
      Type.Intersect([
        H265LookAheadRateControlSchema,
        Type.Any({
          description:
            'Amount of lookahead. A value of low can decrease latency and memory usage, while high can produce better quality for certain content.',
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin100000Max40000000Schema,
        Type.Any({ description: 'For QVBR: See the tooltip for Quality level' }),
      ]),
    ),
    MinIInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Max30Schema,
        Type.Any({
          description:
            'Only meaningful if sceneChangeDetect is set to enabled.  Defaults to 5 if multiplex rate control is used.  Enforces separation between repeated (cadence) I-frames and I-frames inserted by Scene Change Detection. If a scene change I-frame is within I-interval frames of a cadence I-frame, the GOP is shrunk and/or stretched to the scene change I-frame. GOP stretch requires enabling lookahead as well as setting I-interval. The normal cadence resumes for the next GOP. Note: Maximum GOP stretch = GOP size + Min-I-interval - 1',
        }),
      ]),
    ),
    ParDenominator: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({ description: 'Pixel Aspect Ratio denominator.' }),
      ]),
    ),
    ParNumerator: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({ description: 'Pixel Aspect Ratio numerator.' }),
      ]),
    ),
    Profile: Type.Optional(
      Type.Intersect([H265ProfileSchema, Type.Any({ description: 'H.265 Profile.' })]),
    ),
    QvbrQualityLevel: Type.Optional(
      Type.Intersect([
        IntegerMin1Max10Schema,
        Type.Any({
          description:
            'Controls the target quality for the video encode. Applies only when the rate control mode is QVBR. Set values for the QVBR quality level field and Max bitrate field that suit your most important viewing devices. Recommended values are:\n- Primary screen: Quality level: 8 to 10. Max bitrate: 4M\n- PC or tablet: Quality level: 7. Max bitrate: 1.5M to 3M\n- Smartphone: Quality level: 6. Max bitrate: 1M to 1.5M',
        }),
      ]),
    ),
    RateControlMode: Type.Optional(
      Type.Intersect([
        H265RateControlModeSchema,
        Type.Any({
          description:
            'Rate control mode.\n\nQVBR: Quality will match the specified quality level except when it is constrained by the\nmaximum bitrate.  Recommended if you or your viewers pay for bandwidth.\n\nCBR: Quality varies, depending on the video complexity. Recommended only if you distribute\nyour assets to devices that cannot handle variable bitrates.\n\nMultiplex: This rate control mode is only supported (and is required) when the video is being\ndelivered to a MediaLive Multiplex in which case the rate control configuration is controlled\nby the properties within the Multiplex Program.',
        }),
      ]),
    ),
    ScanType: Type.Optional(
      Type.Intersect([
        H265ScanTypeSchema,
        Type.Any({
          description:
            'Sets the scan type of the output to progressive or top-field-first interlaced.',
        }),
      ]),
    ),
    SceneChangeDetect: Type.Optional(
      Type.Intersect([
        H265SceneChangeDetectSchema,
        Type.Any({ description: 'Scene change detection.' }),
      ]),
    ),
    Slices: Type.Optional(
      Type.Intersect([
        IntegerMin1Max16Schema,
        Type.Any({
          description:
            'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.\nThis field is optional; when no value is specified the encoder will choose the number of slices based on encode resolution.',
        }),
      ]),
    ),
    Tier: Type.Optional(Type.Intersect([H265TierSchema, Type.Any({ description: 'H.265 Tier.' })])),
    TimecodeInsertion: Type.Optional(
      Type.Intersect([
        H265TimecodeInsertionBehaviorSchema,
        Type.Any({
          description:
            "Determines how timecodes should be inserted into the video elementary stream.\n- 'disabled': Do not include timecodes\n- 'picTimingSei': Pass through picture timing SEI messages from the source specified in Timecode Config",
        }),
      ]),
    ),
    TimecodeBurninSettings: Type.Optional(
      Type.Intersect([
        TimecodeBurninSettingsSchema,
        Type.Any({ description: 'Timecode burn-in settings' }),
      ]),
    ),
  },
  { ref: 'H265Settings', description: 'H265 Settings' },
)

export type H265Settings = Static<typeof H265SettingsSchema>

export const Mpeg2AdaptiveQuantizationSchema = Type.Union(
  [
    Type.Literal('AUTO'),
    Type.Literal('HIGH'),
    Type.Literal('LOW'),
    Type.Literal('MEDIUM'),
    Type.Literal('OFF'),
  ],
  { ref: 'Mpeg2AdaptiveQuantization', description: 'Mpeg2 Adaptive Quantization' },
)

export type Mpeg2AdaptiveQuantization = Static<typeof Mpeg2AdaptiveQuantizationSchema>

export const Mpeg2ColorMetadataSchema = Type.Union(
  [Type.Literal('IGNORE'), Type.Literal('INSERT')],
  { ref: 'Mpeg2ColorMetadata', description: 'Mpeg2 Color Metadata' },
)

export type Mpeg2ColorMetadata = Static<typeof Mpeg2ColorMetadataSchema>

export const Mpeg2ColorSpaceSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('PASSTHROUGH')],
  { ref: 'Mpeg2ColorSpace', description: 'Mpeg2 Color Space' },
)

export type Mpeg2ColorSpace = Static<typeof Mpeg2ColorSpaceSchema>

export const Mpeg2DisplayRatioSchema = Type.Union(
  [Type.Literal('DISPLAYRATIO16X9'), Type.Literal('DISPLAYRATIO4X3')],
  { ref: 'Mpeg2DisplayRatio', description: 'Mpeg2 Display Ratio' },
)

export type Mpeg2DisplayRatio = Static<typeof Mpeg2DisplayRatioSchema>

export const Mpeg2FilterSettingsSchema = Type.Object(
  {
    TemporalFilterSettings: Type.Optional(
      Type.Intersect([TemporalFilterSettingsSchema, Type.Any()]),
    ),
  },
  { ref: 'Mpeg2FilterSettings', description: 'Mpeg2 Filter Settings' },
)

export type Mpeg2FilterSettings = Static<typeof Mpeg2FilterSettingsSchema>

export const Mpeg2GopSizeUnitsSchema = Type.Union(
  [Type.Literal('FRAMES'), Type.Literal('SECONDS')],
  { ref: 'Mpeg2GopSizeUnits', description: 'Mpeg2 Gop Size Units' },
)

export type Mpeg2GopSizeUnits = Static<typeof Mpeg2GopSizeUnitsSchema>

export const Mpeg2ScanTypeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('PROGRESSIVE')],
  { ref: 'Mpeg2ScanType', description: 'Mpeg2 Scan Type' },
)

export type Mpeg2ScanType = Static<typeof Mpeg2ScanTypeSchema>

export const Mpeg2SubGopLengthSchema = Type.Union(
  [Type.Literal('DYNAMIC'), Type.Literal('FIXED')],
  { ref: 'Mpeg2SubGopLength', description: 'Mpeg2 Sub Gop Length' },
)

export type Mpeg2SubGopLength = Static<typeof Mpeg2SubGopLengthSchema>

export const Mpeg2TimecodeInsertionBehaviorSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('GOP_TIMECODE')],
  { ref: 'Mpeg2TimecodeInsertionBehavior', description: 'Mpeg2 Timecode Insertion Behavior' },
)

export type Mpeg2TimecodeInsertionBehavior = Static<typeof Mpeg2TimecodeInsertionBehaviorSchema>

export const Mpeg2SettingsSchema = Type.Object(
  {
    AdaptiveQuantization: Type.Optional(
      Type.Intersect([
        Mpeg2AdaptiveQuantizationSchema,
        Type.Any({
          description:
            'Choose Off to disable adaptive quantization. Or choose another value to enable the quantizer and set its strength. The strengths are: Auto, Off, Low, Medium, High. When you enable this field, MediaLive allows intra-frame quantizers to vary, which might improve visual quality.',
        }),
      ]),
    ),
    AfdSignaling: Type.Optional(
      Type.Intersect([
        AfdSignalingSchema,
        Type.Any({
          description:
            'Indicates the AFD values that MediaLive will write into the video encode. If you do not know what AFD signaling is, or if your downstream system has not given you guidance, choose AUTO.\nAUTO: MediaLive will try to preserve the input AFD value (in cases where multiple AFD values are valid).\nFIXED: MediaLive will use the value you specify in fixedAFD.',
        }),
      ]),
    ),
    ColorMetadata: Type.Optional(
      Type.Intersect([
        Mpeg2ColorMetadataSchema,
        Type.Any({
          description:
            'Specifies whether to include the color space metadata. The metadata describes the color space that applies to the video (the colorSpace field). We recommend that you insert the metadata.',
        }),
      ]),
    ),
    ColorSpace: Type.Optional(
      Type.Intersect([
        Mpeg2ColorSpaceSchema,
        Type.Any({
          description:
            'Choose the type of color space conversion to apply to the output. For detailed information on setting up both the input and the output to obtain the desired color space in the output, see the section on \\"MediaLive Features - Video - color space\\" in the MediaLive User Guide.\nPASSTHROUGH: Keep the color space of the input content - do not convert it.\nAUTO:Convert all content that is SD to rec 601, and convert all content that is HD to rec 709.',
        }),
      ]),
    ),
    DisplayAspectRatio: Type.Optional(
      Type.Intersect([
        Mpeg2DisplayRatioSchema,
        Type.Any({ description: 'Sets the pixel aspect ratio for the encode.' }),
      ]),
    ),
    FilterSettings: Type.Optional(
      Type.Intersect([
        Mpeg2FilterSettingsSchema,
        Type.Any({
          description:
            'Optionally specify a noise reduction filter, which can improve quality of compressed content. If you do not choose a filter, no filter will be applied.\nTEMPORAL: This filter is useful for both source content that is noisy (when it has excessive digital artifacts) and source content that is clean.\nWhen the content is noisy, the filter cleans up the source content before the encoding phase, with these two effects: First, it improves the output video quality because the content has been cleaned up. Secondly, it decreases the bandwidth because MediaLive does not waste bits on encoding noise.\nWhen the content is reasonably clean, the filter tends to decrease the bitrate.',
        }),
      ]),
    ),
    FixedAfd: Type.Optional(
      Type.Intersect([
        FixedAfdSchema,
        Type.Any({
          description:
            'Complete this field only when afdSignaling is set to FIXED. Enter the AFD value (4 bits) to write on all frames of the video encode.',
        }),
      ]),
    ),
    FramerateDenominator: Type.Intersect([
      IntegerMin1Schema,
      Type.Any({
        description:
          'description": "The framerate denominator. For example, 1001. The framerate is the numerator divided by the denominator. For example, 24000 / 1001 = 23.976 FPS.',
      }),
    ]),
    FramerateNumerator: Type.Intersect([
      IntegerMin1Schema,
      Type.Any({
        description:
          'The framerate numerator. For example, 24000. The framerate is the numerator divided by the denominator. For example, 24000 / 1001 = 23.976 FPS.',
      }),
    ]),
    GopClosedCadence: Type.Optional(
      Type.Intersect([IntegerMin0Schema, Type.Any({ description: 'MPEG2: default is open GOP.' })]),
    ),
    GopNumBFrames: Type.Optional(
      Type.Intersect([
        IntegerMin0Max7Schema,
        Type.Any({
          description:
            'Relates to the GOP structure. The number of B-frames between reference frames. If you do not know what a B-frame is, use the default.',
        }),
      ]),
    ),
    GopSize: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'Relates to the GOP structure. The GOP size (keyframe interval) in the units specified in gopSizeUnits. If you do not know what GOP is, use the default.\nIf gopSizeUnits is frames, then the gopSize must be an integer and must be greater than or equal to 1.\nIf gopSizeUnits is seconds, the gopSize must be greater than 0, but does not need to be an integer.',
        }),
      ]),
    ),
    GopSizeUnits: Type.Optional(
      Type.Intersect([
        Mpeg2GopSizeUnitsSchema,
        Type.Any({
          description:
            'Relates to the GOP structure. Specifies whether the gopSize is specified in frames or seconds. If you do not plan to change the default gopSize, leave the default. If you specify SECONDS, MediaLive will internally convert the gop size to a frame count.',
        }),
      ]),
    ),
    ScanType: Type.Optional(
      Type.Intersect([
        Mpeg2ScanTypeSchema,
        Type.Any({
          description:
            'Set the scan type of the output to PROGRESSIVE or INTERLACED (top field first).',
        }),
      ]),
    ),
    SubgopLength: Type.Optional(
      Type.Intersect([
        Mpeg2SubGopLengthSchema,
        Type.Any({
          description:
            'Relates to the GOP structure. If you do not know what GOP is, use the default.\nFIXED: Set the number of B-frames in each sub-GOP to the value in gopNumBFrames.\nDYNAMIC: Let MediaLive optimize the number of B-frames in each sub-GOP, to improve visual quality.',
        }),
      ]),
    ),
    TimecodeInsertion: Type.Optional(
      Type.Intersect([
        Mpeg2TimecodeInsertionBehaviorSchema,
        Type.Any({
          description:
            'Determines how MediaLive inserts timecodes in the output video. For detailed information about setting up the input and the output for a timecode, see the section on \\"MediaLive Features - Timecode configuration\\" in the MediaLive User Guide.\nDISABLED: do not include timecodes.\nGOP_TIMECODE: Include timecode metadata in the GOP header.',
        }),
      ]),
    ),
    TimecodeBurninSettings: Type.Optional(
      Type.Intersect([
        TimecodeBurninSettingsSchema,
        Type.Any({ description: 'Timecode burn-in settings' }),
      ]),
    ),
  },
  { ref: 'Mpeg2Settings', description: 'Mpeg2 Settings' },
)

export type Mpeg2Settings = Static<typeof Mpeg2SettingsSchema>

export const VideoCodecSettingsSchema = Type.Object(
  {
    FrameCaptureSettings: Type.Optional(Type.Intersect([FrameCaptureSettingsSchema, Type.Any()])),
    H264Settings: Type.Optional(Type.Intersect([H264SettingsSchema, Type.Any()])),
    H265Settings: Type.Optional(Type.Intersect([H265SettingsSchema, Type.Any()])),
    Mpeg2Settings: Type.Optional(Type.Intersect([Mpeg2SettingsSchema, Type.Any()])),
  },
  { ref: 'VideoCodecSettings', description: 'Video Codec Settings' },
)

export type VideoCodecSettings = Static<typeof VideoCodecSettingsSchema>

export const VideoDescriptionRespondToAfdSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('PASSTHROUGH'), Type.Literal('RESPOND')],
  { ref: 'VideoDescriptionRespondToAfd', description: 'Video Description Respond To Afd' },
)

export type VideoDescriptionRespondToAfd = Static<typeof VideoDescriptionRespondToAfdSchema>

export const VideoDescriptionScalingBehaviorSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('STRETCH_TO_OUTPUT')],
  { ref: 'VideoDescriptionScalingBehavior', description: 'Video Description Scaling Behavior' },
)

export type VideoDescriptionScalingBehavior = Static<typeof VideoDescriptionScalingBehaviorSchema>

export const VideoDescriptionSchema = Type.Object(
  {
    CodecSettings: Type.Optional(
      Type.Intersect([
        VideoCodecSettingsSchema,
        Type.Any({ description: 'Video codec settings.' }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Output video height, in pixels. Must be an even number. For most codecs, you can leave this field and width blank in order to use the height and width (resolution) from the source. Note, however, that leaving blank is not recommended. For the Frame Capture codec, height and width are required.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of this VideoDescription. Outputs will use this name to uniquely identify this Description.  Description names should be unique within this Live Event.',
      }),
    ]),
    RespondToAfd: Type.Optional(
      Type.Intersect([
        VideoDescriptionRespondToAfdSchema,
        Type.Any({
          description:
            'Indicates how MediaLive will respond to the AFD values that might be in the input video. If you do not know what AFD signaling is, or if your downstream system has not given you guidance, choose PASSTHROUGH.\nRESPOND: MediaLive clips the input video using a formula that uses the AFD values (configured in afdSignaling ), the input display aspect ratio, and the output display aspect ratio. MediaLive also includes the AFD values in the output, unless the codec for this encode is FRAME_CAPTURE.\nPASSTHROUGH: MediaLive ignores the AFD values and does not clip the video. But MediaLive does include the values in the output.\nNONE: MediaLive does not clip the input video and does not include the AFD values in the output',
        }),
      ]),
    ),
    ScalingBehavior: Type.Optional(
      Type.Intersect([
        VideoDescriptionScalingBehaviorSchema,
        Type.Any({
          description:
            'STRETCH_TO_OUTPUT configures the output position to stretch the video to the specified output resolution (height and width). This option will override any position value. DEFAULT may insert black boxes (pillar boxes or letter boxes) around the video to provide the specified output resolution.',
        }),
      ]),
    ),
    Sharpness: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100Schema,
        Type.Any({
          description:
            'Changes the strength of the anti-alias filter used for scaling. 0 is the softest setting, 100 is the sharpest. A setting of 50 is recommended for most content.',
        }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Output video width, in pixels. Must be an even number. For most codecs, you can leave this field and height blank in order to use the height and width (resolution) from the source. Note, however, that leaving blank is not recommended. For the Frame Capture codec, height and width are required.',
        }),
      ]),
    ),
  },
  { ref: 'VideoDescription', description: 'Video settings for this stream.' },
)

export type VideoDescription = Static<typeof VideoDescriptionSchema>

export const ListOfVideoDescriptionSchema = Type.Array(VideoDescriptionSchema, {
  ref: '__listOfVideoDescription',
  description: 'Placeholder documentation for __listOfVideoDescription',
})

export type ListOfVideoDescription = Static<typeof ListOfVideoDescriptionSchema>

export const EncoderSettingsSchema = Type.Object(
  {
    AudioDescriptions: Type.Intersect([ListOfAudioDescriptionSchema, Type.Any()]),
    AvailBlanking: Type.Optional(
      Type.Intersect([
        AvailBlankingSchema,
        Type.Any({ description: 'Settings for ad avail blanking.' }),
      ]),
    ),
    AvailConfiguration: Type.Optional(
      Type.Intersect([
        AvailConfigurationSchema,
        Type.Any({ description: 'Event-wide configuration settings for ad avail insertion.' }),
      ]),
    ),
    BlackoutSlate: Type.Optional(
      Type.Intersect([
        BlackoutSlateSchema,
        Type.Any({ description: 'Settings for blackout slate.' }),
      ]),
    ),
    CaptionDescriptions: Type.Optional(
      Type.Intersect([
        ListOfCaptionDescriptionSchema,
        Type.Any({ description: 'Settings for caption decriptions' }),
      ]),
    ),
    FeatureActivations: Type.Optional(
      Type.Intersect([FeatureActivationsSchema, Type.Any({ description: 'Feature Activations' })]),
    ),
    GlobalConfiguration: Type.Optional(
      Type.Intersect([
        GlobalConfigurationSchema,
        Type.Any({ description: 'Configuration settings that apply to the event as a whole.' }),
      ]),
    ),
    MotionGraphicsConfiguration: Type.Optional(
      Type.Intersect([
        MotionGraphicsConfigurationSchema,
        Type.Any({ description: 'Settings for motion graphics.' }),
      ]),
    ),
    NielsenConfiguration: Type.Optional(
      Type.Intersect([
        NielsenConfigurationSchema,
        Type.Any({ description: 'Nielsen configuration settings.' }),
      ]),
    ),
    OutputGroups: Type.Intersect([ListOfOutputGroupSchema, Type.Any()]),
    TimecodeConfig: Type.Intersect([
      TimecodeConfigSchema,
      Type.Any({
        description:
          'Contains settings used to acquire and adjust timecode information from inputs.',
      }),
    ]),
    VideoDescriptions: Type.Intersect([ListOfVideoDescriptionSchema, Type.Any()]),
  },
  { ref: 'EncoderSettings', description: 'Encoder Settings' },
)

export type EncoderSettings = Static<typeof EncoderSettingsSchema>

export const AudioSilenceFailoverSettingsSchema = Type.Object(
  {
    AudioSelectorName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The name of the audio selector in the input that MediaLive should monitor to detect silence. Select your most important rendition. If you didn't create an audio selector in this input, leave blank.",
      }),
    ]),
    AudioSilenceThresholdMsec: Type.Optional(
      Type.Intersect([
        IntegerMin1000Schema,
        Type.Any({
          description:
            'The amount of time (in milliseconds) that the active input must be silent before automatic input failover occurs. Silence is defined as audio loss or audio quieter than -50 dBFS.',
        }),
      ]),
    ),
  },
  {
    ref: 'AudioSilenceFailoverSettings',
    description: 'Placeholder documentation for AudioSilenceFailoverSettings',
  },
)

export type AudioSilenceFailoverSettings = Static<typeof AudioSilenceFailoverSettingsSchema>

export const IntegerMin100Schema = Type.Integer({
  ref: '__integerMin100',
  minimum: 100,
  description: 'Placeholder documentation for __integerMin100',
})

export type IntegerMin100 = Static<typeof IntegerMin100Schema>

export const InputLossFailoverSettingsSchema = Type.Object(
  {
    InputLossThresholdMsec: Type.Optional(
      Type.Intersect([
        IntegerMin100Schema,
        Type.Any({
          description:
            'The amount of time (in milliseconds) that no input is detected. After that time, an input failover will occur.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputLossFailoverSettings',
    description:
      'MediaLive will perform a failover if content is not detected in this input for the specified period.',
  },
)

export type InputLossFailoverSettings = Static<typeof InputLossFailoverSettingsSchema>

export const DoubleMin0Max1Schema = Type.Number({
  ref: '__doubleMin0Max1',
  description: 'Placeholder documentation for __doubleMin0Max1',
})

export type DoubleMin0Max1 = Static<typeof DoubleMin0Max1Schema>

export const VideoBlackFailoverSettingsSchema = Type.Object(
  {
    BlackDetectThreshold: Type.Optional(
      Type.Intersect([
        DoubleMin0Max1Schema,
        Type.Any({
          description:
            "A value used in calculating the threshold below which MediaLive considers a pixel to be 'black'. For the input to be considered black, every pixel in a frame must be below this threshold. The threshold is calculated as a percentage (expressed as a decimal) of white. Therefore .1 means 10% white (or 90% black). Note how the formula works for any color depth. For example, if you set this field to 0.1 in 10-bit color depth: (1023*0.1=102.3), which means a pixel value of 102 or less is 'black'. If you set this field to .1 in an 8-bit color depth: (255*0.1=25.5), which means a pixel value of 25 or less is 'black'. The range is 0.0 to 1.0, with any number of decimal places.",
        }),
      ]),
    ),
    VideoBlackThresholdMsec: Type.Optional(
      Type.Intersect([
        IntegerMin1000Schema,
        Type.Any({
          description:
            'The amount of time (in milliseconds) that the active input must be black before automatic input failover occurs.',
        }),
      ]),
    ),
  },
  {
    ref: 'VideoBlackFailoverSettings',
    description: 'Placeholder documentation for VideoBlackFailoverSettings',
  },
)

export type VideoBlackFailoverSettings = Static<typeof VideoBlackFailoverSettingsSchema>

export const FailoverConditionSettingsSchema = Type.Object(
  {
    AudioSilenceSettings: Type.Optional(
      Type.Intersect([
        AudioSilenceFailoverSettingsSchema,
        Type.Any({
          description:
            'MediaLive will perform a failover if the specified audio selector is silent for the specified period.',
        }),
      ]),
    ),
    InputLossSettings: Type.Optional(
      Type.Intersect([
        InputLossFailoverSettingsSchema,
        Type.Any({
          description:
            'MediaLive will perform a failover if content is not detected in this input for the specified period.',
        }),
      ]),
    ),
    VideoBlackSettings: Type.Optional(
      Type.Intersect([
        VideoBlackFailoverSettingsSchema,
        Type.Any({
          description:
            'MediaLive will perform a failover if content is considered black for the specified period.',
        }),
      ]),
    ),
  },
  { ref: 'FailoverConditionSettings', description: 'Settings for one failover condition.' },
)

export type FailoverConditionSettings = Static<typeof FailoverConditionSettingsSchema>

export const FailoverConditionSchema = Type.Object(
  {
    FailoverConditionSettings: Type.Optional(
      Type.Intersect([
        FailoverConditionSettingsSchema,
        Type.Any({ description: 'Failover condition type-specific settings.' }),
      ]),
    ),
  },
  {
    ref: 'FailoverCondition',
    description:
      'Failover Condition settings. There can be multiple failover conditions inside AutomaticInputFailoverSettings.',
  },
)

export type FailoverCondition = Static<typeof FailoverConditionSchema>

export const ListOfFailoverConditionSchema = Type.Array(FailoverConditionSchema, {
  ref: '__listOfFailoverCondition',
  description: 'Placeholder documentation for __listOfFailoverCondition',
})

export type ListOfFailoverCondition = Static<typeof ListOfFailoverConditionSchema>

export const InputPreferenceSchema = Type.Union(
  [Type.Literal('EQUAL_INPUT_PREFERENCE'), Type.Literal('PRIMARY_INPUT_PREFERRED')],
  {
    ref: 'InputPreference',
    description:
      'Input preference when deciding which input to make active when a previously failed input has recovered.\nIf \\"EQUAL_INPUT_PREFERENCE\\", then the active input will stay active as long as it is healthy.\nIf \\"PRIMARY_INPUT_PREFERRED\\", then always switch back to the primary input when it is healthy.\n',
  },
)

export type InputPreference = Static<typeof InputPreferenceSchema>

export const AutomaticInputFailoverSettingsSchema = Type.Object(
  {
    ErrorClearTimeMsec: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'This clear time defines the requirement a recovered input must meet to be considered healthy. The input must have no failover conditions for this length of time. Enter a time in milliseconds. This value is particularly important if the input_preference for the failover pair is set to PRIMARY_INPUT_PREFERRED, because after this time, MediaLive will switch back to the primary input.',
        }),
      ]),
    ),
    FailoverConditions: Type.Optional(
      Type.Intersect([
        ListOfFailoverConditionSchema,
        Type.Any({
          description:
            'A list of failover conditions. If any of these conditions occur, MediaLive will perform a failover to the other input.',
        }),
      ]),
    ),
    InputPreference: Type.Optional(
      Type.Intersect([
        InputPreferenceSchema,
        Type.Any({
          description:
            'Input preference when deciding which input to make active when a previously failed input has recovered.',
        }),
      ]),
    ),
    SecondaryInputId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The input ID of the secondary input in the automatic input failover pair.',
      }),
    ]),
  },
  {
    ref: 'AutomaticInputFailoverSettings',
    description: 'The settings for Automatic Input Failover.',
  },
)

export type AutomaticInputFailoverSettings = Static<typeof AutomaticInputFailoverSettingsSchema>

export const AudioHlsRenditionSelectionSchema = Type.Object(
  {
    GroupId: Type.Intersect([
      StringMin1Schema,
      Type.Any({
        description:
          'Specifies the GROUP-ID in the #EXT-X-MEDIA tag of the target HLS audio rendition.',
      }),
    ]),
    Name: Type.Intersect([
      StringMin1Schema,
      Type.Any({
        description:
          'Specifies the NAME in the #EXT-X-MEDIA tag of the target HLS audio rendition.',
      }),
    ]),
  },
  { ref: 'AudioHlsRenditionSelection', description: 'Audio Hls Rendition Selection' },
)

export type AudioHlsRenditionSelection = Static<typeof AudioHlsRenditionSelectionSchema>

export const AudioLanguageSelectionPolicySchema = Type.Union(
  [Type.Literal('LOOSE'), Type.Literal('STRICT')],
  { ref: 'AudioLanguageSelectionPolicy', description: 'Audio Language Selection Policy' },
)

export type AudioLanguageSelectionPolicy = Static<typeof AudioLanguageSelectionPolicySchema>

export const AudioLanguageSelectionSchema = Type.Object(
  {
    LanguageCode: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'Selects a specific three-letter language code from within an audio source.',
      }),
    ]),
    LanguageSelectionPolicy: Type.Optional(
      Type.Intersect([
        AudioLanguageSelectionPolicySchema,
        Type.Any({
          description:
            'When set to "strict", the transport stream demux strictly identifies audio streams by their language descriptor. If a PMT update occurs such that an audio stream matching the initially selected language is no longer present then mute will be encoded until the language returns. If "loose", then on a PMT update the demux will choose another audio stream in the program with the same stream type if it can\'t find one with the same language.',
        }),
      ]),
    ),
  },
  { ref: 'AudioLanguageSelection', description: 'Audio Language Selection' },
)

export type AudioLanguageSelection = Static<typeof AudioLanguageSelectionSchema>

export const IntegerMin0Max8191Schema = Type.Integer({
  ref: '__integerMin0Max8191',
  minimum: 0,
  maximum: 8191,
  description: 'Placeholder documentation for __integerMin0Max8191',
})

export type IntegerMin0Max8191 = Static<typeof IntegerMin0Max8191Schema>

export const AudioPidSelectionSchema = Type.Object(
  {
    Pid: Type.Intersect([
      IntegerMin0Max8191Schema,
      Type.Any({ description: 'Selects a specific PID from within a source.' }),
    ]),
  },
  { ref: 'AudioPidSelection', description: 'Audio Pid Selection' },
)

export type AudioPidSelection = Static<typeof AudioPidSelectionSchema>

export const AudioTrackSchema = Type.Object(
  {
    Track: Type.Intersect([
      IntegerMin1Schema,
      Type.Any({ description: '1-based integer value that maps to a specific audio track' }),
    ]),
  },
  { ref: 'AudioTrack', description: 'Audio Track' },
)

export type AudioTrack = Static<typeof AudioTrackSchema>

export const ListOfAudioTrackSchema = Type.Array(AudioTrackSchema, {
  ref: '__listOfAudioTrack',
  description: 'Placeholder documentation for __listOfAudioTrack',
})

export type ListOfAudioTrack = Static<typeof ListOfAudioTrackSchema>

export const DolbyEProgramSelectionSchema = Type.Union(
  [
    Type.Literal('ALL_CHANNELS'),
    Type.Literal('PROGRAM_1'),
    Type.Literal('PROGRAM_2'),
    Type.Literal('PROGRAM_3'),
    Type.Literal('PROGRAM_4'),
    Type.Literal('PROGRAM_5'),
    Type.Literal('PROGRAM_6'),
    Type.Literal('PROGRAM_7'),
    Type.Literal('PROGRAM_8'),
  ],
  { ref: 'DolbyEProgramSelection', description: 'Dolby EProgram Selection' },
)

export type DolbyEProgramSelection = Static<typeof DolbyEProgramSelectionSchema>

export const AudioDolbyEDecodeSchema = Type.Object(
  {
    ProgramSelection: Type.Intersect([
      DolbyEProgramSelectionSchema,
      Type.Any({
        description:
          'Applies only to Dolby E. Enter the program ID (according to the metadata in the audio) of the Dolby E program to extract from the specified track. One program extracted per audio selector. To select multiple programs, create multiple selectors with the same Track and different Program numbers. “All channels” means to ignore the program IDs and include all the channels in this selector; useful if metadata is known to be incorrect.',
      }),
    ]),
  },
  { ref: 'AudioDolbyEDecode', description: 'Audio Dolby EDecode' },
)

export type AudioDolbyEDecode = Static<typeof AudioDolbyEDecodeSchema>

export const AudioTrackSelectionSchema = Type.Object(
  {
    Tracks: Type.Intersect([
      ListOfAudioTrackSchema,
      Type.Any({ description: 'Selects one or more unique audio tracks from within a source.' }),
    ]),
    DolbyEDecode: Type.Optional(
      Type.Intersect([
        AudioDolbyEDecodeSchema,
        Type.Any({
          description:
            'Configure decoding options for Dolby E streams - these should be Dolby E frames carried in PCM streams tagged with SMPTE-337',
        }),
      ]),
    ),
  },
  { ref: 'AudioTrackSelection', description: 'Audio Track Selection' },
)

export type AudioTrackSelection = Static<typeof AudioTrackSelectionSchema>

export const AudioSelectorSettingsSchema = Type.Object(
  {
    AudioHlsRenditionSelection: Type.Optional(
      Type.Intersect([AudioHlsRenditionSelectionSchema, Type.Any()]),
    ),
    AudioLanguageSelection: Type.Optional(
      Type.Intersect([AudioLanguageSelectionSchema, Type.Any()]),
    ),
    AudioPidSelection: Type.Optional(Type.Intersect([AudioPidSelectionSchema, Type.Any()])),
    AudioTrackSelection: Type.Optional(Type.Intersect([AudioTrackSelectionSchema, Type.Any()])),
  },
  { ref: 'AudioSelectorSettings', description: 'Audio Selector Settings' },
)

export type AudioSelectorSettings = Static<typeof AudioSelectorSettingsSchema>

export const AudioSelectorSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringMin1Schema,
      Type.Any({
        description:
          'The name of this AudioSelector. AudioDescriptions will use this name to uniquely identify this Selector.  Selector names should be unique per input.',
      }),
    ]),
    SelectorSettings: Type.Optional(
      Type.Intersect([
        AudioSelectorSettingsSchema,
        Type.Any({ description: 'The audio selector settings.' }),
      ]),
    ),
  },
  { ref: 'AudioSelector', description: 'Audio Selector' },
)

export type AudioSelector = Static<typeof AudioSelectorSchema>

export const ListOfAudioSelectorSchema = Type.Array(AudioSelectorSchema, {
  ref: '__listOfAudioSelector',
  description: 'Placeholder documentation for __listOfAudioSelector',
})

export type ListOfAudioSelector = Static<typeof ListOfAudioSelectorSchema>

export const AncillarySourceSettingsSchema = Type.Object(
  {
    SourceAncillaryChannelNumber: Type.Optional(
      Type.Intersect([
        IntegerMin1Max4Schema,
        Type.Any({
          description:
            'Specifies the number (1 to 4) of the captions channel you want to extract from the ancillary captions. If you plan to convert the ancillary captions to another format, complete this field. If you plan to choose Embedded as the captions destination in the output (to pass through all the channels in the ancillary captions), leave this field blank because MediaLive ignores the field.',
        }),
      ]),
    ),
  },
  { ref: 'AncillarySourceSettings', description: 'Ancillary Source Settings' },
)

export type AncillarySourceSettings = Static<typeof AncillarySourceSettingsSchema>

export const AribSourceSettingsSchema = Type.Object(
  {},
  { ref: 'AribSourceSettings', description: 'Arib Source Settings' },
)

export type AribSourceSettings = Static<typeof AribSourceSettingsSchema>

export const DvbSubOcrLanguageSchema = Type.Union(
  [
    Type.Literal('DEU'),
    Type.Literal('ENG'),
    Type.Literal('FRA'),
    Type.Literal('NLD'),
    Type.Literal('POR'),
    Type.Literal('SPA'),
  ],
  { ref: 'DvbSubOcrLanguage', description: 'Dvb Sub Ocr Language' },
)

export type DvbSubOcrLanguage = Static<typeof DvbSubOcrLanguageSchema>

export const DvbSubSourceSettingsSchema = Type.Object(
  {
    OcrLanguage: Type.Optional(
      Type.Intersect([
        DvbSubOcrLanguageSchema,
        Type.Any({
          description:
            'If you will configure a WebVTT caption description that references this caption selector, use this field to\nprovide the language to consider when translating the image-based source to text.',
        }),
      ]),
    ),
    Pid: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'When using DVB-Sub with Burn-In or SMPTE-TT, use this PID for the source content. Unused for DVB-Sub passthrough. All DVB-Sub content is passed through, regardless of selectors.',
        }),
      ]),
    ),
  },
  { ref: 'DvbSubSourceSettings', description: 'Dvb Sub Source Settings' },
)

export type DvbSubSourceSettings = Static<typeof DvbSubSourceSettingsSchema>

export const EmbeddedConvert608To708Schema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('UPCONVERT')],
  { ref: 'EmbeddedConvert608To708', description: 'Embedded Convert608 To708' },
)

export type EmbeddedConvert608To708 = Static<typeof EmbeddedConvert608To708Schema>

export const EmbeddedScte20DetectionSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('OFF')],
  { ref: 'EmbeddedScte20Detection', description: 'Embedded Scte20 Detection' },
)

export type EmbeddedScte20Detection = Static<typeof EmbeddedScte20DetectionSchema>

export const IntegerMin1Max5Schema = Type.Integer({
  ref: '__integerMin1Max5',
  minimum: 1,
  maximum: 5,
  description: 'Placeholder documentation for __integerMin1Max5',
})

export type IntegerMin1Max5 = Static<typeof IntegerMin1Max5Schema>

export const EmbeddedSourceSettingsSchema = Type.Object(
  {
    Convert608To708: Type.Optional(
      Type.Intersect([
        EmbeddedConvert608To708Schema,
        Type.Any({
          description:
            'If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the 708 wrapper as well as translated into 708. 708 data present in the source content will be discarded.',
        }),
      ]),
    ),
    Scte20Detection: Type.Optional(
      Type.Intersect([
        EmbeddedScte20DetectionSchema,
        Type.Any({
          description:
            'Set to "auto" to handle streams with intermittent and/or non-aligned SCTE-20 and Embedded captions.',
        }),
      ]),
    ),
    Source608ChannelNumber: Type.Optional(
      Type.Intersect([
        IntegerMin1Max4Schema,
        Type.Any({
          description:
            'Specifies the 608/708 channel number within the video track from which to extract captions. Unused for passthrough.',
        }),
      ]),
    ),
    Source608TrackNumber: Type.Optional(
      Type.Intersect([
        IntegerMin1Max5Schema,
        Type.Any({ description: 'This field is unused and deprecated.' }),
      ]),
    ),
  },
  { ref: 'EmbeddedSourceSettings', description: 'Embedded Source Settings' },
)

export type EmbeddedSourceSettings = Static<typeof EmbeddedSourceSettingsSchema>

export const Scte20Convert608To708Schema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('UPCONVERT')],
  { ref: 'Scte20Convert608To708', description: 'Scte20 Convert608 To708' },
)

export type Scte20Convert608To708 = Static<typeof Scte20Convert608To708Schema>

export const Scte20SourceSettingsSchema = Type.Object(
  {
    Convert608To708: Type.Optional(
      Type.Intersect([
        Scte20Convert608To708Schema,
        Type.Any({
          description:
            'If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the 708 wrapper as well as translated into 708. 708 data present in the source content will be discarded.',
        }),
      ]),
    ),
    Source608ChannelNumber: Type.Optional(
      Type.Intersect([
        IntegerMin1Max4Schema,
        Type.Any({
          description:
            'Specifies the 608/708 channel number within the video track from which to extract captions. Unused for passthrough.',
        }),
      ]),
    ),
  },
  { ref: 'Scte20SourceSettings', description: 'Scte20 Source Settings' },
)

export type Scte20SourceSettings = Static<typeof Scte20SourceSettingsSchema>

export const Scte27OcrLanguageSchema = Type.Union(
  [
    Type.Literal('DEU'),
    Type.Literal('ENG'),
    Type.Literal('FRA'),
    Type.Literal('NLD'),
    Type.Literal('POR'),
    Type.Literal('SPA'),
  ],
  { ref: 'Scte27OcrLanguage', description: 'Scte27 Ocr Language' },
)

export type Scte27OcrLanguage = Static<typeof Scte27OcrLanguageSchema>

export const Scte27SourceSettingsSchema = Type.Object(
  {
    OcrLanguage: Type.Optional(
      Type.Intersect([
        Scte27OcrLanguageSchema,
        Type.Any({
          description:
            'If you will configure a WebVTT caption description that references this caption selector, use this field to\nprovide the language to consider when translating the image-based source to text.',
        }),
      ]),
    ),
    Pid: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'The pid field is used in conjunction with the caption selector languageCode field as follows:\n  - Specify PID and Language: Extracts captions from that PID; the language is "informational".\n  - Specify PID and omit Language: Extracts the specified PID.\n  - Omit PID and specify Language: Extracts the specified language, whichever PID that happens to be.\n  - Omit PID and omit Language: Valid only if source is DVB-Sub that is being passed through; all languages will be passed through.',
        }),
      ]),
    ),
  },
  { ref: 'Scte27SourceSettings', description: 'Scte27 Source Settings' },
)

export type Scte27SourceSettings = Static<typeof Scte27SourceSettingsSchema>

export const DoubleMin0Max100Schema = Type.Number({
  ref: '__doubleMin0Max100',
  description: 'Placeholder documentation for __doubleMin0Max100',
})

export type DoubleMin0Max100 = Static<typeof DoubleMin0Max100Schema>

export const CaptionRectangleSchema = Type.Object(
  {
    Height: Type.Intersect([
      DoubleMin0Max100Schema,
      Type.Any({
        description:
          'See the description in leftOffset.\nFor height, specify the entire height of the rectangle as a percentage of the underlying frame height. For example, \\"80\\" means the rectangle height is 80% of the underlying frame height. The topOffset and rectangleHeight must add up to 100% or less.\nThis field corresponds to tts:extent - Y in the TTML standard.',
      }),
    ]),
    LeftOffset: Type.Intersect([
      DoubleMin0Max100Schema,
      Type.Any({
        description:
          'Applies only if you plan to convert these source captions to EBU-TT-D or TTML in an output. (Make sure to leave the default if you don\'t have either of these formats in the output.) You can define a display rectangle for the captions that is smaller than the underlying video frame. You define the rectangle by specifying the position of the left edge, top edge, bottom edge, and right edge of the rectangle, all within the underlying video frame. The units for the measurements are percentages.\nIf you specify a value for one of these fields, you must specify a value for all of them.\nFor leftOffset, specify the position of the left edge of the rectangle, as a percentage of the underlying frame width, and relative to the left edge of the frame. For example, \\"10\\" means the measurement is 10% of the underlying frame width. The rectangle left edge starts at that position from the left edge of the frame.\nThis field corresponds to tts:origin - X in the TTML standard.',
      }),
    ]),
    TopOffset: Type.Intersect([
      DoubleMin0Max100Schema,
      Type.Any({
        description:
          'See the description in leftOffset.\nFor topOffset, specify the position of the top edge of the rectangle, as a percentage of the underlying frame height, and relative to the top edge of the frame. For example, \\"10\\" means the measurement is 10% of the underlying frame height. The rectangle top edge starts at that position from the top edge of the frame.\nThis field corresponds to tts:origin - Y in the TTML standard.',
      }),
    ]),
    Width: Type.Intersect([
      DoubleMin0Max100Schema,
      Type.Any({
        description:
          'See the description in leftOffset.\nFor width, specify the entire width of the rectangle as a percentage of the underlying frame width. For example, \\"80\\" means the rectangle width is 80% of the underlying frame width. The leftOffset and rectangleWidth must add up to 100% or less.\nThis field corresponds to tts:extent - X in the TTML standard.',
      }),
    ]),
  },
  { ref: 'CaptionRectangle', description: 'Caption Rectangle' },
)

export type CaptionRectangle = Static<typeof CaptionRectangleSchema>

export const TeletextSourceSettingsSchema = Type.Object(
  {
    OutputRectangle: Type.Optional(
      Type.Intersect([
        CaptionRectangleSchema,
        Type.Any({
          description: 'Optionally defines a region where TTML style captions will be displayed',
        }),
      ]),
    ),
    PageNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the teletext page number within the data stream from which to extract captions. Range of 0x100 (256) to 0x8FF (2303). Unused for passthrough. Should be specified as a hexadecimal string with no "0x" prefix.',
        }),
      ]),
    ),
  },
  { ref: 'TeletextSourceSettings', description: 'Teletext Source Settings' },
)

export type TeletextSourceSettings = Static<typeof TeletextSourceSettingsSchema>

export const CaptionSelectorSettingsSchema = Type.Object(
  {
    AncillarySourceSettings: Type.Optional(
      Type.Intersect([AncillarySourceSettingsSchema, Type.Any()]),
    ),
    AribSourceSettings: Type.Optional(Type.Intersect([AribSourceSettingsSchema, Type.Any()])),
    DvbSubSourceSettings: Type.Optional(Type.Intersect([DvbSubSourceSettingsSchema, Type.Any()])),
    EmbeddedSourceSettings: Type.Optional(
      Type.Intersect([EmbeddedSourceSettingsSchema, Type.Any()]),
    ),
    Scte20SourceSettings: Type.Optional(Type.Intersect([Scte20SourceSettingsSchema, Type.Any()])),
    Scte27SourceSettings: Type.Optional(Type.Intersect([Scte27SourceSettingsSchema, Type.Any()])),
    TeletextSourceSettings: Type.Optional(
      Type.Intersect([TeletextSourceSettingsSchema, Type.Any()]),
    ),
  },
  { ref: 'CaptionSelectorSettings', description: 'Caption Selector Settings' },
)

export type CaptionSelectorSettings = Static<typeof CaptionSelectorSettingsSchema>

export const CaptionSelectorSchema = Type.Object(
  {
    LanguageCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'When specified this field indicates the three letter language code of the caption track to extract from the source.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringMin1Schema,
      Type.Any({
        description:
          'Name identifier for a caption selector.  This name is used to associate this caption selector with one or more caption descriptions.  Names must be unique within an event.',
      }),
    ]),
    SelectorSettings: Type.Optional(
      Type.Intersect([
        CaptionSelectorSettingsSchema,
        Type.Any({ description: 'Caption selector settings.' }),
      ]),
    ),
  },
  { ref: 'CaptionSelector', description: 'Caption Selector' },
)

export type CaptionSelector = Static<typeof CaptionSelectorSchema>

export const ListOfCaptionSelectorSchema = Type.Array(CaptionSelectorSchema, {
  ref: '__listOfCaptionSelector',
  description: 'Placeholder documentation for __listOfCaptionSelector',
})

export type ListOfCaptionSelector = Static<typeof ListOfCaptionSelectorSchema>

export const InputDeblockFilterSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'InputDeblockFilter', description: 'Input Deblock Filter' },
)

export type InputDeblockFilter = Static<typeof InputDeblockFilterSchema>

export const InputDenoiseFilterSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'InputDenoiseFilter', description: 'Input Denoise Filter' },
)

export type InputDenoiseFilter = Static<typeof InputDenoiseFilterSchema>

export const InputFilterSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('DISABLED'), Type.Literal('FORCED')],
  { ref: 'InputFilter', description: 'Input Filter' },
)

export type InputFilter = Static<typeof InputFilterSchema>

export const HlsScte35SourceTypeSchema = Type.Union(
  [Type.Literal('MANIFEST'), Type.Literal('SEGMENTS')],
  { ref: 'HlsScte35SourceType', description: 'Hls Scte35 Source Type' },
)

export type HlsScte35SourceType = Static<typeof HlsScte35SourceTypeSchema>

export const HlsInputSettingsSchema = Type.Object(
  {
    Bandwidth: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'When specified the HLS stream with the m3u8 BANDWIDTH that most closely matches this value will be chosen, otherwise the highest bandwidth stream in the m3u8 will be chosen.  The bitrate is specified in bits per second, as in an HLS manifest.',
        }),
      ]),
    ),
    BufferSegments: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'When specified, reading of the HLS input will begin this many buffer segments from the end (most recently written segment).  When not specified, the HLS input will begin with the first segment specified in the m3u8.',
        }),
      ]),
    ),
    Retries: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'The number of consecutive times that attempts to read a manifest or segment must fail before the input is considered unavailable.',
        }),
      ]),
    ),
    RetryInterval: Type.Optional(
      Type.Intersect([
        IntegerMin0Schema,
        Type.Any({
          description:
            'The number of seconds between retries when an attempt to read a manifest or segment fails.',
        }),
      ]),
    ),
    Scte35Source: Type.Optional(
      Type.Intersect([
        HlsScte35SourceTypeSchema,
        Type.Any({
          description:
            'Identifies the source for the SCTE-35 messages that MediaLive will ingest. Messages can be ingested from the content segments (in the stream) or from tags in the playlist (the HLS manifest). MediaLive ignores SCTE-35 information in the source that is not selected.',
        }),
      ]),
    ),
  },
  { ref: 'HlsInputSettings', description: 'Hls Input Settings' },
)

export type HlsInputSettings = Static<typeof HlsInputSettingsSchema>

export const NetworkInputServerValidationSchema = Type.Union(
  [Type.Literal('CHECK_CRYPTOGRAPHY_AND_VALIDATE_NAME'), Type.Literal('CHECK_CRYPTOGRAPHY_ONLY')],
  { ref: 'NetworkInputServerValidation', description: 'Network Input Server Validation' },
)

export type NetworkInputServerValidation = Static<typeof NetworkInputServerValidationSchema>

export const NetworkInputSettingsSchema = Type.Object(
  {
    HlsInputSettings: Type.Optional(
      Type.Intersect([
        HlsInputSettingsSchema,
        Type.Any({
          description: 'Specifies HLS input settings when the uri is for a HLS manifest.',
        }),
      ]),
    ),
    ServerValidation: Type.Optional(
      Type.Intersect([
        NetworkInputServerValidationSchema,
        Type.Any({
          description:
            "Check HTTPS server certificates. When set to checkCryptographyOnly, cryptography in the certificate will be checked, but not the server's name. Certain subdomains (notably S3 buckets that use dots in the bucket name) do not strictly match the corresponding certificate's wildcard pattern and would otherwise cause the event to error. This setting is ignored for protocols that do not use https.",
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkInputSettings',
    description:
      'Network source to transcode. Must be accessible to the Elemental Live node that is running the live event through a network connection.',
  },
)

export type NetworkInputSettings = Static<typeof NetworkInputSettingsSchema>

export const IntegerMin32Max8191Schema = Type.Integer({
  ref: '__integerMin32Max8191',
  minimum: 32,
  maximum: 8191,
  description: 'Placeholder documentation for __integerMin32Max8191',
})

export type IntegerMin32Max8191 = Static<typeof IntegerMin32Max8191Schema>

export const Smpte2038DataPreferenceSchema = Type.Union(
  [Type.Literal('IGNORE'), Type.Literal('PREFER')],
  { ref: 'Smpte2038DataPreference', description: 'Smpte2038 Data Preference' },
)

export type Smpte2038DataPreference = Static<typeof Smpte2038DataPreferenceSchema>

export const InputSourceEndBehaviorSchema = Type.Union(
  [Type.Literal('CONTINUE'), Type.Literal('LOOP')],
  { ref: 'InputSourceEndBehavior', description: 'Input Source End Behavior' },
)

export type InputSourceEndBehavior = Static<typeof InputSourceEndBehaviorSchema>

export const VideoSelectorColorSpaceSchema = Type.Union(
  [
    Type.Literal('FOLLOW'),
    Type.Literal('HDR10'),
    Type.Literal('HLG_2020'),
    Type.Literal('REC_601'),
    Type.Literal('REC_709'),
  ],
  { ref: 'VideoSelectorColorSpace', description: 'Video Selector Color Space' },
)

export type VideoSelectorColorSpace = Static<typeof VideoSelectorColorSpaceSchema>

export const VideoSelectorColorSpaceSettingsSchema = Type.Object(
  { Hdr10Settings: Type.Optional(Type.Intersect([Hdr10SettingsSchema, Type.Any()])) },
  { ref: 'VideoSelectorColorSpaceSettings', description: 'Video Selector Color Space Settings' },
)

export type VideoSelectorColorSpaceSettings = Static<typeof VideoSelectorColorSpaceSettingsSchema>

export const VideoSelectorColorSpaceUsageSchema = Type.Union(
  [Type.Literal('FALLBACK'), Type.Literal('FORCE')],
  { ref: 'VideoSelectorColorSpaceUsage', description: 'Video Selector Color Space Usage' },
)

export type VideoSelectorColorSpaceUsage = Static<typeof VideoSelectorColorSpaceUsageSchema>

export const VideoSelectorPidSchema = Type.Object(
  {
    Pid: Type.Optional(
      Type.Intersect([
        IntegerMin0Max8191Schema,
        Type.Any({ description: 'Selects a specific PID from within a video source.' }),
      ]),
    ),
  },
  { ref: 'VideoSelectorPid', description: 'Video Selector Pid' },
)

export type VideoSelectorPid = Static<typeof VideoSelectorPidSchema>

export const VideoSelectorProgramIdSchema = Type.Object(
  {
    ProgramId: Type.Optional(
      Type.Intersect([
        IntegerMin0Max65536Schema,
        Type.Any({
          description:
            "Selects a specific program from within a multi-program transport stream. If the program doesn't exist, the first program within the transport stream will be selected by default.",
        }),
      ]),
    ),
  },
  { ref: 'VideoSelectorProgramId', description: 'Video Selector Program Id' },
)

export type VideoSelectorProgramId = Static<typeof VideoSelectorProgramIdSchema>

export const VideoSelectorSettingsSchema = Type.Object(
  {
    VideoSelectorPid: Type.Optional(Type.Intersect([VideoSelectorPidSchema, Type.Any()])),
    VideoSelectorProgramId: Type.Optional(
      Type.Intersect([VideoSelectorProgramIdSchema, Type.Any()]),
    ),
  },
  { ref: 'VideoSelectorSettings', description: 'Video Selector Settings' },
)

export type VideoSelectorSettings = Static<typeof VideoSelectorSettingsSchema>

export const VideoSelectorSchema = Type.Object(
  {
    ColorSpace: Type.Optional(
      Type.Intersect([
        VideoSelectorColorSpaceSchema,
        Type.Any({
          description:
            "Specifies the color space of an input. This setting works in tandem with colorSpaceUsage and a video description's colorSpaceSettingsChoice to determine if any conversion will be performed.",
        }),
      ]),
    ),
    ColorSpaceSettings: Type.Optional(
      Type.Intersect([
        VideoSelectorColorSpaceSettingsSchema,
        Type.Any({ description: 'Color space settings' }),
      ]),
    ),
    ColorSpaceUsage: Type.Optional(
      Type.Intersect([
        VideoSelectorColorSpaceUsageSchema,
        Type.Any({
          description:
            'Applies only if colorSpace is a value other than follow. This field controls how the value in the colorSpace field will be used. fallback means that when the input does include color space data, that data will be used, but when the input has no color space data, the value in colorSpace will be used. Choose fallback if your input is sometimes missing color space data, but when it does have color space data, that data is correct. force means to always use the value in colorSpace. Choose force if your input usually has no color space data or might have unreliable color space data.',
        }),
      ]),
    ),
    SelectorSettings: Type.Optional(
      Type.Intersect([
        VideoSelectorSettingsSchema,
        Type.Any({ description: 'The video selector settings.' }),
      ]),
    ),
  },
  {
    ref: 'VideoSelector',
    description:
      'Specifies a particular video stream within an input source. An input may have only a single video selector.',
  },
)

export type VideoSelector = Static<typeof VideoSelectorSchema>

export const InputSettingsSchema = Type.Object(
  {
    AudioSelectors: Type.Optional(
      Type.Intersect([
        ListOfAudioSelectorSchema,
        Type.Any({
          description:
            'Used to select the audio stream to decode for inputs that have multiple available.',
        }),
      ]),
    ),
    CaptionSelectors: Type.Optional(
      Type.Intersect([
        ListOfCaptionSelectorSchema,
        Type.Any({
          description:
            'Used to select the caption input to use for inputs that have multiple available.',
        }),
      ]),
    ),
    DeblockFilter: Type.Optional(
      Type.Intersect([
        InputDeblockFilterSchema,
        Type.Any({ description: 'Enable or disable the deblock filter when filtering.' }),
      ]),
    ),
    DenoiseFilter: Type.Optional(
      Type.Intersect([
        InputDenoiseFilterSchema,
        Type.Any({ description: 'Enable or disable the denoise filter when filtering.' }),
      ]),
    ),
    FilterStrength: Type.Optional(
      Type.Intersect([
        IntegerMin1Max5Schema,
        Type.Any({
          description: 'Adjusts the magnitude of filtering from 1 (minimal) to 5 (strongest).',
        }),
      ]),
    ),
    InputFilter: Type.Optional(
      Type.Intersect([
        InputFilterSchema,
        Type.Any({
          description:
            'Turns on the filter for this input. MPEG-2 inputs have the deblocking filter enabled by default.\n1) auto - filtering will be applied depending on input type/quality\n2) disabled - no filtering will be applied to the input\n3) forced - filtering will be applied regardless of input type',
        }),
      ]),
    ),
    NetworkInputSettings: Type.Optional(
      Type.Intersect([NetworkInputSettingsSchema, Type.Any({ description: 'Input settings.' })]),
    ),
    Scte35Pid: Type.Optional(
      Type.Intersect([
        IntegerMin32Max8191Schema,
        Type.Any({
          description:
            'PID from which to read SCTE-35 messages. If left undefined, EML will select the first SCTE-35 PID found in the input.',
        }),
      ]),
    ),
    Smpte2038DataPreference: Type.Optional(
      Type.Intersect([
        Smpte2038DataPreferenceSchema,
        Type.Any({
          description:
            'Specifies whether to extract applicable ancillary data from a SMPTE-2038 source in this input. Applicable data types are captions, timecode, AFD, and SCTE-104 messages.\n- PREFER: Extract from SMPTE-2038 if present in this input, otherwise extract from another source (if any).\n- IGNORE: Never extract any ancillary data from SMPTE-2038.',
        }),
      ]),
    ),
    SourceEndBehavior: Type.Optional(
      Type.Intersect([
        InputSourceEndBehaviorSchema,
        Type.Any({
          description:
            'Loop input if it is a file. This allows a file input to be streamed indefinitely.',
        }),
      ]),
    ),
    VideoSelector: Type.Optional(
      Type.Intersect([
        VideoSelectorSchema,
        Type.Any({
          description:
            'Informs which video elementary stream to decode for input types that have multiple available.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputSettings',
    description:
      'Live Event input parameters. There can be multiple inputs in a single Live Event.',
  },
)

export type InputSettings = Static<typeof InputSettingsSchema>

export const InputAttachmentSchema = Type.Object(
  {
    AutomaticInputFailoverSettings: Type.Optional(
      Type.Intersect([
        AutomaticInputFailoverSettingsSchema,
        Type.Any({
          description:
            'User-specified settings for defining what the conditions are for declaring the input unhealthy and failing over to a different input.',
        }),
      ]),
    ),
    InputAttachmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'User-specified name for the attachment. This is required if the user wants to use this input in an input switch action.',
        }),
      ]),
    ),
    InputId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the input' })]),
    ),
    InputSettings: Type.Optional(
      Type.Intersect([
        InputSettingsSchema,
        Type.Any({ description: 'Settings of an input (caption selector, etc.)' }),
      ]),
    ),
  },
  { ref: 'InputAttachment', description: 'Placeholder documentation for InputAttachment' },
)

export type InputAttachment = Static<typeof InputAttachmentSchema>

export const ListOfInputAttachmentSchema = Type.Array(InputAttachmentSchema, {
  ref: '__listOfInputAttachment',
  description: 'Placeholder documentation for __listOfInputAttachment',
})

export type ListOfInputAttachment = Static<typeof ListOfInputAttachmentSchema>

export const InputCodecSchema = Type.Union(
  [Type.Literal('MPEG2'), Type.Literal('AVC'), Type.Literal('HEVC')],
  { ref: 'InputCodec', description: 'codec in increasing order of complexity' },
)

export type InputCodec = Static<typeof InputCodecSchema>

export const InputMaximumBitrateSchema = Type.Union(
  [Type.Literal('MAX_10_MBPS'), Type.Literal('MAX_20_MBPS'), Type.Literal('MAX_50_MBPS')],
  {
    ref: 'InputMaximumBitrate',
    description:
      'Maximum input bitrate in megabits per second. Bitrates up to 50 Mbps are supported currently.',
  },
)

export type InputMaximumBitrate = Static<typeof InputMaximumBitrateSchema>

export const InputResolutionSchema = Type.Union(
  [Type.Literal('SD'), Type.Literal('HD'), Type.Literal('UHD')],
  {
    ref: 'InputResolution',
    description:
      'Input resolution based on lines of vertical resolution in the input; SD is less than 720 lines, HD is 720 to 1080 lines, UHD is greater than 1080 lines\n',
  },
)

export type InputResolution = Static<typeof InputResolutionSchema>

export const InputSpecificationSchema = Type.Object(
  {
    Codec: Type.Optional(
      Type.Intersect([InputCodecSchema, Type.Any({ description: 'Input codec' })]),
    ),
    MaximumBitrate: Type.Optional(
      Type.Intersect([
        InputMaximumBitrateSchema,
        Type.Any({ description: 'Maximum input bitrate, categorized coarsely' }),
      ]),
    ),
    Resolution: Type.Optional(
      Type.Intersect([
        InputResolutionSchema,
        Type.Any({ description: 'Input resolution, categorized coarsely' }),
      ]),
    ),
  },
  { ref: 'InputSpecification', description: 'Placeholder documentation for InputSpecification' },
)

export type InputSpecification = Static<typeof InputSpecificationSchema>

export const LogLevelSchema = Type.Union(
  [
    Type.Literal('ERROR'),
    Type.Literal('WARNING'),
    Type.Literal('INFO'),
    Type.Literal('DEBUG'),
    Type.Literal('DISABLED'),
  ],
  { ref: 'LogLevel', description: 'The log level the user wants for their channel.' },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const MaintenanceDaySchema = Type.Union(
  [
    Type.Literal('MONDAY'),
    Type.Literal('TUESDAY'),
    Type.Literal('WEDNESDAY'),
    Type.Literal('THURSDAY'),
    Type.Literal('FRIDAY'),
    Type.Literal('SATURDAY'),
    Type.Literal('SUNDAY'),
  ],
  { ref: 'MaintenanceDay', description: 'The currently selected maintenance day.' },
)

export type MaintenanceDay = Static<typeof MaintenanceDaySchema>

export const MaintenanceStatusSchema = Type.Object(
  {
    MaintenanceDay: Type.Optional(
      Type.Intersect([
        MaintenanceDaySchema,
        Type.Any({ description: 'The currently selected maintenance day.' }),
      ]),
    ),
    MaintenanceDeadline: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Maintenance is required by the displayed date and time. Date and time is in ISO.',
        }),
      ]),
    ),
    MaintenanceScheduledDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The currently scheduled maintenance date and time. Date and time is in ISO.',
        }),
      ]),
    ),
    MaintenanceStartTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The currently selected maintenance start time. Time is in UTC.' }),
      ]),
    ),
  },
  { ref: 'MaintenanceStatus', description: 'Placeholder documentation for MaintenanceStatus' },
)

export type MaintenanceStatus = Static<typeof MaintenanceStatusSchema>

export const PipelineDetailSchema = Type.Object(
  {
    ActiveInputAttachmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the active input attachment currently being ingested by this pipeline.',
        }),
      ]),
    ),
    ActiveInputSwitchActionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the input switch schedule action that occurred most recently and that resulted in the switch to the current input attachment for this pipeline.',
        }),
      ]),
    ),
    ActiveMotionGraphicsActionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the motion graphics activate action that occurred most recently and that resulted in the current graphics URI for this pipeline.',
        }),
      ]),
    ),
    ActiveMotionGraphicsUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The current URI being used for HTML5 motion graphics for this pipeline.',
        }),
      ]),
    ),
    PipelineId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pipeline ID' })]),
    ),
  },
  {
    ref: 'PipelineDetail',
    description: 'Runtime details of a pipeline when a channel is running.',
  },
)

export type PipelineDetail = Static<typeof PipelineDetailSchema>

export const ListOfPipelineDetailSchema = Type.Array(PipelineDetailSchema, {
  ref: '__listOfPipelineDetail',
  description: 'Placeholder documentation for __listOfPipelineDetail',
})

export type ListOfPipelineDetail = Static<typeof ListOfPipelineDetailSchema>

export const ChannelStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('IDLE'),
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('RECOVERING'),
    Type.Literal('STOPPING'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('UPDATING'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'ChannelState', description: 'Placeholder documentation for ChannelState' },
)

export type ChannelState = Static<typeof ChannelStateSchema>

export const TagsSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'Tags',
  description: 'Placeholder documentation for Tags',
})

export type Tags = Static<typeof TagsSchema>

export const VpcOutputSettingsDescriptionSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The Availability Zones where the vpc subnets are located.\nThe first Availability Zone applies to the first subnet in the list of subnets.\nThe second Availability Zone applies to the second subnet.\n',
        }),
      ]),
    ),
    NetworkInterfaceIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "A list of Elastic Network Interfaces created by MediaLive in the customer's VPC\n",
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of up EC2 VPC security group IDs attached to the Output VPC network interfaces.\n',
        }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
        }),
      ]),
    ),
  },
  { ref: 'VpcOutputSettingsDescription', description: 'The properties for a private VPC Output\n' },
)

export type VpcOutputSettingsDescription = Static<typeof VpcOutputSettingsDescriptionSchema>

export const ChannelSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the channel.' })]),
    ),
    CdiInputSpecification: Type.Optional(
      Type.Intersect([
        CdiInputSpecificationSchema,
        Type.Any({ description: 'Specification of CDI inputs for this channel' }),
      ]),
    ),
    ChannelClass: Type.Optional(
      Type.Intersect([
        ChannelClassSchema,
        Type.Any({
          description:
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfOutputDestinationSchema,
        Type.Any({
          description:
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
        }),
      ]),
    ),
    EgressEndpoints: Type.Optional(
      Type.Intersect([
        ListOfChannelEgressEndpointSchema,
        Type.Any({ description: 'The endpoints where outgoing connections initiate from' }),
      ]),
    ),
    EncoderSettings: Type.Optional(Type.Intersect([EncoderSettingsSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the channel.' })]),
    ),
    InputAttachments: Type.Optional(
      Type.Intersect([
        ListOfInputAttachmentSchema,
        Type.Any({ description: 'List of input attachments for channel.' }),
      ]),
    ),
    InputSpecification: Type.Optional(
      Type.Intersect([
        InputSpecificationSchema,
        Type.Any({ description: 'Specification of network and file inputs for this channel' }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({ description: 'The log level being written to CloudWatch Logs.' }),
      ]),
    ),
    Maintenance: Type.Optional(
      Type.Intersect([
        MaintenanceStatusSchema,
        Type.Any({ description: 'Maintenance settings for this channel.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the channel. (user-mutable)' }),
      ]),
    ),
    PipelineDetails: Type.Optional(
      Type.Intersect([
        ListOfPipelineDetailSchema,
        Type.Any({ description: 'Runtime details for the pipelines of a running channel.' }),
      ]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
        }),
      ]),
    ),
    State: Type.Optional(Type.Intersect([ChannelStateSchema, Type.Any()])),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        VpcOutputSettingsDescriptionSchema,
        Type.Any({ description: 'Settings for VPC output' }),
      ]),
    ),
  },
  { ref: 'Channel', description: 'Placeholder documentation for Channel' },
)

export type Channel = Static<typeof ChannelSchema>

export const CreateChannelResponseSchema = Type.Object(
  { Channel: Type.Optional(Type.Intersect([ChannelSchema, Type.Any()])) },
  {
    ref: 'CreateChannelResponse',
    description: 'Placeholder documentation for CreateChannelResponse',
  },
)

export type CreateChannelResponse = Static<typeof CreateChannelResponseSchema>

export const StringPattern010920300Schema = Type.String({
  ref: '__stringPattern010920300',
  pattern: '^([0,1]?[0-9]|2[0-3]):00$',
  description: 'Placeholder documentation for __stringPattern010920300',
})

export type StringPattern010920300 = Static<typeof StringPattern010920300Schema>

export const InputDestinationVpcSchema = Type.Object(
  {
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The availability zone of the Input destination.\n' }),
      ]),
    ),
    NetworkInterfaceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The network interface ID of the Input destination in the VPC.\n',
        }),
      ]),
    ),
  },
  { ref: 'InputDestinationVpc', description: 'The properties for a VPC type input destination.' },
)

export type InputDestinationVpc = Static<typeof InputDestinationVpcSchema>

export const InputDestinationSchema = Type.Object(
  {
    Ip: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The system-generated static IP address of endpoint.\nIt remains fixed for the lifetime of the input.\n',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The port number for the input.' })]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This represents the endpoint that the customer stream will be\npushed to.\n',
        }),
      ]),
    ),
    Vpc: Type.Optional(Type.Intersect([InputDestinationVpcSchema, Type.Any()])),
  },
  { ref: 'InputDestination', description: 'The settings for a PUSH type input.' },
)

export type InputDestination = Static<typeof InputDestinationSchema>

export const ListOfInputDestinationSchema = Type.Array(InputDestinationSchema, {
  ref: '__listOfInputDestination',
  description: 'Placeholder documentation for __listOfInputDestination',
})

export type ListOfInputDestination = Static<typeof ListOfInputDestinationSchema>

export const InputClassSchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('SINGLE_PIPELINE')],
  {
    ref: 'InputClass',
    description: 'A standard input has two sources and a single pipeline input only has one.',
  },
)

export type InputClass = Static<typeof InputClassSchema>

export const InputDeviceSettingsSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique ID for the device.' })]),
    ),
  },
  { ref: 'InputDeviceSettings', description: 'Settings for an input device.' },
)

export type InputDeviceSettings = Static<typeof InputDeviceSettingsSchema>

export const ListOfInputDeviceSettingsSchema = Type.Array(InputDeviceSettingsSchema, {
  ref: '__listOfInputDeviceSettings',
  description: 'Placeholder documentation for __listOfInputDeviceSettings',
})

export type ListOfInputDeviceSettings = Static<typeof ListOfInputDeviceSettingsSchema>

export const InputSourceTypeSchema = Type.Union([Type.Literal('STATIC'), Type.Literal('DYNAMIC')], {
  ref: 'InputSourceType',
  description:
    'There are two types of input sources, static and dynamic. If an input source is dynamic you can\nchange the source url of the input dynamically using an input switch action. Currently, two input types\nsupport a dynamic url at this time, MP4_FILE and TS_FILE. By default all input sources are static.\n',
})

export type InputSourceType = Static<typeof InputSourceTypeSchema>

export const MediaConnectFlowSchema = Type.Object(
  {
    FlowArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique ARN of the MediaConnect Flow being used as a source.',
        }),
      ]),
    ),
  },
  { ref: 'MediaConnectFlow', description: 'The settings for a MediaConnect Flow.' },
)

export type MediaConnectFlow = Static<typeof MediaConnectFlowSchema>

export const ListOfMediaConnectFlowSchema = Type.Array(MediaConnectFlowSchema, {
  ref: '__listOfMediaConnectFlow',
  description: 'Placeholder documentation for __listOfMediaConnectFlow',
})

export type ListOfMediaConnectFlow = Static<typeof ListOfMediaConnectFlowSchema>

export const InputSourceSchema = Type.Object(
  {
    PasswordParam: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The key used to extract the password from EC2 Parameter store.' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "This represents the customer's source URL where stream is\npulled from.\n",
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The username for the input source.' }),
      ]),
    ),
  },
  { ref: 'InputSource', description: 'The settings for a PULL type input.' },
)

export type InputSource = Static<typeof InputSourceSchema>

export const ListOfInputSourceSchema = Type.Array(InputSourceSchema, {
  ref: '__listOfInputSource',
  description: 'Placeholder documentation for __listOfInputSource',
})

export type ListOfInputSource = Static<typeof ListOfInputSourceSchema>

export const InputStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('DETACHED'),
    Type.Literal('ATTACHED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'InputState', description: 'Placeholder documentation for InputState' },
)

export type InputState = Static<typeof InputStateSchema>

export const InputTypeSchema = Type.Union(
  [
    Type.Literal('UDP_PUSH'),
    Type.Literal('RTP_PUSH'),
    Type.Literal('RTMP_PUSH'),
    Type.Literal('RTMP_PULL'),
    Type.Literal('URL_PULL'),
    Type.Literal('MP4_FILE'),
    Type.Literal('MEDIACONNECT'),
    Type.Literal('INPUT_DEVICE'),
    Type.Literal('AWS_CDI'),
    Type.Literal('TS_FILE'),
  ],
  {
    ref: 'InputType',
    description: 'The different types of inputs that AWS Elemental MediaLive supports.',
  },
)

export type InputType = Static<typeof InputTypeSchema>

export const InputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Unique ARN of the input (generated, immutable).' }),
      ]),
    ),
    AttachedChannels: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of channel IDs that that input is attached to (currently an input can only be attached to one channel).',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfInputDestinationSchema,
        Type.Any({ description: 'A list of the destinations of the input (PUSH-type).' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The generated ID of the input (unique for user account, immutable).',
        }),
      ]),
    ),
    InputClass: Type.Optional(
      Type.Intersect([
        InputClassSchema,
        Type.Any({
          description:
            'STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also STANDARD, both sources will be ingested. If the channel is SINGLE_PIPELINE, only the first source will be ingested; the second source will always be ignored, even if the first source fails.\nSINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is also  SINGLE_PIPELINE, this value is valid. If the ChannelClass is STANDARD, this value is not valid because the channel requires two sources in the input.\n',
        }),
      ]),
    ),
    InputDevices: Type.Optional(
      Type.Intersect([
        ListOfInputDeviceSettingsSchema,
        Type.Any({ description: 'Settings for the input devices.' }),
      ]),
    ),
    InputPartnerIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of IDs for all Inputs which are partners of this one.' }),
      ]),
    ),
    InputSourceType: Type.Optional(
      Type.Intersect([
        InputSourceTypeSchema,
        Type.Any({
          description:
            "Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically changes\nduring input switch actions. Presently, this functionality only works with MP4_FILE and TS_FILE inputs.\n",
        }),
      ]),
    ),
    MediaConnectFlows: Type.Optional(
      Type.Intersect([
        ListOfMediaConnectFlowSchema,
        Type.Any({ description: 'A list of MediaConnect Flows for this input.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user-assigned name (This is a mutable value).' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'A list of IDs for all the Input Security Groups attached to the input.',
        }),
      ]),
    ),
    Sources: Type.Optional(
      Type.Intersect([
        ListOfInputSourceSchema,
        Type.Any({ description: 'A list of the sources of the input (PULL-type).' }),
      ]),
    ),
    State: Type.Optional(Type.Intersect([InputStateSchema, Type.Any()])),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    Type: Type.Optional(Type.Intersect([InputTypeSchema, Type.Any()])),
  },
  { ref: 'Input', description: 'Placeholder documentation for Input' },
)

export type Input = Static<typeof InputSchema>

export const CreateInputResponseSchema = Type.Object(
  { Input: Type.Optional(Type.Intersect([InputSchema, Type.Any()])) },
  { ref: 'CreateInputResponse', description: 'Placeholder documentation for CreateInputResponse' },
)

export type CreateInputResponse = Static<typeof CreateInputResponseSchema>

export const InputDestinationRequestSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A unique name for the location the RTMP stream is being pushed\nto.\n',
        }),
      ]),
    ),
  },
  { ref: 'InputDestinationRequest', description: 'Endpoint settings for a PUSH type input.' },
)

export type InputDestinationRequest = Static<typeof InputDestinationRequestSchema>

export const MediaConnectFlowRequestSchema = Type.Object(
  {
    FlowArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ARN of the MediaConnect Flow that you want to use as a source.',
        }),
      ]),
    ),
  },
  { ref: 'MediaConnectFlowRequest', description: 'The settings for a MediaConnect Flow.' },
)

export type MediaConnectFlowRequest = Static<typeof MediaConnectFlowRequestSchema>

export const InputSourceRequestSchema = Type.Object(
  {
    PasswordParam: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The key used to extract the password from EC2 Parameter store.' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "This represents the customer's source URL where stream is\npulled from.\n",
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The username for the input source.' }),
      ]),
    ),
  },
  { ref: 'InputSourceRequest', description: 'Settings for for a PULL type input.' },
)

export type InputSourceRequest = Static<typeof InputSourceRequestSchema>

export const InputSecurityGroupStateSchema = Type.Union(
  [Type.Literal('IDLE'), Type.Literal('IN_USE'), Type.Literal('UPDATING'), Type.Literal('DELETED')],
  {
    ref: 'InputSecurityGroupState',
    description: 'Placeholder documentation for InputSecurityGroupState',
  },
)

export type InputSecurityGroupState = Static<typeof InputSecurityGroupStateSchema>

export const InputWhitelistRuleSchema = Type.Object(
  {
    Cidr: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The IPv4 CIDR that's whitelisted." }),
      ]),
    ),
  },
  { ref: 'InputWhitelistRule', description: 'Whitelist rule' },
)

export type InputWhitelistRule = Static<typeof InputWhitelistRuleSchema>

export const ListOfInputWhitelistRuleSchema = Type.Array(InputWhitelistRuleSchema, {
  ref: '__listOfInputWhitelistRule',
  description: 'Placeholder documentation for __listOfInputWhitelistRule',
})

export type ListOfInputWhitelistRule = Static<typeof ListOfInputWhitelistRuleSchema>

export const InputSecurityGroupSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Unique ARN of Input Security Group' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Id of the Input Security Group' }),
      ]),
    ),
    Inputs: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'The list of inputs currently using this Input Security Group.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        InputSecurityGroupStateSchema,
        Type.Any({ description: 'The current state of the Input Security Group.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    WhitelistRules: Type.Optional(
      Type.Intersect([
        ListOfInputWhitelistRuleSchema,
        Type.Any({ description: 'Whitelist rules and their sync status' }),
      ]),
    ),
  },
  { ref: 'InputSecurityGroup', description: 'An Input Security Group' },
)

export type InputSecurityGroup = Static<typeof InputSecurityGroupSchema>

export const CreateInputSecurityGroupResponseSchema = Type.Object(
  { SecurityGroup: Type.Optional(Type.Intersect([InputSecurityGroupSchema, Type.Any()])) },
  {
    ref: 'CreateInputSecurityGroupResponse',
    description: 'Placeholder documentation for CreateInputSecurityGroupResponse',
  },
)

export type CreateInputSecurityGroupResponse = Static<typeof CreateInputSecurityGroupResponseSchema>

export const InputWhitelistRuleCidrSchema = Type.Object(
  {
    Cidr: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The IPv4 CIDR to whitelist.' })]),
    ),
  },
  { ref: 'InputWhitelistRuleCidr', description: 'An IPv4 CIDR to whitelist.' },
)

export type InputWhitelistRuleCidr = Static<typeof InputWhitelistRuleCidrSchema>

export const MultiplexMediaConnectOutputDestinationSettingsSchema = Type.Object(
  {
    EntitlementArn: Type.Optional(
      Type.Intersect([
        StringMin1Schema,
        Type.Any({ description: 'The MediaConnect entitlement ARN available as a Flow source.' }),
      ]),
    ),
  },
  {
    ref: 'MultiplexMediaConnectOutputDestinationSettings',
    description: 'Multiplex MediaConnect output destination settings.',
  },
)

export type MultiplexMediaConnectOutputDestinationSettings = Static<
  typeof MultiplexMediaConnectOutputDestinationSettingsSchema
>

export const MultiplexOutputDestinationSchema = Type.Object(
  {
    MediaConnectSettings: Type.Optional(
      Type.Intersect([
        MultiplexMediaConnectOutputDestinationSettingsSchema,
        Type.Any({ description: 'Multiplex MediaConnect output destination settings.' }),
      ]),
    ),
  },
  { ref: 'MultiplexOutputDestination', description: 'Multiplex output destination settings' },
)

export type MultiplexOutputDestination = Static<typeof MultiplexOutputDestinationSchema>

export const ListOfMultiplexOutputDestinationSchema = Type.Array(MultiplexOutputDestinationSchema, {
  ref: '__listOfMultiplexOutputDestination',
  description: 'Placeholder documentation for __listOfMultiplexOutputDestination',
})

export type ListOfMultiplexOutputDestination = Static<typeof ListOfMultiplexOutputDestinationSchema>

export const IntegerMin800Max3000Schema = Type.Integer({
  ref: '__integerMin800Max3000',
  minimum: 800,
  maximum: 3000,
  description: 'Placeholder documentation for __integerMin800Max3000',
})

export type IntegerMin800Max3000 = Static<typeof IntegerMin800Max3000Schema>

export const IntegerMin1000000Max100000000Schema = Type.Integer({
  ref: '__integerMin1000000Max100000000',
  minimum: 1000000,
  maximum: 100000000,
  description: 'Placeholder documentation for __integerMin1000000Max100000000',
})

export type IntegerMin1000000Max100000000 = Static<typeof IntegerMin1000000Max100000000Schema>

export const IntegerMin0Max100000000Schema = Type.Integer({
  ref: '__integerMin0Max100000000',
  minimum: 0,
  maximum: 100000000,
  description: 'Placeholder documentation for __integerMin0Max100000000',
})

export type IntegerMin0Max100000000 = Static<typeof IntegerMin0Max100000000Schema>

export const MultiplexSettingsSchema = Type.Object(
  {
    MaximumVideoBufferDelayMilliseconds: Type.Optional(
      Type.Intersect([
        IntegerMin800Max3000Schema,
        Type.Any({ description: 'Maximum video buffer delay in milliseconds.' }),
      ]),
    ),
    TransportStreamBitrate: Type.Intersect([
      IntegerMin1000000Max100000000Schema,
      Type.Any({ description: 'Transport stream bit rate.' }),
    ]),
    TransportStreamId: Type.Intersect([
      IntegerMin0Max65535Schema,
      Type.Any({ description: 'Transport stream ID.' }),
    ]),
    TransportStreamReservedBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin0Max100000000Schema,
        Type.Any({ description: 'Transport stream reserved bit rate.' }),
      ]),
    ),
  },
  { ref: 'MultiplexSettings', description: 'Contains configuration for a Multiplex event' },
)

export type MultiplexSettings = Static<typeof MultiplexSettingsSchema>

export const MultiplexStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('IDLE'),
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('RECOVERING'),
    Type.Literal('STOPPING'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'MultiplexState', description: 'The current state of the multiplex.' },
)

export type MultiplexState = Static<typeof MultiplexStateSchema>

export const MultiplexSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the multiplex.' })]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of availability zones for the multiplex.' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfMultiplexOutputDestinationSchema,
        Type.Any({ description: 'A list of the multiplex output destinations.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the multiplex.' })]),
    ),
    MultiplexSettings: Type.Optional(
      Type.Intersect([
        MultiplexSettingsSchema,
        Type.Any({ description: 'Configuration for a multiplex event.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the multiplex.' })]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    ProgramCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of programs in the multiplex.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        MultiplexStateSchema,
        Type.Any({ description: 'The current state of the multiplex.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  { ref: 'Multiplex', description: 'The multiplex object.' },
)

export type Multiplex = Static<typeof MultiplexSchema>

export const CreateMultiplexResponseSchema = Type.Object(
  {
    Multiplex: Type.Optional(
      Type.Intersect([MultiplexSchema, Type.Any({ description: 'The newly created multiplex.' })]),
    ),
  },
  {
    ref: 'CreateMultiplexResponse',
    description: 'Placeholder documentation for CreateMultiplexResponse',
  },
)

export type CreateMultiplexResponse = Static<typeof CreateMultiplexResponseSchema>

export const PreferredChannelPipelineSchema = Type.Union(
  [Type.Literal('CURRENTLY_ACTIVE'), Type.Literal('PIPELINE_0'), Type.Literal('PIPELINE_1')],
  {
    ref: 'PreferredChannelPipeline',
    description:
      'Indicates which pipeline is preferred by the multiplex for program ingest.\nIf set to \\"PIPELINE_0\\" or \\"PIPELINE_1\\" and an unhealthy ingest causes the multiplex to switch to the non-preferred pipeline,\nit will switch back once that ingest is healthy again. If set to \\"CURRENTLY_ACTIVE\\",\nit will not switch back to the other pipeline based on it recovering to a healthy state,\nit will only switch if the active pipeline becomes unhealthy.\n',
  },
)

export type PreferredChannelPipeline = Static<typeof PreferredChannelPipelineSchema>

export const MultiplexProgramServiceDescriptorSchema = Type.Object(
  {
    ProviderName: Type.Intersect([
      StringMax256Schema,
      Type.Any({ description: 'Name of the provider.' }),
    ]),
    ServiceName: Type.Intersect([
      StringMax256Schema,
      Type.Any({ description: 'Name of the service.' }),
    ]),
  },
  {
    ref: 'MultiplexProgramServiceDescriptor',
    description: 'Transport stream service descriptor configuration for the Multiplex program.',
  },
)

export type MultiplexProgramServiceDescriptor = Static<
  typeof MultiplexProgramServiceDescriptorSchema
>

export const IntegerMin100000Max100000000Schema = Type.Integer({
  ref: '__integerMin100000Max100000000',
  minimum: 100000,
  maximum: 100000000,
  description: 'Placeholder documentation for __integerMin100000Max100000000',
})

export type IntegerMin100000Max100000000 = Static<typeof IntegerMin100000Max100000000Schema>

export const IntegerMinNegative5Max5Schema = Type.Integer({
  ref: '__integerMinNegative5Max5',
  minimum: -5,
  maximum: 5,
  description: 'Placeholder documentation for __integerMinNegative5Max5',
})

export type IntegerMinNegative5Max5 = Static<typeof IntegerMinNegative5Max5Schema>

export const MultiplexStatmuxVideoSettingsSchema = Type.Object(
  {
    MaximumBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin100000Max100000000Schema,
        Type.Any({ description: 'Maximum statmux bitrate.' }),
      ]),
    ),
    MinimumBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin100000Max100000000Schema,
        Type.Any({ description: 'Minimum statmux bitrate.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        IntegerMinNegative5Max5Schema,
        Type.Any({
          description:
            'The purpose of the priority is to use a combination of the\\nmultiplex rate control algorithm and the QVBR capability of the\\nencoder to prioritize the video quality of some channels in a\\nmultiplex over others.  Channels that have a higher priority will\\nget higher video quality at the expense of the video quality of\\nother channels in the multiplex with lower priority.',
        }),
      ]),
    ),
  },
  { ref: 'MultiplexStatmuxVideoSettings', description: 'Statmux rate control settings' },
)

export type MultiplexStatmuxVideoSettings = Static<typeof MultiplexStatmuxVideoSettingsSchema>

export const MultiplexVideoSettingsSchema = Type.Object(
  {
    ConstantBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin100000Max100000000Schema,
        Type.Any({
          description:
            'The constant bitrate configuration for the video encode.\nWhen this field is defined, StatmuxSettings must be undefined.',
        }),
      ]),
    ),
    StatmuxSettings: Type.Optional(
      Type.Intersect([
        MultiplexStatmuxVideoSettingsSchema,
        Type.Any({
          description:
            'Statmux rate control settings.\nWhen this field is defined, ConstantBitrate must be undefined.',
        }),
      ]),
    ),
  },
  {
    ref: 'MultiplexVideoSettings',
    description: 'The video configuration for each program in a multiplex.',
  },
)

export type MultiplexVideoSettings = Static<typeof MultiplexVideoSettingsSchema>

export const MultiplexProgramSettingsSchema = Type.Object(
  {
    PreferredChannelPipeline: Type.Optional(
      Type.Intersect([
        PreferredChannelPipelineSchema,
        Type.Any({
          description: 'Indicates which pipeline is preferred by the multiplex for program ingest.',
        }),
      ]),
    ),
    ProgramNumber: Type.Intersect([
      IntegerMin0Max65535Schema,
      Type.Any({ description: 'Unique program number.' }),
    ]),
    ServiceDescriptor: Type.Optional(
      Type.Intersect([
        MultiplexProgramServiceDescriptorSchema,
        Type.Any({
          description:
            'Transport stream service descriptor configuration for the Multiplex program.',
        }),
      ]),
    ),
    VideoSettings: Type.Optional(
      Type.Intersect([
        MultiplexVideoSettingsSchema,
        Type.Any({ description: 'Program video settings configuration.' }),
      ]),
    ),
  },
  { ref: 'MultiplexProgramSettings', description: 'Multiplex Program settings configuration.' },
)

export type MultiplexProgramSettings = Static<typeof MultiplexProgramSettingsSchema>

export const ListOfIntegerSchema = Type.Array(IntegerSchema, {
  ref: '__listOf__integer',
  description: 'Placeholder documentation for __listOf__integer',
})

export type ListOfInteger = Static<typeof ListOfIntegerSchema>

export const MultiplexProgramPacketIdentifiersMapSchema = Type.Object(
  {
    AudioPids: Type.Optional(Type.Intersect([ListOfIntegerSchema, Type.Any()])),
    DvbSubPids: Type.Optional(Type.Intersect([ListOfIntegerSchema, Type.Any()])),
    DvbTeletextPid: Type.Optional(Type.Intersect([IntegerSchema, Type.Any()])),
    EtvPlatformPid: Type.Optional(Type.Intersect([IntegerSchema, Type.Any()])),
    EtvSignalPid: Type.Optional(Type.Intersect([IntegerSchema, Type.Any()])),
    KlvDataPids: Type.Optional(Type.Intersect([ListOfIntegerSchema, Type.Any()])),
    PcrPid: Type.Optional(Type.Intersect([IntegerSchema, Type.Any()])),
    PmtPid: Type.Optional(Type.Intersect([IntegerSchema, Type.Any()])),
    PrivateMetadataPid: Type.Optional(Type.Intersect([IntegerSchema, Type.Any()])),
    Scte27Pids: Type.Optional(Type.Intersect([ListOfIntegerSchema, Type.Any()])),
    Scte35Pid: Type.Optional(Type.Intersect([IntegerSchema, Type.Any()])),
    TimedMetadataPid: Type.Optional(Type.Intersect([IntegerSchema, Type.Any()])),
    VideoPid: Type.Optional(Type.Intersect([IntegerSchema, Type.Any()])),
  },
  {
    ref: 'MultiplexProgramPacketIdentifiersMap',
    description: 'Packet identifiers map for a given Multiplex program.',
  },
)

export type MultiplexProgramPacketIdentifiersMap = Static<
  typeof MultiplexProgramPacketIdentifiersMapSchema
>

export const MultiplexProgramPipelineDetailSchema = Type.Object(
  {
    ActiveChannelPipeline: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Identifies the channel pipeline that is currently active for the pipeline (identified by PipelineId) in the multiplex.',
        }),
      ]),
    ),
    PipelineId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies a specific pipeline in the multiplex.' }),
      ]),
    ),
  },
  {
    ref: 'MultiplexProgramPipelineDetail',
    description: 'The current source for one of the pipelines in the multiplex.',
  },
)

export type MultiplexProgramPipelineDetail = Static<typeof MultiplexProgramPipelineDetailSchema>

export const ListOfMultiplexProgramPipelineDetailSchema = Type.Array(
  MultiplexProgramPipelineDetailSchema,
  {
    ref: '__listOfMultiplexProgramPipelineDetail',
    description: 'Placeholder documentation for __listOfMultiplexProgramPipelineDetail',
  },
)

export type ListOfMultiplexProgramPipelineDetail = Static<
  typeof ListOfMultiplexProgramPipelineDetailSchema
>

export const MultiplexProgramSchema = Type.Object(
  {
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The MediaLive channel associated with the program.' }),
      ]),
    ),
    MultiplexProgramSettings: Type.Optional(
      Type.Intersect([
        MultiplexProgramSettingsSchema,
        Type.Any({ description: 'The settings for this multiplex program.' }),
      ]),
    ),
    PacketIdentifiersMap: Type.Optional(
      Type.Intersect([
        MultiplexProgramPacketIdentifiersMapSchema,
        Type.Any({ description: 'The packet identifier map for this multiplex program.' }),
      ]),
    ),
    PipelineDetails: Type.Optional(
      Type.Intersect([
        ListOfMultiplexProgramPipelineDetailSchema,
        Type.Any({
          description:
            'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
        }),
      ]),
    ),
    ProgramName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the multiplex program.' }),
      ]),
    ),
  },
  { ref: 'MultiplexProgram', description: 'The multiplex program object.' },
)

export type MultiplexProgram = Static<typeof MultiplexProgramSchema>

export const CreateMultiplexProgramResponseSchema = Type.Object(
  {
    MultiplexProgram: Type.Optional(
      Type.Intersect([
        MultiplexProgramSchema,
        Type.Any({ description: 'The newly created multiplex program.' }),
      ]),
    ),
  },
  {
    ref: 'CreateMultiplexProgramResponse',
    description: 'Placeholder documentation for CreateMultiplexProgramResponse',
  },
)

export type CreateMultiplexProgramResponse = Static<typeof CreateMultiplexProgramResponseSchema>

export const CreatePartnerInputResponseSchema = Type.Object(
  { Input: Type.Optional(Type.Intersect([InputSchema, Type.Any()])) },
  {
    ref: 'CreatePartnerInputResponse',
    description: 'Placeholder documentation for CreatePartnerInputResponse',
  },
)

export type CreatePartnerInputResponse = Static<typeof CreatePartnerInputResponseSchema>

export const DeleteChannelResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the channel.' })]),
    ),
    CdiInputSpecification: Type.Optional(
      Type.Intersect([
        CdiInputSpecificationSchema,
        Type.Any({ description: 'Specification of CDI inputs for this channel' }),
      ]),
    ),
    ChannelClass: Type.Optional(
      Type.Intersect([
        ChannelClassSchema,
        Type.Any({
          description:
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfOutputDestinationSchema,
        Type.Any({
          description:
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
        }),
      ]),
    ),
    EgressEndpoints: Type.Optional(
      Type.Intersect([
        ListOfChannelEgressEndpointSchema,
        Type.Any({ description: 'The endpoints where outgoing connections initiate from' }),
      ]),
    ),
    EncoderSettings: Type.Optional(Type.Intersect([EncoderSettingsSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the channel.' })]),
    ),
    InputAttachments: Type.Optional(
      Type.Intersect([
        ListOfInputAttachmentSchema,
        Type.Any({ description: 'List of input attachments for channel.' }),
      ]),
    ),
    InputSpecification: Type.Optional(
      Type.Intersect([
        InputSpecificationSchema,
        Type.Any({ description: 'Specification of network and file inputs for this channel' }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({ description: 'The log level being written to CloudWatch Logs.' }),
      ]),
    ),
    Maintenance: Type.Optional(
      Type.Intersect([
        MaintenanceStatusSchema,
        Type.Any({ description: 'Maintenance settings for this channel.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the channel. (user-mutable)' }),
      ]),
    ),
    PipelineDetails: Type.Optional(
      Type.Intersect([
        ListOfPipelineDetailSchema,
        Type.Any({ description: 'Runtime details for the pipelines of a running channel.' }),
      ]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
        }),
      ]),
    ),
    State: Type.Optional(Type.Intersect([ChannelStateSchema, Type.Any()])),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        VpcOutputSettingsDescriptionSchema,
        Type.Any({ description: 'Settings for VPC output' }),
      ]),
    ),
  },
  {
    ref: 'DeleteChannelResponse',
    description: 'Placeholder documentation for DeleteChannelResponse',
  },
)

export type DeleteChannelResponse = Static<typeof DeleteChannelResponseSchema>

export const DeleteInputResponseSchema = Type.Object(
  {},
  { ref: 'DeleteInputResponse', description: 'Placeholder documentation for DeleteInputResponse' },
)

export type DeleteInputResponse = Static<typeof DeleteInputResponseSchema>

export const DeleteInputSecurityGroupResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteInputSecurityGroupResponse',
    description: 'Placeholder documentation for DeleteInputSecurityGroupResponse',
  },
)

export type DeleteInputSecurityGroupResponse = Static<typeof DeleteInputSecurityGroupResponseSchema>

export const DeleteMultiplexResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the multiplex.' })]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of availability zones for the multiplex.' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfMultiplexOutputDestinationSchema,
        Type.Any({ description: 'A list of the multiplex output destinations.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the multiplex.' })]),
    ),
    MultiplexSettings: Type.Optional(
      Type.Intersect([
        MultiplexSettingsSchema,
        Type.Any({ description: 'Configuration for a multiplex event.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the multiplex.' })]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    ProgramCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of programs in the multiplex.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        MultiplexStateSchema,
        Type.Any({ description: 'The current state of the multiplex.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  {
    ref: 'DeleteMultiplexResponse',
    description: 'Placeholder documentation for DeleteMultiplexResponse',
  },
)

export type DeleteMultiplexResponse = Static<typeof DeleteMultiplexResponseSchema>

export const DeleteMultiplexProgramResponseSchema = Type.Object(
  {
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The MediaLive channel associated with the program.' }),
      ]),
    ),
    MultiplexProgramSettings: Type.Optional(
      Type.Intersect([
        MultiplexProgramSettingsSchema,
        Type.Any({ description: 'The settings for this multiplex program.' }),
      ]),
    ),
    PacketIdentifiersMap: Type.Optional(
      Type.Intersect([
        MultiplexProgramPacketIdentifiersMapSchema,
        Type.Any({ description: 'The packet identifier map for this multiplex program.' }),
      ]),
    ),
    PipelineDetails: Type.Optional(
      Type.Intersect([
        ListOfMultiplexProgramPipelineDetailSchema,
        Type.Any({
          description:
            'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
        }),
      ]),
    ),
    ProgramName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the multiplex program.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteMultiplexProgramResponse',
    description: 'Placeholder documentation for DeleteMultiplexProgramResponse',
  },
)

export type DeleteMultiplexProgramResponse = Static<typeof DeleteMultiplexProgramResponseSchema>

export const OfferingDurationUnitsSchema = Type.Literal('MONTHS', {
  ref: 'OfferingDurationUnits',
  description: "Units for duration, e.g. 'MONTHS'",
})

export type OfferingDurationUnits = Static<typeof OfferingDurationUnitsSchema>

export const OfferingTypeSchema = Type.Literal('NO_UPFRONT', {
  ref: 'OfferingType',
  description: "Offering type, e.g. 'NO_UPFRONT'",
})

export type OfferingType = Static<typeof OfferingTypeSchema>

export const ReservationAutomaticRenewalSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED'), Type.Literal('UNAVAILABLE')],
  { ref: 'ReservationAutomaticRenewal', description: 'Automatic Renewal Status for Reservation' },
)

export type ReservationAutomaticRenewal = Static<typeof ReservationAutomaticRenewalSchema>

export const RenewalSettingsSchema = Type.Object(
  {
    AutomaticRenewal: Type.Optional(
      Type.Intersect([
        ReservationAutomaticRenewalSchema,
        Type.Any({ description: 'Automatic renewal status for the reservation' }),
      ]),
    ),
    RenewalCount: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({ description: 'Count for the reservation renewal' }),
      ]),
    ),
  },
  { ref: 'RenewalSettings', description: 'The Renewal settings for Reservations' },
)

export type RenewalSettings = Static<typeof RenewalSettingsSchema>

export const ReservationCodecSchema = Type.Union(
  [
    Type.Literal('MPEG2'),
    Type.Literal('AVC'),
    Type.Literal('HEVC'),
    Type.Literal('AUDIO'),
    Type.Literal('LINK'),
  ],
  { ref: 'ReservationCodec', description: "Codec, 'MPEG2', 'AVC', 'HEVC', or 'AUDIO'" },
)

export type ReservationCodec = Static<typeof ReservationCodecSchema>

export const ReservationMaximumBitrateSchema = Type.Union(
  [Type.Literal('MAX_10_MBPS'), Type.Literal('MAX_20_MBPS'), Type.Literal('MAX_50_MBPS')],
  { ref: 'ReservationMaximumBitrate', description: 'Maximum bitrate in megabits per second' },
)

export type ReservationMaximumBitrate = Static<typeof ReservationMaximumBitrateSchema>

export const ReservationMaximumFramerateSchema = Type.Union(
  [Type.Literal('MAX_30_FPS'), Type.Literal('MAX_60_FPS')],
  {
    ref: 'ReservationMaximumFramerate',
    description: 'Maximum framerate in frames per second (Outputs only)',
  },
)

export type ReservationMaximumFramerate = Static<typeof ReservationMaximumFramerateSchema>

export const ReservationResolutionSchema = Type.Union(
  [Type.Literal('SD'), Type.Literal('HD'), Type.Literal('FHD'), Type.Literal('UHD')],
  {
    ref: 'ReservationResolution',
    description:
      'Resolution based on lines of vertical resolution; SD is less than 720 lines, HD is 720 to 1080 lines, FHD is 1080 lines, UHD is greater than 1080 lines\n',
  },
)

export type ReservationResolution = Static<typeof ReservationResolutionSchema>

export const ReservationResourceTypeSchema = Type.Union(
  [
    Type.Literal('INPUT'),
    Type.Literal('OUTPUT'),
    Type.Literal('MULTIPLEX'),
    Type.Literal('CHANNEL'),
  ],
  {
    ref: 'ReservationResourceType',
    description: "Resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'",
  },
)

export type ReservationResourceType = Static<typeof ReservationResourceTypeSchema>

export const ReservationSpecialFeatureSchema = Type.Union(
  [
    Type.Literal('ADVANCED_AUDIO'),
    Type.Literal('AUDIO_NORMALIZATION'),
    Type.Literal('MGHD'),
    Type.Literal('MGUHD'),
  ],
  {
    ref: 'ReservationSpecialFeature',
    description: "Special features, 'ADVANCED_AUDIO' 'AUDIO_NORMALIZATION' 'MGHD' or 'MGUHD'",
  },
)

export type ReservationSpecialFeature = Static<typeof ReservationSpecialFeatureSchema>

export const ReservationVideoQualitySchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('ENHANCED'), Type.Literal('PREMIUM')],
  { ref: 'ReservationVideoQuality', description: "Video quality, e.g. 'STANDARD' (Outputs only)" },
)

export type ReservationVideoQuality = Static<typeof ReservationVideoQualitySchema>

export const ReservationResourceSpecificationSchema = Type.Object(
  {
    ChannelClass: Type.Optional(
      Type.Intersect([
        ChannelClassSchema,
        Type.Any({ description: "Channel class, e.g. 'STANDARD'" }),
      ]),
    ),
    Codec: Type.Optional(
      Type.Intersect([ReservationCodecSchema, Type.Any({ description: "Codec, e.g. 'AVC'" })]),
    ),
    MaximumBitrate: Type.Optional(
      Type.Intersect([
        ReservationMaximumBitrateSchema,
        Type.Any({ description: "Maximum bitrate, e.g. 'MAX_20_MBPS'" }),
      ]),
    ),
    MaximumFramerate: Type.Optional(
      Type.Intersect([
        ReservationMaximumFramerateSchema,
        Type.Any({ description: "Maximum framerate, e.g. 'MAX_30_FPS' (Outputs only)" }),
      ]),
    ),
    Resolution: Type.Optional(
      Type.Intersect([
        ReservationResolutionSchema,
        Type.Any({ description: "Resolution, e.g. 'HD'" }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ReservationResourceTypeSchema,
        Type.Any({ description: "Resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'" }),
      ]),
    ),
    SpecialFeature: Type.Optional(
      Type.Intersect([
        ReservationSpecialFeatureSchema,
        Type.Any({ description: "Special feature, e.g. 'AUDIO_NORMALIZATION' (Channels only)" }),
      ]),
    ),
    VideoQuality: Type.Optional(
      Type.Intersect([
        ReservationVideoQualitySchema,
        Type.Any({ description: "Video quality, e.g. 'STANDARD' (Outputs only)" }),
      ]),
    ),
  },
  {
    ref: 'ReservationResourceSpecification',
    description: 'Resource configuration (codec, resolution, bitrate, ...)',
  },
)

export type ReservationResourceSpecification = Static<typeof ReservationResourceSpecificationSchema>

export const ReservationStateSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('EXPIRED'),
    Type.Literal('CANCELED'),
    Type.Literal('DELETED'),
  ],
  { ref: 'ReservationState', description: 'Current reservation state' },
)

export type ReservationState = Static<typeof ReservationStateSchema>

export const DeleteReservationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
        }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Number of reserved resources' })]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: "Lease duration, e.g. '12'" })]),
    ),
    DurationUnits: Type.Optional(
      Type.Intersect([
        OfferingDurationUnitsSchema,
        Type.Any({ description: "Units for duration, e.g. 'MONTHS'" }),
      ]),
    ),
    End: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
        }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'User specified reservation name' })]),
    ),
    OfferingDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
        }),
      ]),
    ),
    OfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Unique offering ID, e.g. '87654321'" }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([
        OfferingTypeSchema,
        Type.Any({ description: "Offering type, e.g. 'NO_UPFRONT'" }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "AWS region, e.g. 'us-west-2'" })]),
    ),
    RenewalSettings: Type.Optional(
      Type.Intersect([
        RenewalSettingsSchema,
        Type.Any({ description: 'Renewal settings for the reservation' }),
      ]),
    ),
    ReservationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Unique reservation ID, e.g. '1234567'" }),
      ]),
    ),
    ResourceSpecification: Type.Optional(
      Type.Intersect([
        ReservationResourceSpecificationSchema,
        Type.Any({ description: 'Resource configuration details' }),
      ]),
    ),
    Start: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ReservationStateSchema,
        Type.Any({ description: "Current state of reservation, e.g. 'ACTIVE'" }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs' })]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: "Recurring usage charge for each reserved resource, e.g. '157.0'",
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteReservationResponse',
    description: 'Placeholder documentation for DeleteReservationResponse',
  },
)

export type DeleteReservationResponse = Static<typeof DeleteReservationResponseSchema>

export const DeleteScheduleResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteScheduleResponse',
    description: 'Placeholder documentation for DeleteScheduleResponse',
  },
)

export type DeleteScheduleResponse = Static<typeof DeleteScheduleResponseSchema>

export const DescribeChannelResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the channel.' })]),
    ),
    CdiInputSpecification: Type.Optional(
      Type.Intersect([
        CdiInputSpecificationSchema,
        Type.Any({ description: 'Specification of CDI inputs for this channel' }),
      ]),
    ),
    ChannelClass: Type.Optional(
      Type.Intersect([
        ChannelClassSchema,
        Type.Any({
          description:
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfOutputDestinationSchema,
        Type.Any({
          description:
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
        }),
      ]),
    ),
    EgressEndpoints: Type.Optional(
      Type.Intersect([
        ListOfChannelEgressEndpointSchema,
        Type.Any({ description: 'The endpoints where outgoing connections initiate from' }),
      ]),
    ),
    EncoderSettings: Type.Optional(Type.Intersect([EncoderSettingsSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the channel.' })]),
    ),
    InputAttachments: Type.Optional(
      Type.Intersect([
        ListOfInputAttachmentSchema,
        Type.Any({ description: 'List of input attachments for channel.' }),
      ]),
    ),
    InputSpecification: Type.Optional(
      Type.Intersect([
        InputSpecificationSchema,
        Type.Any({ description: 'Specification of network and file inputs for this channel' }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({ description: 'The log level being written to CloudWatch Logs.' }),
      ]),
    ),
    Maintenance: Type.Optional(
      Type.Intersect([
        MaintenanceStatusSchema,
        Type.Any({ description: 'Maintenance settings for this channel.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the channel. (user-mutable)' }),
      ]),
    ),
    PipelineDetails: Type.Optional(
      Type.Intersect([
        ListOfPipelineDetailSchema,
        Type.Any({ description: 'Runtime details for the pipelines of a running channel.' }),
      ]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
        }),
      ]),
    ),
    State: Type.Optional(Type.Intersect([ChannelStateSchema, Type.Any()])),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        VpcOutputSettingsDescriptionSchema,
        Type.Any({ description: 'Settings for VPC output' }),
      ]),
    ),
  },
  {
    ref: 'DescribeChannelResponse',
    description: 'Placeholder documentation for DescribeChannelResponse',
  },
)

export type DescribeChannelResponse = Static<typeof DescribeChannelResponseSchema>

export const DescribeInputResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Unique ARN of the input (generated, immutable).' }),
      ]),
    ),
    AttachedChannels: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of channel IDs that that input is attached to (currently an input can only be attached to one channel).',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfInputDestinationSchema,
        Type.Any({ description: 'A list of the destinations of the input (PUSH-type).' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The generated ID of the input (unique for user account, immutable).',
        }),
      ]),
    ),
    InputClass: Type.Optional(
      Type.Intersect([
        InputClassSchema,
        Type.Any({
          description:
            'STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also STANDARD, both sources will be ingested. If the channel is SINGLE_PIPELINE, only the first source will be ingested; the second source will always be ignored, even if the first source fails.\nSINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is also  SINGLE_PIPELINE, this value is valid. If the ChannelClass is STANDARD, this value is not valid because the channel requires two sources in the input.\n',
        }),
      ]),
    ),
    InputDevices: Type.Optional(
      Type.Intersect([
        ListOfInputDeviceSettingsSchema,
        Type.Any({ description: 'Settings for the input devices.' }),
      ]),
    ),
    InputPartnerIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of IDs for all Inputs which are partners of this one.' }),
      ]),
    ),
    InputSourceType: Type.Optional(
      Type.Intersect([
        InputSourceTypeSchema,
        Type.Any({
          description:
            "Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically changes\nduring input switch actions. Presently, this functionality only works with MP4_FILE and TS_FILE inputs.\n",
        }),
      ]),
    ),
    MediaConnectFlows: Type.Optional(
      Type.Intersect([
        ListOfMediaConnectFlowSchema,
        Type.Any({ description: 'A list of MediaConnect Flows for this input.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user-assigned name (This is a mutable value).' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'A list of IDs for all the Input Security Groups attached to the input.',
        }),
      ]),
    ),
    Sources: Type.Optional(
      Type.Intersect([
        ListOfInputSourceSchema,
        Type.Any({ description: 'A list of the sources of the input (PULL-type).' }),
      ]),
    ),
    State: Type.Optional(Type.Intersect([InputStateSchema, Type.Any()])),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    Type: Type.Optional(Type.Intersect([InputTypeSchema, Type.Any()])),
  },
  {
    ref: 'DescribeInputResponse',
    description: 'Placeholder documentation for DescribeInputResponse',
  },
)

export type DescribeInputResponse = Static<typeof DescribeInputResponseSchema>

export const InputDeviceConnectionStateSchema = Type.Union(
  [Type.Literal('DISCONNECTED'), Type.Literal('CONNECTED')],
  {
    ref: 'InputDeviceConnectionState',
    description: 'The state of the connection between the input device and AWS.',
  },
)

export type InputDeviceConnectionState = Static<typeof InputDeviceConnectionStateSchema>

export const DeviceSettingsSyncStateSchema = Type.Union(
  [Type.Literal('SYNCED'), Type.Literal('SYNCING')],
  {
    ref: 'DeviceSettingsSyncState',
    description:
      'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
  },
)

export type DeviceSettingsSyncState = Static<typeof DeviceSettingsSyncStateSchema>

export const DeviceUpdateStatusSchema = Type.Union(
  [Type.Literal('UP_TO_DATE'), Type.Literal('NOT_UP_TO_DATE'), Type.Literal('UPDATING')],
  { ref: 'DeviceUpdateStatus', description: 'The status of software on the input device.' },
)

export type DeviceUpdateStatus = Static<typeof DeviceUpdateStatusSchema>

export const InputDeviceActiveInputSchema = Type.Union(
  [Type.Literal('HDMI'), Type.Literal('SDI')],
  {
    ref: 'InputDeviceActiveInput',
    description: 'The source at the input device that is currently active.',
  },
)

export type InputDeviceActiveInput = Static<typeof InputDeviceActiveInputSchema>

export const InputDeviceConfiguredInputSchema = Type.Union(
  [Type.Literal('AUTO'), Type.Literal('HDMI'), Type.Literal('SDI')],
  {
    ref: 'InputDeviceConfiguredInput',
    description: 'The source to activate (use) from the input device.',
  },
)

export type InputDeviceConfiguredInput = Static<typeof InputDeviceConfiguredInputSchema>

export const InputDeviceStateSchema = Type.Union(
  [Type.Literal('IDLE'), Type.Literal('STREAMING')],
  { ref: 'InputDeviceState', description: 'The state of the input device.' },
)

export type InputDeviceState = Static<typeof InputDeviceStateSchema>

export const InputDeviceScanTypeSchema = Type.Union(
  [Type.Literal('INTERLACED'), Type.Literal('PROGRESSIVE')],
  { ref: 'InputDeviceScanType', description: 'The scan type of the video source.' },
)

export type InputDeviceScanType = Static<typeof InputDeviceScanTypeSchema>

export const InputDeviceHdSettingsSchema = Type.Object(
  {
    ActiveInput: Type.Optional(
      Type.Intersect([
        InputDeviceActiveInputSchema,
        Type.Any({
          description:
            'If you specified Auto as the configured input, specifies which of the sources is currently active (SDI or HDMI).',
        }),
      ]),
    ),
    ConfiguredInput: Type.Optional(
      Type.Intersect([
        InputDeviceConfiguredInputSchema,
        Type.Any({
          description:
            'The source at the input device that is currently active. You can specify this source.',
        }),
      ]),
    ),
    DeviceState: Type.Optional(
      Type.Intersect([
        InputDeviceStateSchema,
        Type.Any({ description: 'The state of the input device.' }),
      ]),
    ),
    Framerate: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The frame rate of the video source.' }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The height of the video source, in pixels.' }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The current maximum bitrate for ingesting this source, in bits per second. You can specify this maximum.',
        }),
      ]),
    ),
    ScanType: Type.Optional(
      Type.Intersect([
        InputDeviceScanTypeSchema,
        Type.Any({ description: 'The scan type of the video source.' }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The width of the video source, in pixels.' }),
      ]),
    ),
    LatencyMs: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The Link device's buffer size (latency) in milliseconds (ms). You can specify this value.",
        }),
      ]),
    ),
  },
  {
    ref: 'InputDeviceHdSettings',
    description:
      'Settings that describe the active source from the input device, and the video characteristics of that source.',
  },
)

export type InputDeviceHdSettings = Static<typeof InputDeviceHdSettingsSchema>

export const InputDeviceIpSchemeSchema = Type.Union(
  [Type.Literal('STATIC'), Type.Literal('DHCP')],
  {
    ref: 'InputDeviceIpScheme',
    description:
      'Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic IP address assignment (DHCP) or a static IP address.',
  },
)

export type InputDeviceIpScheme = Static<typeof InputDeviceIpSchemeSchema>

export const InputDeviceNetworkSettingsSchema = Type.Object(
  {
    DnsAddresses: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'The DNS addresses of the input device.' }),
      ]),
    ),
    Gateway: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The network gateway IP address.' })]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IP address of the input device.' }),
      ]),
    ),
    IpScheme: Type.Optional(
      Type.Intersect([
        InputDeviceIpSchemeSchema,
        Type.Any({
          description:
            'Specifies whether the input device has been configured (outside of MediaLive) to use a dynamic IP address assignment (DHCP) or a static IP address.',
        }),
      ]),
    ),
    SubnetMask: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The subnet mask of the input device.' }),
      ]),
    ),
  },
  { ref: 'InputDeviceNetworkSettings', description: 'The network settings for the input device.' },
)

export type InputDeviceNetworkSettings = Static<typeof InputDeviceNetworkSettingsSchema>

export const InputDeviceTypeSchema = Type.Union([Type.Literal('HD'), Type.Literal('UHD')], {
  ref: 'InputDeviceType',
  description:
    'The type of the input device. For an AWS Elemental Link device that outputs resolutions up to 1080, choose "HD".',
})

export type InputDeviceType = Static<typeof InputDeviceTypeSchema>

export const InputDeviceUhdSettingsSchema = Type.Object(
  {
    ActiveInput: Type.Optional(
      Type.Intersect([
        InputDeviceActiveInputSchema,
        Type.Any({
          description:
            'If you specified Auto as the configured input, specifies which of the sources is currently active (SDI or HDMI).',
        }),
      ]),
    ),
    ConfiguredInput: Type.Optional(
      Type.Intersect([
        InputDeviceConfiguredInputSchema,
        Type.Any({
          description:
            'The source at the input device that is currently active. You can specify this source.',
        }),
      ]),
    ),
    DeviceState: Type.Optional(
      Type.Intersect([
        InputDeviceStateSchema,
        Type.Any({ description: 'The state of the input device.' }),
      ]),
    ),
    Framerate: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The frame rate of the video source.' }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The height of the video source, in pixels.' }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The current maximum bitrate for ingesting this source, in bits per second. You can specify this maximum.',
        }),
      ]),
    ),
    ScanType: Type.Optional(
      Type.Intersect([
        InputDeviceScanTypeSchema,
        Type.Any({ description: 'The scan type of the video source.' }),
      ]),
    ),
    Width: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The width of the video source, in pixels.' }),
      ]),
    ),
    LatencyMs: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The Link device's buffer size (latency) in milliseconds (ms). You can specify this value.",
        }),
      ]),
    ),
  },
  {
    ref: 'InputDeviceUhdSettings',
    description:
      'Settings that describe the active source from the input device, and the video characteristics of that source.',
  },
)

export type InputDeviceUhdSettings = Static<typeof InputDeviceUhdSettingsSchema>

export const DescribeInputDeviceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ARN of the input device.' }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        InputDeviceConnectionStateSchema,
        Type.Any({ description: 'The state of the connection between the input device and AWS.' }),
      ]),
    ),
    DeviceSettingsSyncState: Type.Optional(
      Type.Intersect([
        DeviceSettingsSyncStateSchema,
        Type.Any({
          description:
            'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
        }),
      ]),
    ),
    DeviceUpdateStatus: Type.Optional(
      Type.Intersect([
        DeviceUpdateStatusSchema,
        Type.Any({ description: 'The status of software on the input device.' }),
      ]),
    ),
    HdDeviceSettings: Type.Optional(
      Type.Intersect([
        InputDeviceHdSettingsSchema,
        Type.Any({ description: 'Settings that describe an input device that is type HD.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of the input device.' }),
      ]),
    ),
    MacAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The network MAC address of the input device.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A name that you specify for the input device.' }),
      ]),
    ),
    NetworkSettings: Type.Optional(
      Type.Intersect([
        InputDeviceNetworkSettingsSchema,
        Type.Any({ description: 'The network settings for the input device.' }),
      ]),
    ),
    SerialNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique serial number of the input device.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        InputDeviceTypeSchema,
        Type.Any({ description: 'The type of the input device.' }),
      ]),
    ),
    UhdDeviceSettings: Type.Optional(
      Type.Intersect([
        InputDeviceUhdSettingsSchema,
        Type.Any({ description: 'Settings that describe an input device that is type UHD.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  {
    ref: 'DescribeInputDeviceResponse',
    description: 'Placeholder documentation for DescribeInputDeviceResponse',
  },
)

export type DescribeInputDeviceResponse = Static<typeof DescribeInputDeviceResponseSchema>

export const InputDeviceThumbnailSchema = Type.String({
  ref: 'InputDeviceThumbnail',
  description:
    'The binary data for the thumbnail that the Link device has most recently sent to MediaLive.',
})

export type InputDeviceThumbnail = Static<typeof InputDeviceThumbnailSchema>

export const DescribeInputDeviceThumbnailResponseSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([
        InputDeviceThumbnailSchema,
        Type.Any({
          description:
            'The binary data for the thumbnail that the Link device has most recently sent to MediaLive.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeInputDeviceThumbnailResponse',
    description: 'Placeholder documentation for DescribeInputDeviceThumbnailResponse',
  },
)

export type DescribeInputDeviceThumbnailResponse = Static<
  typeof DescribeInputDeviceThumbnailResponseSchema
>

export const DescribeInputSecurityGroupResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Unique ARN of Input Security Group' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Id of the Input Security Group' }),
      ]),
    ),
    Inputs: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'The list of inputs currently using this Input Security Group.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        InputSecurityGroupStateSchema,
        Type.Any({ description: 'The current state of the Input Security Group.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    WhitelistRules: Type.Optional(
      Type.Intersect([
        ListOfInputWhitelistRuleSchema,
        Type.Any({ description: 'Whitelist rules and their sync status' }),
      ]),
    ),
  },
  {
    ref: 'DescribeInputSecurityGroupResponse',
    description: 'Placeholder documentation for DescribeInputSecurityGroupResponse',
  },
)

export type DescribeInputSecurityGroupResponse = Static<
  typeof DescribeInputSecurityGroupResponseSchema
>

export const DescribeMultiplexResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the multiplex.' })]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of availability zones for the multiplex.' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfMultiplexOutputDestinationSchema,
        Type.Any({ description: 'A list of the multiplex output destinations.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the multiplex.' })]),
    ),
    MultiplexSettings: Type.Optional(
      Type.Intersect([
        MultiplexSettingsSchema,
        Type.Any({ description: 'Configuration for a multiplex event.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the multiplex.' })]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    ProgramCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of programs in the multiplex.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        MultiplexStateSchema,
        Type.Any({ description: 'The current state of the multiplex.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  {
    ref: 'DescribeMultiplexResponse',
    description: 'Placeholder documentation for DescribeMultiplexResponse',
  },
)

export type DescribeMultiplexResponse = Static<typeof DescribeMultiplexResponseSchema>

export const DescribeMultiplexProgramResponseSchema = Type.Object(
  {
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The MediaLive channel associated with the program.' }),
      ]),
    ),
    MultiplexProgramSettings: Type.Optional(
      Type.Intersect([
        MultiplexProgramSettingsSchema,
        Type.Any({ description: 'The settings for this multiplex program.' }),
      ]),
    ),
    PacketIdentifiersMap: Type.Optional(
      Type.Intersect([
        MultiplexProgramPacketIdentifiersMapSchema,
        Type.Any({ description: 'The packet identifier map for this multiplex program.' }),
      ]),
    ),
    PipelineDetails: Type.Optional(
      Type.Intersect([
        ListOfMultiplexProgramPipelineDetailSchema,
        Type.Any({
          description:
            'Contains information about the current sources for the specified program in the specified multiplex. Keep in mind that each multiplex pipeline connects to both pipelines in a given source channel (the channel identified by the program). But only one of those channel pipelines is ever active at one time.',
        }),
      ]),
    ),
    ProgramName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the multiplex program.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeMultiplexProgramResponse',
    description: 'Placeholder documentation for DescribeMultiplexProgramResponse',
  },
)

export type DescribeMultiplexProgramResponse = Static<typeof DescribeMultiplexProgramResponseSchema>

export const DescribeOfferingResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Unique offering ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:offering:87654321'",
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: "Lease duration, e.g. '12'" })]),
    ),
    DurationUnits: Type.Optional(
      Type.Intersect([
        OfferingDurationUnitsSchema,
        Type.Any({ description: "Units for duration, e.g. 'MONTHS'" }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
        }),
      ]),
    ),
    OfferingDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
        }),
      ]),
    ),
    OfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Unique offering ID, e.g. '87654321'" }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([
        OfferingTypeSchema,
        Type.Any({ description: "Offering type, e.g. 'NO_UPFRONT'" }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "AWS region, e.g. 'us-west-2'" })]),
    ),
    ResourceSpecification: Type.Optional(
      Type.Intersect([
        ReservationResourceSpecificationSchema,
        Type.Any({ description: 'Resource configuration details' }),
      ]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: "Recurring usage charge for each reserved resource, e.g. '157.0'",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeOfferingResponse',
    description: 'Placeholder documentation for DescribeOfferingResponse',
  },
)

export type DescribeOfferingResponse = Static<typeof DescribeOfferingResponseSchema>

export const DescribeReservationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
        }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Number of reserved resources' })]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: "Lease duration, e.g. '12'" })]),
    ),
    DurationUnits: Type.Optional(
      Type.Intersect([
        OfferingDurationUnitsSchema,
        Type.Any({ description: "Units for duration, e.g. 'MONTHS'" }),
      ]),
    ),
    End: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
        }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'User specified reservation name' })]),
    ),
    OfferingDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
        }),
      ]),
    ),
    OfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Unique offering ID, e.g. '87654321'" }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([
        OfferingTypeSchema,
        Type.Any({ description: "Offering type, e.g. 'NO_UPFRONT'" }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "AWS region, e.g. 'us-west-2'" })]),
    ),
    RenewalSettings: Type.Optional(
      Type.Intersect([
        RenewalSettingsSchema,
        Type.Any({ description: 'Renewal settings for the reservation' }),
      ]),
    ),
    ReservationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Unique reservation ID, e.g. '1234567'" }),
      ]),
    ),
    ResourceSpecification: Type.Optional(
      Type.Intersect([
        ReservationResourceSpecificationSchema,
        Type.Any({ description: 'Resource configuration details' }),
      ]),
    ),
    Start: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ReservationStateSchema,
        Type.Any({ description: "Current state of reservation, e.g. 'ACTIVE'" }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs' })]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: "Recurring usage charge for each reserved resource, e.g. '157.0'",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeReservationResponse',
    description: 'Placeholder documentation for DescribeReservationResponse',
  },
)

export type DescribeReservationResponse = Static<typeof DescribeReservationResponseSchema>

export const DescribeScheduleResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token; for use in pagination.' }),
      ]),
    ),
    ScheduleActions: Type.Optional(
      Type.Intersect([
        ListOfScheduleActionSchema,
        Type.Any({ description: 'The list of actions in the schedule.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeScheduleResponse',
    description: 'Placeholder documentation for DescribeScheduleResponse',
  },
)

export type DescribeScheduleResponse = Static<typeof DescribeScheduleResponseSchema>

export const ChannelSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the channel.' })]),
    ),
    CdiInputSpecification: Type.Optional(
      Type.Intersect([
        CdiInputSpecificationSchema,
        Type.Any({ description: 'Specification of CDI inputs for this channel' }),
      ]),
    ),
    ChannelClass: Type.Optional(
      Type.Intersect([
        ChannelClassSchema,
        Type.Any({
          description:
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfOutputDestinationSchema,
        Type.Any({
          description:
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
        }),
      ]),
    ),
    EgressEndpoints: Type.Optional(
      Type.Intersect([
        ListOfChannelEgressEndpointSchema,
        Type.Any({ description: 'The endpoints where outgoing connections initiate from' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the channel.' })]),
    ),
    InputAttachments: Type.Optional(
      Type.Intersect([
        ListOfInputAttachmentSchema,
        Type.Any({ description: 'List of input attachments for channel.' }),
      ]),
    ),
    InputSpecification: Type.Optional(
      Type.Intersect([
        InputSpecificationSchema,
        Type.Any({ description: 'Specification of network and file inputs for this channel' }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({ description: 'The log level being written to CloudWatch Logs.' }),
      ]),
    ),
    Maintenance: Type.Optional(
      Type.Intersect([
        MaintenanceStatusSchema,
        Type.Any({ description: 'Maintenance settings for this channel.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the channel. (user-mutable)' }),
      ]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
        }),
      ]),
    ),
    State: Type.Optional(Type.Intersect([ChannelStateSchema, Type.Any()])),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        VpcOutputSettingsDescriptionSchema,
        Type.Any({ description: 'Settings for any VPC outputs.' }),
      ]),
    ),
  },
  { ref: 'ChannelSummary', description: 'Placeholder documentation for ChannelSummary' },
)

export type ChannelSummary = Static<typeof ChannelSummarySchema>

export const ListOfChannelSummarySchema = Type.Array(ChannelSummarySchema, {
  ref: '__listOfChannelSummary',
  description: 'Placeholder documentation for __listOfChannelSummary',
})

export type ListOfChannelSummary = Static<typeof ListOfChannelSummarySchema>

export const ListChannelsResponseSchema = Type.Object(
  {
    Channels: Type.Optional(Type.Intersect([ListOfChannelSummarySchema, Type.Any()])),
    NextToken: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
  },
  {
    ref: 'ListChannelsResponse',
    description: 'Placeholder documentation for ListChannelsResponse',
  },
)

export type ListChannelsResponse = Static<typeof ListChannelsResponseSchema>

export const InputDeviceTransferTypeSchema = Type.Union(
  [Type.Literal('OUTGOING'), Type.Literal('INCOMING')],
  {
    ref: 'InputDeviceTransferType',
    description:
      'The type of device transfer. INCOMING for an input device that is being transferred to you, OUTGOING for an input device that you are transferring to another AWS account.',
  },
)

export type InputDeviceTransferType = Static<typeof InputDeviceTransferTypeSchema>

export const TransferringInputDeviceSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of the input device.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The optional message that the sender has attached to the transfer.',
        }),
      ]),
    ),
    TargetCustomerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The AWS account ID for the recipient of the input device transfer.',
        }),
      ]),
    ),
    TransferType: Type.Optional(
      Type.Intersect([
        InputDeviceTransferTypeSchema,
        Type.Any({ description: 'The type (direction) of the input device transfer.' }),
      ]),
    ),
  },
  {
    ref: 'TransferringInputDeviceSummary',
    description: 'Details about the input device that is being transferred.',
  },
)

export type TransferringInputDeviceSummary = Static<typeof TransferringInputDeviceSummarySchema>

export const ListOfTransferringInputDeviceSummarySchema = Type.Array(
  TransferringInputDeviceSummarySchema,
  {
    ref: '__listOfTransferringInputDeviceSummary',
    description: 'Placeholder documentation for __listOfTransferringInputDeviceSummary',
  },
)

export type ListOfTransferringInputDeviceSummary = Static<
  typeof ListOfTransferringInputDeviceSummarySchema
>

export const ListInputDeviceTransfersResponseSchema = Type.Object(
  {
    InputDeviceTransfers: Type.Optional(
      Type.Intersect([
        ListOfTransferringInputDeviceSummarySchema,
        Type.Any({
          description:
            'The list of devices that you are transferring or are being transferred to you.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A token to get additional list results.' }),
      ]),
    ),
  },
  {
    ref: 'ListInputDeviceTransfersResponse',
    description: 'Placeholder documentation for ListInputDeviceTransfersResponse',
  },
)

export type ListInputDeviceTransfersResponse = Static<typeof ListInputDeviceTransfersResponseSchema>

export const InputDeviceSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ARN of the input device.' }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        InputDeviceConnectionStateSchema,
        Type.Any({ description: 'The state of the connection between the input device and AWS.' }),
      ]),
    ),
    DeviceSettingsSyncState: Type.Optional(
      Type.Intersect([
        DeviceSettingsSyncStateSchema,
        Type.Any({
          description:
            'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
        }),
      ]),
    ),
    DeviceUpdateStatus: Type.Optional(
      Type.Intersect([
        DeviceUpdateStatusSchema,
        Type.Any({ description: 'The status of software on the input device.' }),
      ]),
    ),
    HdDeviceSettings: Type.Optional(
      Type.Intersect([
        InputDeviceHdSettingsSchema,
        Type.Any({ description: 'Settings that describe an input device that is type HD.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of the input device.' }),
      ]),
    ),
    MacAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The network MAC address of the input device.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A name that you specify for the input device.' }),
      ]),
    ),
    NetworkSettings: Type.Optional(
      Type.Intersect([
        InputDeviceNetworkSettingsSchema,
        Type.Any({ description: 'Network settings for the input device.' }),
      ]),
    ),
    SerialNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique serial number of the input device.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        InputDeviceTypeSchema,
        Type.Any({ description: 'The type of the input device.' }),
      ]),
    ),
    UhdDeviceSettings: Type.Optional(
      Type.Intersect([
        InputDeviceUhdSettingsSchema,
        Type.Any({ description: 'Settings that describe an input device that is type UHD.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  { ref: 'InputDeviceSummary', description: 'Details of the input device.' },
)

export type InputDeviceSummary = Static<typeof InputDeviceSummarySchema>

export const ListOfInputDeviceSummarySchema = Type.Array(InputDeviceSummarySchema, {
  ref: '__listOfInputDeviceSummary',
  description: 'Placeholder documentation for __listOfInputDeviceSummary',
})

export type ListOfInputDeviceSummary = Static<typeof ListOfInputDeviceSummarySchema>

export const ListInputDevicesResponseSchema = Type.Object(
  {
    InputDevices: Type.Optional(
      Type.Intersect([
        ListOfInputDeviceSummarySchema,
        Type.Any({ description: 'The list of input devices.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A token to get additional list results.' }),
      ]),
    ),
  },
  {
    ref: 'ListInputDevicesResponse',
    description: 'Placeholder documentation for ListInputDevicesResponse',
  },
)

export type ListInputDevicesResponse = Static<typeof ListInputDevicesResponseSchema>

export const ListOfInputSecurityGroupSchema = Type.Array(InputSecurityGroupSchema, {
  ref: '__listOfInputSecurityGroup',
  description: 'Placeholder documentation for __listOfInputSecurityGroup',
})

export type ListOfInputSecurityGroup = Static<typeof ListOfInputSecurityGroupSchema>

export const ListInputSecurityGroupsResponseSchema = Type.Object(
  {
    InputSecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfInputSecurityGroupSchema,
        Type.Any({ description: 'List of input security groups' }),
      ]),
    ),
    NextToken: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
  },
  {
    ref: 'ListInputSecurityGroupsResponse',
    description: 'Placeholder documentation for ListInputSecurityGroupsResponse',
  },
)

export type ListInputSecurityGroupsResponse = Static<typeof ListInputSecurityGroupsResponseSchema>

export const ListOfInputSchema = Type.Array(InputSchema, {
  ref: '__listOfInput',
  description: 'Placeholder documentation for __listOfInput',
})

export type ListOfInput = Static<typeof ListOfInputSchema>

export const ListInputsResponseSchema = Type.Object(
  {
    Inputs: Type.Optional(Type.Intersect([ListOfInputSchema, Type.Any()])),
    NextToken: Type.Optional(Type.Intersect([StringSchema, Type.Any()])),
  },
  { ref: 'ListInputsResponse', description: 'Placeholder documentation for ListInputsResponse' },
)

export type ListInputsResponse = Static<typeof ListInputsResponseSchema>

export const MultiplexProgramSummarySchema = Type.Object(
  {
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The MediaLive Channel associated with the program.' }),
      ]),
    ),
    ProgramName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the multiplex program.' }),
      ]),
    ),
  },
  {
    ref: 'MultiplexProgramSummary',
    description: 'Placeholder documentation for MultiplexProgramSummary',
  },
)

export type MultiplexProgramSummary = Static<typeof MultiplexProgramSummarySchema>

export const ListOfMultiplexProgramSummarySchema = Type.Array(MultiplexProgramSummarySchema, {
  ref: '__listOfMultiplexProgramSummary',
  description: 'Placeholder documentation for __listOfMultiplexProgramSummary',
})

export type ListOfMultiplexProgramSummary = Static<typeof ListOfMultiplexProgramSummarySchema>

export const ListMultiplexProgramsResponseSchema = Type.Object(
  {
    MultiplexPrograms: Type.Optional(
      Type.Intersect([
        ListOfMultiplexProgramSummarySchema,
        Type.Any({ description: 'List of multiplex programs.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next ListMultiplexProgram request.' }),
      ]),
    ),
  },
  {
    ref: 'ListMultiplexProgramsResponse',
    description: 'Placeholder documentation for ListMultiplexProgramsResponse',
  },
)

export type ListMultiplexProgramsResponse = Static<typeof ListMultiplexProgramsResponseSchema>

export const MultiplexSettingsSummarySchema = Type.Object(
  {
    TransportStreamBitrate: Type.Optional(
      Type.Intersect([
        IntegerMin1000000Max100000000Schema,
        Type.Any({ description: 'Transport stream bit rate.' }),
      ]),
    ),
  },
  {
    ref: 'MultiplexSettingsSummary',
    description: 'Contains summary configuration for a Multiplex event.',
  },
)

export type MultiplexSettingsSummary = Static<typeof MultiplexSettingsSummarySchema>

export const MultiplexSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the multiplex.' })]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of availability zones for the multiplex.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the multiplex.' })]),
    ),
    MultiplexSettings: Type.Optional(
      Type.Intersect([
        MultiplexSettingsSummarySchema,
        Type.Any({ description: 'Configuration for a multiplex event.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the multiplex.' })]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    ProgramCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of programs in the multiplex.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        MultiplexStateSchema,
        Type.Any({ description: 'The current state of the multiplex.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  { ref: 'MultiplexSummary', description: 'Placeholder documentation for MultiplexSummary' },
)

export type MultiplexSummary = Static<typeof MultiplexSummarySchema>

export const ListOfMultiplexSummarySchema = Type.Array(MultiplexSummarySchema, {
  ref: '__listOfMultiplexSummary',
  description: 'Placeholder documentation for __listOfMultiplexSummary',
})

export type ListOfMultiplexSummary = Static<typeof ListOfMultiplexSummarySchema>

export const ListMultiplexesResponseSchema = Type.Object(
  {
    Multiplexes: Type.Optional(
      Type.Intersect([
        ListOfMultiplexSummarySchema,
        Type.Any({ description: 'List of multiplexes.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next ListMultiplexes request.' }),
      ]),
    ),
  },
  {
    ref: 'ListMultiplexesResponse',
    description: 'Placeholder documentation for ListMultiplexesResponse',
  },
)

export type ListMultiplexesResponse = Static<typeof ListMultiplexesResponseSchema>

export const OfferingSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Unique offering ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:offering:87654321'",
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: "Lease duration, e.g. '12'" })]),
    ),
    DurationUnits: Type.Optional(
      Type.Intersect([
        OfferingDurationUnitsSchema,
        Type.Any({ description: "Units for duration, e.g. 'MONTHS'" }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
        }),
      ]),
    ),
    OfferingDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
        }),
      ]),
    ),
    OfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Unique offering ID, e.g. '87654321'" }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([
        OfferingTypeSchema,
        Type.Any({ description: "Offering type, e.g. 'NO_UPFRONT'" }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "AWS region, e.g. 'us-west-2'" })]),
    ),
    ResourceSpecification: Type.Optional(
      Type.Intersect([
        ReservationResourceSpecificationSchema,
        Type.Any({ description: 'Resource configuration details' }),
      ]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: "Recurring usage charge for each reserved resource, e.g. '157.0'",
        }),
      ]),
    ),
  },
  { ref: 'Offering', description: 'Reserved resources available for purchase' },
)

export type Offering = Static<typeof OfferingSchema>

export const ListOfOfferingSchema = Type.Array(OfferingSchema, {
  ref: '__listOfOffering',
  description: 'Placeholder documentation for __listOfOffering',
})

export type ListOfOffering = Static<typeof ListOfOfferingSchema>

export const ListOfferingsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token to retrieve the next page of results' }),
      ]),
    ),
    Offerings: Type.Optional(
      Type.Intersect([ListOfOfferingSchema, Type.Any({ description: 'List of offerings' })]),
    ),
  },
  {
    ref: 'ListOfferingsResponse',
    description: 'Placeholder documentation for ListOfferingsResponse',
  },
)

export type ListOfferingsResponse = Static<typeof ListOfferingsResponseSchema>

export const ReservationSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567'",
        }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Number of reserved resources' })]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD'",
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: "Lease duration, e.g. '12'" })]),
    ),
    DurationUnits: Type.Optional(
      Type.Intersect([
        OfferingDurationUnitsSchema,
        Type.Any({ description: "Units for duration, e.g. 'MONTHS'" }),
      ]),
    ),
    End: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00'",
        }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'User specified reservation name' })]),
    ),
    OfferingDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West (Oregon)'",
        }),
      ]),
    ),
    OfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Unique offering ID, e.g. '87654321'" }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([
        OfferingTypeSchema,
        Type.Any({ description: "Offering type, e.g. 'NO_UPFRONT'" }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "AWS region, e.g. 'us-west-2'" })]),
    ),
    RenewalSettings: Type.Optional(
      Type.Intersect([
        RenewalSettingsSchema,
        Type.Any({ description: 'Renewal settings for the reservation' }),
      ]),
    ),
    ReservationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Unique reservation ID, e.g. '1234567'" }),
      ]),
    ),
    ResourceSpecification: Type.Optional(
      Type.Intersect([
        ReservationResourceSpecificationSchema,
        Type.Any({ description: 'Resource configuration details' }),
      ]),
    ),
    Start: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00'",
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ReservationStateSchema,
        Type.Any({ description: "Current state of reservation, e.g. 'ACTIVE'" }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs' })]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: "Recurring usage charge for each reserved resource, e.g. '157.0'",
        }),
      ]),
    ),
  },
  { ref: 'Reservation', description: 'Reserved resources available to use' },
)

export type Reservation = Static<typeof ReservationSchema>

export const ListOfReservationSchema = Type.Array(ReservationSchema, {
  ref: '__listOfReservation',
  description: 'Placeholder documentation for __listOfReservation',
})

export type ListOfReservation = Static<typeof ListOfReservationSchema>

export const ListReservationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token to retrieve the next page of results' }),
      ]),
    ),
    Reservations: Type.Optional(
      Type.Intersect([ListOfReservationSchema, Type.Any({ description: 'List of reservations' })]),
    ),
  },
  {
    ref: 'ListReservationsResponse',
    description: 'Placeholder documentation for ListReservationsResponse',
  },
)

export type ListReservationsResponse = Static<typeof ListReservationsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  { Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])) },
  {
    ref: 'ListTagsForResourceResponse',
    description: 'Placeholder documentation for ListTagsForResourceResponse',
  },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PurchaseOfferingResponseSchema = Type.Object(
  { Reservation: Type.Optional(Type.Intersect([ReservationSchema, Type.Any()])) },
  {
    ref: 'PurchaseOfferingResponse',
    description: 'Placeholder documentation for PurchaseOfferingResponse',
  },
)

export type PurchaseOfferingResponse = Static<typeof PurchaseOfferingResponseSchema>

export const RebootInputDeviceResponseSchema = Type.Object(
  {},
  {
    ref: 'RebootInputDeviceResponse',
    description: 'Placeholder documentation for RebootInputDeviceResponse',
  },
)

export type RebootInputDeviceResponse = Static<typeof RebootInputDeviceResponseSchema>

export const RejectInputDeviceTransferResponseSchema = Type.Object(
  {},
  {
    ref: 'RejectInputDeviceTransferResponse',
    description: 'Placeholder documentation for RejectInputDeviceTransferResponse',
  },
)

export type RejectInputDeviceTransferResponse = Static<
  typeof RejectInputDeviceTransferResponseSchema
>

export const StartChannelResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the channel.' })]),
    ),
    CdiInputSpecification: Type.Optional(
      Type.Intersect([
        CdiInputSpecificationSchema,
        Type.Any({ description: 'Specification of CDI inputs for this channel' }),
      ]),
    ),
    ChannelClass: Type.Optional(
      Type.Intersect([
        ChannelClassSchema,
        Type.Any({
          description:
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfOutputDestinationSchema,
        Type.Any({
          description:
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
        }),
      ]),
    ),
    EgressEndpoints: Type.Optional(
      Type.Intersect([
        ListOfChannelEgressEndpointSchema,
        Type.Any({ description: 'The endpoints where outgoing connections initiate from' }),
      ]),
    ),
    EncoderSettings: Type.Optional(Type.Intersect([EncoderSettingsSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the channel.' })]),
    ),
    InputAttachments: Type.Optional(
      Type.Intersect([
        ListOfInputAttachmentSchema,
        Type.Any({ description: 'List of input attachments for channel.' }),
      ]),
    ),
    InputSpecification: Type.Optional(
      Type.Intersect([
        InputSpecificationSchema,
        Type.Any({ description: 'Specification of network and file inputs for this channel' }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({ description: 'The log level being written to CloudWatch Logs.' }),
      ]),
    ),
    Maintenance: Type.Optional(
      Type.Intersect([
        MaintenanceStatusSchema,
        Type.Any({ description: 'Maintenance settings for this channel.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the channel. (user-mutable)' }),
      ]),
    ),
    PipelineDetails: Type.Optional(
      Type.Intersect([
        ListOfPipelineDetailSchema,
        Type.Any({ description: 'Runtime details for the pipelines of a running channel.' }),
      ]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
        }),
      ]),
    ),
    State: Type.Optional(Type.Intersect([ChannelStateSchema, Type.Any()])),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        VpcOutputSettingsDescriptionSchema,
        Type.Any({ description: 'Settings for VPC output' }),
      ]),
    ),
  },
  {
    ref: 'StartChannelResponse',
    description: 'Placeholder documentation for StartChannelResponse',
  },
)

export type StartChannelResponse = Static<typeof StartChannelResponseSchema>

export const StartInputDeviceMaintenanceWindowResponseSchema = Type.Object(
  {},
  {
    ref: 'StartInputDeviceMaintenanceWindowResponse',
    description: 'Placeholder documentation for StartInputDeviceMaintenanceWindowResponse',
  },
)

export type StartInputDeviceMaintenanceWindowResponse = Static<
  typeof StartInputDeviceMaintenanceWindowResponseSchema
>

export const StartMultiplexResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the multiplex.' })]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of availability zones for the multiplex.' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfMultiplexOutputDestinationSchema,
        Type.Any({ description: 'A list of the multiplex output destinations.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the multiplex.' })]),
    ),
    MultiplexSettings: Type.Optional(
      Type.Intersect([
        MultiplexSettingsSchema,
        Type.Any({ description: 'Configuration for a multiplex event.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the multiplex.' })]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    ProgramCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of programs in the multiplex.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        MultiplexStateSchema,
        Type.Any({ description: 'The current state of the multiplex.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  {
    ref: 'StartMultiplexResponse',
    description: 'Placeholder documentation for StartMultiplexResponse',
  },
)

export type StartMultiplexResponse = Static<typeof StartMultiplexResponseSchema>

export const StopChannelResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the channel.' })]),
    ),
    CdiInputSpecification: Type.Optional(
      Type.Intersect([
        CdiInputSpecificationSchema,
        Type.Any({ description: 'Specification of CDI inputs for this channel' }),
      ]),
    ),
    ChannelClass: Type.Optional(
      Type.Intersect([
        ChannelClassSchema,
        Type.Any({
          description:
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfOutputDestinationSchema,
        Type.Any({
          description:
            'A list of destinations of the channel. For UDP outputs, there is one\ndestination per output. For other types (HLS, for example), there is\none destination per packager.\n',
        }),
      ]),
    ),
    EgressEndpoints: Type.Optional(
      Type.Intersect([
        ListOfChannelEgressEndpointSchema,
        Type.Any({ description: 'The endpoints where outgoing connections initiate from' }),
      ]),
    ),
    EncoderSettings: Type.Optional(Type.Intersect([EncoderSettingsSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the channel.' })]),
    ),
    InputAttachments: Type.Optional(
      Type.Intersect([
        ListOfInputAttachmentSchema,
        Type.Any({ description: 'List of input attachments for channel.' }),
      ]),
    ),
    InputSpecification: Type.Optional(
      Type.Intersect([
        InputSpecificationSchema,
        Type.Any({ description: 'Specification of network and file inputs for this channel' }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({ description: 'The log level being written to CloudWatch Logs.' }),
      ]),
    ),
    Maintenance: Type.Optional(
      Type.Intersect([
        MaintenanceStatusSchema,
        Type.Any({ description: 'Maintenance settings for this channel.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the channel. (user-mutable)' }),
      ]),
    ),
    PipelineDetails: Type.Optional(
      Type.Intersect([
        ListOfPipelineDetailSchema,
        Type.Any({ description: 'Runtime details for the pipelines of a running channel.' }),
      ]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role assumed when running the Channel.',
        }),
      ]),
    ),
    State: Type.Optional(Type.Intersect([ChannelStateSchema, Type.Any()])),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        VpcOutputSettingsDescriptionSchema,
        Type.Any({ description: 'Settings for VPC output' }),
      ]),
    ),
  },
  { ref: 'StopChannelResponse', description: 'Placeholder documentation for StopChannelResponse' },
)

export type StopChannelResponse = Static<typeof StopChannelResponseSchema>

export const StopMultiplexResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique arn of the multiplex.' })]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of availability zones for the multiplex.' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfMultiplexOutputDestinationSchema,
        Type.Any({ description: 'A list of the multiplex output destinations.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique id of the multiplex.' })]),
    ),
    MultiplexSettings: Type.Optional(
      Type.Intersect([
        MultiplexSettingsSchema,
        Type.Any({ description: 'Configuration for a multiplex event.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the multiplex.' })]),
    ),
    PipelinesRunningCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of currently healthy pipelines.' }),
      ]),
    ),
    ProgramCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of programs in the multiplex.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        MultiplexStateSchema,
        Type.Any({ description: 'The current state of the multiplex.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  {
    ref: 'StopMultiplexResponse',
    description: 'Placeholder documentation for StopMultiplexResponse',
  },
)

export type StopMultiplexResponse = Static<typeof StopMultiplexResponseSchema>

export const TransferInputDeviceResponseSchema = Type.Object(
  {},
  {
    ref: 'TransferInputDeviceResponse',
    description: 'Placeholder documentation for TransferInputDeviceResponse',
  },
)

export type TransferInputDeviceResponse = Static<typeof TransferInputDeviceResponseSchema>

export const UpdateChannelResponseSchema = Type.Object(
  { Channel: Type.Optional(Type.Intersect([ChannelSchema, Type.Any()])) },
  {
    ref: 'UpdateChannelResponse',
    description: 'Placeholder documentation for UpdateChannelResponse',
  },
)

export type UpdateChannelResponse = Static<typeof UpdateChannelResponseSchema>

export const UpdateChannelClassResponseSchema = Type.Object(
  { Channel: Type.Optional(Type.Intersect([ChannelSchema, Type.Any()])) },
  {
    ref: 'UpdateChannelClassResponse',
    description: 'Placeholder documentation for UpdateChannelClassResponse',
  },
)

export type UpdateChannelClassResponse = Static<typeof UpdateChannelClassResponseSchema>

export const UpdateInputResponseSchema = Type.Object(
  { Input: Type.Optional(Type.Intersect([InputSchema, Type.Any()])) },
  { ref: 'UpdateInputResponse', description: 'Placeholder documentation for UpdateInputResponse' },
)

export type UpdateInputResponse = Static<typeof UpdateInputResponseSchema>

export const InputDeviceRequestSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique ID for the device.' })]),
    ),
  },
  { ref: 'InputDeviceRequest', description: 'Settings for an input device.' },
)

export type InputDeviceRequest = Static<typeof InputDeviceRequestSchema>

export const UpdateInputDeviceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ARN of the input device.' }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        InputDeviceConnectionStateSchema,
        Type.Any({ description: 'The state of the connection between the input device and AWS.' }),
      ]),
    ),
    DeviceSettingsSyncState: Type.Optional(
      Type.Intersect([
        DeviceSettingsSyncStateSchema,
        Type.Any({
          description:
            'The status of the action to synchronize the device configuration. If you change the configuration of the input device (for example, the maximum bitrate), MediaLive sends the new data to the device. The device might not update itself immediately. SYNCED means the device has updated its configuration. SYNCING means that it has not updated its configuration.',
        }),
      ]),
    ),
    DeviceUpdateStatus: Type.Optional(
      Type.Intersect([
        DeviceUpdateStatusSchema,
        Type.Any({ description: 'The status of software on the input device.' }),
      ]),
    ),
    HdDeviceSettings: Type.Optional(
      Type.Intersect([
        InputDeviceHdSettingsSchema,
        Type.Any({ description: 'Settings that describe an input device that is type HD.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID of the input device.' }),
      ]),
    ),
    MacAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The network MAC address of the input device.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A name that you specify for the input device.' }),
      ]),
    ),
    NetworkSettings: Type.Optional(
      Type.Intersect([
        InputDeviceNetworkSettingsSchema,
        Type.Any({ description: 'The network settings for the input device.' }),
      ]),
    ),
    SerialNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique serial number of the input device.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        InputDeviceTypeSchema,
        Type.Any({ description: 'The type of the input device.' }),
      ]),
    ),
    UhdDeviceSettings: Type.Optional(
      Type.Intersect([
        InputDeviceUhdSettingsSchema,
        Type.Any({ description: 'Settings that describe an input device that is type UHD.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  {
    ref: 'UpdateInputDeviceResponse',
    description: 'Placeholder documentation for UpdateInputDeviceResponse',
  },
)

export type UpdateInputDeviceResponse = Static<typeof UpdateInputDeviceResponseSchema>

export const UpdateInputSecurityGroupResponseSchema = Type.Object(
  { SecurityGroup: Type.Optional(Type.Intersect([InputSecurityGroupSchema, Type.Any()])) },
  {
    ref: 'UpdateInputSecurityGroupResponse',
    description: 'Placeholder documentation for UpdateInputSecurityGroupResponse',
  },
)

export type UpdateInputSecurityGroupResponse = Static<typeof UpdateInputSecurityGroupResponseSchema>

export const UpdateMultiplexResponseSchema = Type.Object(
  {
    Multiplex: Type.Optional(
      Type.Intersect([MultiplexSchema, Type.Any({ description: 'The updated multiplex.' })]),
    ),
  },
  {
    ref: 'UpdateMultiplexResponse',
    description: 'Placeholder documentation for UpdateMultiplexResponse',
  },
)

export type UpdateMultiplexResponse = Static<typeof UpdateMultiplexResponseSchema>

export const UpdateMultiplexProgramResponseSchema = Type.Object(
  {
    MultiplexProgram: Type.Optional(
      Type.Intersect([
        MultiplexProgramSchema,
        Type.Any({ description: 'The updated multiplex program.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateMultiplexProgramResponse',
    description: 'Placeholder documentation for UpdateMultiplexProgramResponse',
  },
)

export type UpdateMultiplexProgramResponse = Static<typeof UpdateMultiplexProgramResponseSchema>

export const UpdateReservationResponseSchema = Type.Object(
  { Reservation: Type.Optional(Type.Intersect([ReservationSchema, Type.Any()])) },
  {
    ref: 'UpdateReservationResponse',
    description: 'Placeholder documentation for UpdateReservationResponse',
  },
)

export type UpdateReservationResponse = Static<typeof UpdateReservationResponseSchema>

export const AcceptInputDeviceTransferRequestSchema = Type.Object(
  {},
  {
    ref: 'AcceptInputDeviceTransferRequest',
    description: 'Placeholder documentation for AcceptInputDeviceTransferRequest',
  },
)

export type AcceptInputDeviceTransferRequest = Static<typeof AcceptInputDeviceTransferRequestSchema>

export const BatchDeleteRequestSchema = Type.Object(
  {
    ChannelIds: Type.Optional(
      Type.Intersect([ListOfStringSchema, Type.Any({ description: 'List of channel IDs' })]),
    ),
    InputIds: Type.Optional(
      Type.Intersect([ListOfStringSchema, Type.Any({ description: 'List of input IDs' })]),
    ),
    InputSecurityGroupIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'List of input security group IDs' }),
      ]),
    ),
    MultiplexIds: Type.Optional(
      Type.Intersect([ListOfStringSchema, Type.Any({ description: 'List of multiplex IDs' })]),
    ),
  },
  { ref: 'BatchDeleteRequest', description: 'A request to delete resources' },
)

export type BatchDeleteRequest = Static<typeof BatchDeleteRequestSchema>

export const BatchScheduleActionCreateRequestSchema = Type.Object(
  {
    ScheduleActions: Type.Intersect([
      ListOfScheduleActionSchema,
      Type.Any({ description: 'A list of schedule actions to create.' }),
    ]),
  },
  {
    ref: 'BatchScheduleActionCreateRequest',
    description:
      'A list of schedule actions to create (in a request) or that have been created (in a response).',
  },
)

export type BatchScheduleActionCreateRequest = Static<typeof BatchScheduleActionCreateRequestSchema>

export const BatchScheduleActionDeleteRequestSchema = Type.Object(
  {
    ActionNames: Type.Intersect([
      ListOfStringSchema,
      Type.Any({ description: 'A list of schedule actions to delete.' }),
    ]),
  },
  { ref: 'BatchScheduleActionDeleteRequest', description: 'A list of schedule actions to delete.' },
)

export type BatchScheduleActionDeleteRequest = Static<typeof BatchScheduleActionDeleteRequestSchema>

export const BatchStartRequestSchema = Type.Object(
  {
    ChannelIds: Type.Optional(
      Type.Intersect([ListOfStringSchema, Type.Any({ description: 'List of channel IDs' })]),
    ),
    MultiplexIds: Type.Optional(
      Type.Intersect([ListOfStringSchema, Type.Any({ description: 'List of multiplex IDs' })]),
    ),
  },
  { ref: 'BatchStartRequest', description: 'A request to start resources' },
)

export type BatchStartRequest = Static<typeof BatchStartRequestSchema>

export const BatchStopRequestSchema = Type.Object(
  {
    ChannelIds: Type.Optional(
      Type.Intersect([ListOfStringSchema, Type.Any({ description: 'List of channel IDs' })]),
    ),
    MultiplexIds: Type.Optional(
      Type.Intersect([ListOfStringSchema, Type.Any({ description: 'List of multiplex IDs' })]),
    ),
  },
  { ref: 'BatchStopRequest', description: 'A request to stop resources' },
)

export type BatchStopRequest = Static<typeof BatchStopRequestSchema>

export const BatchUpdateScheduleRequestSchema = Type.Object(
  {
    Creates: Type.Optional(
      Type.Intersect([
        BatchScheduleActionCreateRequestSchema,
        Type.Any({ description: 'Schedule actions to create in the schedule.' }),
      ]),
    ),
    Deletes: Type.Optional(
      Type.Intersect([
        BatchScheduleActionDeleteRequestSchema,
        Type.Any({ description: 'Schedule actions to delete from the schedule.' }),
      ]),
    ),
  },
  {
    ref: 'BatchUpdateScheduleRequest',
    description: 'List of actions to create and list of actions to delete.',
  },
)

export type BatchUpdateScheduleRequest = Static<typeof BatchUpdateScheduleRequestSchema>

export const CancelInputDeviceTransferRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelInputDeviceTransferRequest',
    description: 'Placeholder documentation for CancelInputDeviceTransferRequest',
  },
)

export type CancelInputDeviceTransferRequest = Static<typeof CancelInputDeviceTransferRequestSchema>

export const ClaimDeviceRequestSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The id of the device you want to claim.' }),
      ]),
    ),
  },
  {
    ref: 'ClaimDeviceRequest',
    description:
      'A request to claim an AWS Elemental device that you have purchased from a third-party vendor.',
  },
)

export type ClaimDeviceRequest = Static<typeof ClaimDeviceRequestSchema>

export const MaintenanceCreateSettingsSchema = Type.Object(
  {
    MaintenanceDay: Type.Optional(
      Type.Intersect([
        MaintenanceDaySchema,
        Type.Any({
          description:
            'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
        }),
      ]),
    ),
    MaintenanceStartTime: Type.Optional(
      Type.Intersect([
        StringPattern010920300Schema,
        Type.Any({
          description:
            'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
        }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceCreateSettings',
    description: 'Placeholder documentation for MaintenanceCreateSettings',
  },
)

export type MaintenanceCreateSettings = Static<typeof MaintenanceCreateSettingsSchema>

export const VpcOutputSettingsSchema = Type.Object(
  {
    PublicAddressAllocationIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
        }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
      }),
    ]),
  },
  {
    ref: 'VpcOutputSettings',
    description:
      'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
  },
)

export type VpcOutputSettings = Static<typeof VpcOutputSettingsSchema>

export const CreateChannelRequestSchema = Type.Object(
  {
    CdiInputSpecification: Type.Optional(
      Type.Intersect([
        CdiInputSpecificationSchema,
        Type.Any({ description: 'Specification of CDI inputs for this channel' }),
      ]),
    ),
    ChannelClass: Type.Optional(
      Type.Intersect([
        ChannelClassSchema,
        Type.Any({
          description:
            'The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a channel with one pipeline.',
        }),
      ]),
    ),
    Destinations: Type.Optional(Type.Intersect([ListOfOutputDestinationSchema, Type.Any()])),
    EncoderSettings: Type.Optional(Type.Intersect([EncoderSettingsSchema, Type.Any()])),
    InputAttachments: Type.Optional(
      Type.Intersect([
        ListOfInputAttachmentSchema,
        Type.Any({ description: 'List of input attachments for channel.' }),
      ]),
    ),
    InputSpecification: Type.Optional(
      Type.Intersect([
        InputSpecificationSchema,
        Type.Any({ description: 'Specification of network and file inputs for this channel' }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({ description: 'The log level to write to CloudWatch Logs.' }),
      ]),
    ),
    Maintenance: Type.Optional(
      Type.Intersect([
        MaintenanceCreateSettingsSchema,
        Type.Any({ description: 'Maintenance settings for this channel.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of channel.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique request ID to be specified. This is needed to prevent retries from\ncreating multiple resources.\n',
        }),
      ]),
    ),
    Reserved: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "Deprecated field that's only usable by whitelisted customers.",
          deprecated: true,
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional Amazon Resource Name (ARN) of the role to assume when running the Channel.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        VpcOutputSettingsSchema,
        Type.Any({ description: 'Settings for the VPC outputs' }),
      ]),
    ),
  },
  { ref: 'CreateChannelRequest', description: 'A request to create a channel' },
)

export type CreateChannelRequest = Static<typeof CreateChannelRequestSchema>

export const ListOfInputDestinationRequestSchema = Type.Array(InputDestinationRequestSchema, {
  ref: '__listOfInputDestinationRequest',
  description: 'Placeholder documentation for __listOfInputDestinationRequest',
})

export type ListOfInputDestinationRequest = Static<typeof ListOfInputDestinationRequestSchema>

export const ListOfMediaConnectFlowRequestSchema = Type.Array(MediaConnectFlowRequestSchema, {
  ref: '__listOfMediaConnectFlowRequest',
  description: 'Placeholder documentation for __listOfMediaConnectFlowRequest',
})

export type ListOfMediaConnectFlowRequest = Static<typeof ListOfMediaConnectFlowRequestSchema>

export const ListOfInputSourceRequestSchema = Type.Array(InputSourceRequestSchema, {
  ref: '__listOfInputSourceRequest',
  description: 'Placeholder documentation for __listOfInputSourceRequest',
})

export type ListOfInputSourceRequest = Static<typeof ListOfInputSourceRequestSchema>

export const InputVpcRequestSchema = Type.Object(
  {
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
        }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
      }),
    ]),
  },
  {
    ref: 'InputVpcRequest',
    description:
      'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
  },
)

export type InputVpcRequest = Static<typeof InputVpcRequestSchema>

export const CreateInputRequestSchema = Type.Object(
  {
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfInputDestinationRequestSchema,
        Type.Any({ description: 'Destination settings for PUSH type inputs.' }),
      ]),
    ),
    InputDevices: Type.Optional(
      Type.Intersect([
        ListOfInputDeviceSettingsSchema,
        Type.Any({ description: 'Settings for the devices.' }),
      ]),
    ),
    InputSecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'A list of security groups referenced by IDs to attach to the input.',
        }),
      ]),
    ),
    MediaConnectFlows: Type.Optional(
      Type.Intersect([
        ListOfMediaConnectFlowRequestSchema,
        Type.Any({
          description:
            'A list of the MediaConnect Flows that you want to use in this input. You can specify as few as one\nFlow and presently, as many as two. The only requirement is when you have more than one is that each Flow is in a\nseparate Availability Zone as this ensures your EML input is redundant to AZ issues.\n',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the input.' })]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique identifier of the request to ensure the request is handled\nexactly once in case of retries.\n',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
        }),
      ]),
    ),
    Sources: Type.Optional(
      Type.Intersect([
        ListOfInputSourceRequestSchema,
        Type.Any({
          description:
            'The source URLs for a PULL-type input. Every PULL type input needs\nexactly two source URLs for redundancy.\nOnly specify sources for PULL type Inputs. Leave Destinations empty.\n',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    Type: Type.Optional(Type.Intersect([InputTypeSchema, Type.Any()])),
    Vpc: Type.Optional(Type.Intersect([InputVpcRequestSchema, Type.Any()])),
  },
  { ref: 'CreateInputRequest', description: 'The name of the input' },
)

export type CreateInputRequest = Static<typeof CreateInputRequestSchema>

export const ListOfInputWhitelistRuleCidrSchema = Type.Array(InputWhitelistRuleCidrSchema, {
  ref: '__listOfInputWhitelistRuleCidr',
  description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr',
})

export type ListOfInputWhitelistRuleCidr = Static<typeof ListOfInputWhitelistRuleCidrSchema>

export const CreateInputSecurityGroupRequestSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    WhitelistRules: Type.Optional(
      Type.Intersect([
        ListOfInputWhitelistRuleCidrSchema,
        Type.Any({ description: 'List of IPv4 CIDR addresses to whitelist' }),
      ]),
    ),
  },
  {
    ref: 'CreateInputSecurityGroupRequest',
    description: 'The IPv4 CIDRs to whitelist for this Input Security Group',
  },
)

export type CreateInputSecurityGroupRequest = Static<typeof CreateInputSecurityGroupRequestSchema>

export const CreateMultiplexProgramRequestSchema = Type.Object(
  {
    MultiplexProgramSettings: Type.Intersect([
      MultiplexProgramSettingsSchema,
      Type.Any({ description: 'The settings for this multiplex program.' }),
    ]),
    ProgramName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Name of multiplex program.' }),
    ]),
    RequestId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Unique request ID. This prevents retries from creating multiple\nresources.\n',
      }),
    ]),
  },
  {
    ref: 'CreateMultiplexProgramRequest',
    description: 'A request to create a program in a multiplex.',
  },
)

export type CreateMultiplexProgramRequest = Static<typeof CreateMultiplexProgramRequestSchema>

export const CreateMultiplexRequestSchema = Type.Object(
  {
    AvailabilityZones: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'A list of availability zones for the multiplex. You must specify exactly two.',
      }),
    ]),
    MultiplexSettings: Type.Intersect([
      MultiplexSettingsSchema,
      Type.Any({ description: 'Configuration for a multiplex event.' }),
    ]),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'Name of multiplex.' })]),
    RequestId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Unique request ID. This prevents retries from creating multiple\nresources.\n',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  { ref: 'CreateMultiplexRequest', description: 'A request to create a multiplex.' },
)

export type CreateMultiplexRequest = Static<typeof CreateMultiplexRequestSchema>

export const CreatePartnerInputRequestSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique identifier of the request to ensure the request is handled\nexactly once in case of retries.\n',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
  },
  { ref: 'CreatePartnerInputRequest', description: 'A request to create a partner input' },
)

export type CreatePartnerInputRequest = Static<typeof CreatePartnerInputRequestSchema>

export const CreateTagsRequestSchema = Type.Object(
  { Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])) },
  { ref: 'CreateTagsRequest', description: 'Placeholder documentation for CreateTagsRequest' },
)

export type CreateTagsRequest = Static<typeof CreateTagsRequestSchema>

export const DeleteChannelRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteChannelRequest',
    description: 'Placeholder documentation for DeleteChannelRequest',
  },
)

export type DeleteChannelRequest = Static<typeof DeleteChannelRequestSchema>

export const DeleteInputRequestSchema = Type.Object(
  {},
  { ref: 'DeleteInputRequest', description: 'Placeholder documentation for DeleteInputRequest' },
)

export type DeleteInputRequest = Static<typeof DeleteInputRequestSchema>

export const DeleteInputSecurityGroupRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteInputSecurityGroupRequest',
    description: 'Placeholder documentation for DeleteInputSecurityGroupRequest',
  },
)

export type DeleteInputSecurityGroupRequest = Static<typeof DeleteInputSecurityGroupRequestSchema>

export const DeleteMultiplexProgramRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteMultiplexProgramRequest',
    description: 'Placeholder documentation for DeleteMultiplexProgramRequest',
  },
)

export type DeleteMultiplexProgramRequest = Static<typeof DeleteMultiplexProgramRequestSchema>

export const DeleteMultiplexRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteMultiplexRequest',
    description: 'Placeholder documentation for DeleteMultiplexRequest',
  },
)

export type DeleteMultiplexRequest = Static<typeof DeleteMultiplexRequestSchema>

export const DeleteReservationRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteReservationRequest',
    description: 'Placeholder documentation for DeleteReservationRequest',
  },
)

export type DeleteReservationRequest = Static<typeof DeleteReservationRequestSchema>

export const DeleteScheduleRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteScheduleRequest',
    description: 'Placeholder documentation for DeleteScheduleRequest',
  },
)

export type DeleteScheduleRequest = Static<typeof DeleteScheduleRequestSchema>

export const DeleteTagsRequestSchema = Type.Object(
  {},
  { ref: 'DeleteTagsRequest', description: 'Placeholder documentation for DeleteTagsRequest' },
)

export type DeleteTagsRequest = Static<typeof DeleteTagsRequestSchema>

export const DescribeChannelRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeChannelRequest',
    description: 'Placeholder documentation for DescribeChannelRequest',
  },
)

export type DescribeChannelRequest = Static<typeof DescribeChannelRequestSchema>

export const DescribeInputDeviceRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeInputDeviceRequest',
    description: 'Placeholder documentation for DescribeInputDeviceRequest',
  },
)

export type DescribeInputDeviceRequest = Static<typeof DescribeInputDeviceRequestSchema>

export const AcceptHeaderSchema = Type.Literal('image/jpeg', {
  ref: 'AcceptHeader',
  description: 'The HTTP Accept header. Indicates the requested type fothe thumbnail.',
})

export type AcceptHeader = Static<typeof AcceptHeaderSchema>

export const DescribeInputDeviceThumbnailRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeInputDeviceThumbnailRequest',
    description: 'Placeholder documentation for DescribeInputDeviceThumbnailRequest',
  },
)

export type DescribeInputDeviceThumbnailRequest = Static<
  typeof DescribeInputDeviceThumbnailRequestSchema
>

export const ContentTypeSchema = Type.Literal('image/jpeg', {
  ref: 'ContentType',
  description: 'Specifies the media type of the thumbnail.',
})

export type ContentType = Static<typeof ContentTypeSchema>

export const LongSchema = Type.Integer({
  ref: '__long',
  description: 'Placeholder documentation for __long',
})

export type Long = Static<typeof LongSchema>

export const TimestampSchema = Type.String({
  ref: '__timestamp',
  format: 'date-time',
  description: 'Placeholder documentation for __timestamp',
})

export type Timestamp = Static<typeof TimestampSchema>

export const DescribeInputRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeInputRequest',
    description: 'Placeholder documentation for DescribeInputRequest',
  },
)

export type DescribeInputRequest = Static<typeof DescribeInputRequestSchema>

export const DescribeInputSecurityGroupRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeInputSecurityGroupRequest',
    description: 'Placeholder documentation for DescribeInputSecurityGroupRequest',
  },
)

export type DescribeInputSecurityGroupRequest = Static<
  typeof DescribeInputSecurityGroupRequestSchema
>

export const DescribeMultiplexProgramRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeMultiplexProgramRequest',
    description: 'Placeholder documentation for DescribeMultiplexProgramRequest',
  },
)

export type DescribeMultiplexProgramRequest = Static<typeof DescribeMultiplexProgramRequestSchema>

export const DescribeMultiplexRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeMultiplexRequest',
    description: 'Placeholder documentation for DescribeMultiplexRequest',
  },
)

export type DescribeMultiplexRequest = Static<typeof DescribeMultiplexRequestSchema>

export const DescribeOfferingRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeOfferingRequest',
    description: 'Placeholder documentation for DescribeOfferingRequest',
  },
)

export type DescribeOfferingRequest = Static<typeof DescribeOfferingRequestSchema>

export const DescribeReservationRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeReservationRequest',
    description: 'Placeholder documentation for DescribeReservationRequest',
  },
)

export type DescribeReservationRequest = Static<typeof DescribeReservationRequestSchema>

export const MaxResultsSchema = Type.Integer({
  ref: 'MaxResults',
  minimum: 1,
  maximum: 1000,
  description: 'Placeholder documentation for MaxResults',
})

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeScheduleRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeScheduleRequest',
    description: 'Placeholder documentation for DescribeScheduleRequest',
  },
)

export type DescribeScheduleRequest = Static<typeof DescribeScheduleRequestSchema>

export const InputDeviceConfigurableSettingsSchema = Type.Object(
  {
    ConfiguredInput: Type.Optional(
      Type.Intersect([
        InputDeviceConfiguredInputSchema,
        Type.Any({
          description:
            "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
        }),
      ]),
    ),
    MaxBitrate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
        }),
      ]),
    ),
    LatencyMs: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: "The Link device's buffer size (latency) in milliseconds (ms)." }),
      ]),
    ),
  },
  {
    ref: 'InputDeviceConfigurableSettings',
    description: 'Configurable settings for the input device.',
  },
)

export type InputDeviceConfigurableSettings = Static<typeof InputDeviceConfigurableSettingsSchema>

export const ListChannelsRequestSchema = Type.Object(
  {},
  { ref: 'ListChannelsRequest', description: 'Placeholder documentation for ListChannelsRequest' },
)

export type ListChannelsRequest = Static<typeof ListChannelsRequestSchema>

export const ListInputDeviceTransfersRequestSchema = Type.Object(
  {},
  {
    ref: 'ListInputDeviceTransfersRequest',
    description: 'Placeholder documentation for ListInputDeviceTransfersRequest',
  },
)

export type ListInputDeviceTransfersRequest = Static<typeof ListInputDeviceTransfersRequestSchema>

export const ListInputDevicesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListInputDevicesRequest',
    description: 'Placeholder documentation for ListInputDevicesRequest',
  },
)

export type ListInputDevicesRequest = Static<typeof ListInputDevicesRequestSchema>

export const ListInputSecurityGroupsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListInputSecurityGroupsRequest',
    description: 'Placeholder documentation for ListInputSecurityGroupsRequest',
  },
)

export type ListInputSecurityGroupsRequest = Static<typeof ListInputSecurityGroupsRequestSchema>

export const ListInputsRequestSchema = Type.Object(
  {},
  { ref: 'ListInputsRequest', description: 'Placeholder documentation for ListInputsRequest' },
)

export type ListInputsRequest = Static<typeof ListInputsRequestSchema>

export const ListMultiplexProgramsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListMultiplexProgramsRequest',
    description: 'Placeholder documentation for ListMultiplexProgramsRequest',
  },
)

export type ListMultiplexProgramsRequest = Static<typeof ListMultiplexProgramsRequestSchema>

export const ListMultiplexesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListMultiplexesRequest',
    description: 'Placeholder documentation for ListMultiplexesRequest',
  },
)

export type ListMultiplexesRequest = Static<typeof ListMultiplexesRequestSchema>

export const ListOfferingsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListOfferingsRequest',
    description: 'Placeholder documentation for ListOfferingsRequest',
  },
)

export type ListOfferingsRequest = Static<typeof ListOfferingsRequestSchema>

export const ListReservationsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListReservationsRequest',
    description: 'Placeholder documentation for ListReservationsRequest',
  },
)

export type ListReservationsRequest = Static<typeof ListReservationsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTagsForResourceRequest',
    description: 'Placeholder documentation for ListTagsForResourceRequest',
  },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const MaintenanceUpdateSettingsSchema = Type.Object(
  {
    MaintenanceDay: Type.Optional(
      Type.Intersect([
        MaintenanceDaySchema,
        Type.Any({
          description:
            'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
        }),
      ]),
    ),
    MaintenanceScheduledDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
        }),
      ]),
    ),
    MaintenanceStartTime: Type.Optional(
      Type.Intersect([
        StringPattern010920300Schema,
        Type.Any({
          description:
            'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
        }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceUpdateSettings',
    description: 'Placeholder documentation for MaintenanceUpdateSettings',
  },
)

export type MaintenanceUpdateSettings = Static<typeof MaintenanceUpdateSettingsSchema>

export const PurchaseOfferingRequestSchema = Type.Object(
  {
    Count: Type.Intersect([IntegerMin1Schema, Type.Any({ description: 'Number of resources' })]),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name for the new reservation' })]),
    ),
    RenewalSettings: Type.Optional(
      Type.Intersect([
        RenewalSettingsSchema,
        Type.Any({ description: 'Renewal settings for the reservation' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique request ID to be specified. This is needed to prevent retries from creating multiple resources.',
        }),
      ]),
    ),
    Start: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Requested reservation start time (UTC) in ISO-8601 format. The specified time must be between the first day of the current month and one year from now. If no value is given, the default is now.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs' })]),
    ),
  },
  {
    ref: 'PurchaseOfferingRequest',
    description: 'Placeholder documentation for PurchaseOfferingRequest',
  },
)

export type PurchaseOfferingRequest = Static<typeof PurchaseOfferingRequestSchema>

export const RebootInputDeviceForceSchema = Type.Union([Type.Literal('NO'), Type.Literal('YES')], {
  ref: 'RebootInputDeviceForce',
  description: 'Whether or not to force reboot the input device.',
})

export type RebootInputDeviceForce = Static<typeof RebootInputDeviceForceSchema>

export const RebootInputDeviceRequestSchema = Type.Object(
  {
    Force: Type.Optional(
      Type.Intersect([
        RebootInputDeviceForceSchema,
        Type.Any({
          description:
            'Force a reboot of an input device. If the device is streaming, it will stop streaming and begin rebooting within a few seconds of sending the command. If the device was streaming prior to the reboot, the device will resume streaming when the reboot completes.',
        }),
      ]),
    ),
  },
  { ref: 'RebootInputDeviceRequest', description: 'A request to reboot an AWS Elemental device.' },
)

export type RebootInputDeviceRequest = Static<typeof RebootInputDeviceRequestSchema>

export const RejectInputDeviceTransferRequestSchema = Type.Object(
  {},
  {
    ref: 'RejectInputDeviceTransferRequest',
    description: 'Placeholder documentation for RejectInputDeviceTransferRequest',
  },
)

export type RejectInputDeviceTransferRequest = Static<typeof RejectInputDeviceTransferRequestSchema>

export const StartChannelRequestSchema = Type.Object(
  {},
  { ref: 'StartChannelRequest', description: 'Placeholder documentation for StartChannelRequest' },
)

export type StartChannelRequest = Static<typeof StartChannelRequestSchema>

export const StartInputDeviceMaintenanceWindowRequestSchema = Type.Object(
  {},
  {
    ref: 'StartInputDeviceMaintenanceWindowRequest',
    description: 'Placeholder documentation for StartInputDeviceMaintenanceWindowRequest',
  },
)

export type StartInputDeviceMaintenanceWindowRequest = Static<
  typeof StartInputDeviceMaintenanceWindowRequestSchema
>

export const StartMultiplexRequestSchema = Type.Object(
  {},
  {
    ref: 'StartMultiplexRequest',
    description: 'Placeholder documentation for StartMultiplexRequest',
  },
)

export type StartMultiplexRequest = Static<typeof StartMultiplexRequestSchema>

export const StopChannelRequestSchema = Type.Object(
  {},
  { ref: 'StopChannelRequest', description: 'Placeholder documentation for StopChannelRequest' },
)

export type StopChannelRequest = Static<typeof StopChannelRequestSchema>

export const StopMultiplexRequestSchema = Type.Object(
  {},
  {
    ref: 'StopMultiplexRequest',
    description: 'Placeholder documentation for StopMultiplexRequest',
  },
)

export type StopMultiplexRequest = Static<typeof StopMultiplexRequestSchema>

export const TransferInputDeviceRequestSchema = Type.Object(
  {
    TargetCustomerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The AWS account ID (12 digits) for the recipient of the device transfer.',
        }),
      ]),
    ),
    TargetRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The target AWS region to transfer the device.' }),
      ]),
    ),
    TransferMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An optional message for the recipient. Maximum 280 characters.' }),
      ]),
    ),
  },
  { ref: 'TransferInputDeviceRequest', description: 'A request to transfer an input device.' },
)

export type TransferInputDeviceRequest = Static<typeof TransferInputDeviceRequestSchema>

export const UpdateChannelClassRequestSchema = Type.Object(
  {
    ChannelClass: Type.Intersect([
      ChannelClassSchema,
      Type.Any({ description: 'The channel class that you wish to update this channel to use.' }),
    ]),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfOutputDestinationSchema,
        Type.Any({ description: 'A list of output destinations for this channel.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateChannelClassRequest',
    description: 'Channel class that the channel should be updated to.',
  },
)

export type UpdateChannelClassRequest = Static<typeof UpdateChannelClassRequestSchema>

export const UpdateChannelRequestSchema = Type.Object(
  {
    CdiInputSpecification: Type.Optional(
      Type.Intersect([
        CdiInputSpecificationSchema,
        Type.Any({ description: 'Specification of CDI inputs for this channel' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfOutputDestinationSchema,
        Type.Any({ description: 'A list of output destinations for this channel.' }),
      ]),
    ),
    EncoderSettings: Type.Optional(
      Type.Intersect([
        EncoderSettingsSchema,
        Type.Any({ description: 'The encoder settings for this channel.' }),
      ]),
    ),
    InputAttachments: Type.Optional(Type.Intersect([ListOfInputAttachmentSchema, Type.Any()])),
    InputSpecification: Type.Optional(
      Type.Intersect([
        InputSpecificationSchema,
        Type.Any({ description: 'Specification of network and file inputs for this channel' }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({ description: 'The log level to write to CloudWatch Logs.' }),
      ]),
    ),
    Maintenance: Type.Optional(
      Type.Intersect([
        MaintenanceUpdateSettingsSchema,
        Type.Any({ description: 'Maintenance settings for this channel.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the channel.' })]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional Amazon Resource Name (ARN) of the role to assume when running the Channel. If you do not specify this on an update call but the role was previously set that role will be removed.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateChannelRequest', description: 'A request to update a channel.' },
)

export type UpdateChannelRequest = Static<typeof UpdateChannelRequestSchema>

export const UpdateInputDeviceRequestSchema = Type.Object(
  {
    HdDeviceSettings: Type.Optional(
      Type.Intersect([
        InputDeviceConfigurableSettingsSchema,
        Type.Any({ description: 'The settings that you want to apply to the HD input device.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name that you assigned to this input device (not the unique ID).',
        }),
      ]),
    ),
    UhdDeviceSettings: Type.Optional(
      Type.Intersect([
        InputDeviceConfigurableSettingsSchema,
        Type.Any({ description: 'The settings that you want to apply to the UHD input device.' }),
      ]),
    ),
  },
  { ref: 'UpdateInputDeviceRequest', description: 'A request to update an input device.' },
)

export type UpdateInputDeviceRequest = Static<typeof UpdateInputDeviceRequestSchema>

export const ListOfInputDeviceRequestSchema = Type.Array(InputDeviceRequestSchema, {
  ref: '__listOfInputDeviceRequest',
  description: 'Placeholder documentation for __listOfInputDeviceRequest',
})

export type ListOfInputDeviceRequest = Static<typeof ListOfInputDeviceRequestSchema>

export const UpdateInputRequestSchema = Type.Object(
  {
    Destinations: Type.Optional(
      Type.Intersect([
        ListOfInputDestinationRequestSchema,
        Type.Any({ description: 'Destination settings for PUSH type inputs.' }),
      ]),
    ),
    InputDevices: Type.Optional(
      Type.Intersect([
        ListOfInputDeviceRequestSchema,
        Type.Any({ description: 'Settings for the devices.' }),
      ]),
    ),
    InputSecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'A list of security groups referenced by IDs to attach to the input.',
        }),
      ]),
    ),
    MediaConnectFlows: Type.Optional(
      Type.Intersect([
        ListOfMediaConnectFlowRequestSchema,
        Type.Any({
          description:
            'A list of the MediaConnect Flow ARNs that you want to use as the source of the input. You can specify as few as one\nFlow and presently, as many as two. The only requirement is when you have more than one is that each Flow is in a\nseparate Availability Zone as this ensures your EML input is redundant to AZ issues.\n',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the input.' })]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role this input assumes during and after creation.',
        }),
      ]),
    ),
    Sources: Type.Optional(
      Type.Intersect([
        ListOfInputSourceRequestSchema,
        Type.Any({
          description:
            'The source URLs for a PULL-type input. Every PULL type input needs\nexactly two source URLs for redundancy.\nOnly specify sources for PULL type Inputs. Leave Destinations empty.\n',
        }),
      ]),
    ),
  },
  { ref: 'UpdateInputRequest', description: 'A request to update an input.' },
)

export type UpdateInputRequest = Static<typeof UpdateInputRequestSchema>

export const UpdateInputSecurityGroupRequestSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A collection of key-value pairs.' })]),
    ),
    WhitelistRules: Type.Optional(
      Type.Intersect([
        ListOfInputWhitelistRuleCidrSchema,
        Type.Any({ description: 'List of IPv4 CIDR addresses to whitelist' }),
      ]),
    ),
  },
  {
    ref: 'UpdateInputSecurityGroupRequest',
    description:
      'The request to update some combination of the Input Security Group name and the IPv4 CIDRs the Input Security Group should allow.',
  },
)

export type UpdateInputSecurityGroupRequest = Static<typeof UpdateInputSecurityGroupRequestSchema>

export const UpdateMultiplexProgramRequestSchema = Type.Object(
  {
    MultiplexProgramSettings: Type.Optional(
      Type.Intersect([
        MultiplexProgramSettingsSchema,
        Type.Any({ description: 'The new settings for a multiplex program.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateMultiplexProgramRequest',
    description: 'A request to update a program in a multiplex.',
  },
)

export type UpdateMultiplexProgramRequest = Static<typeof UpdateMultiplexProgramRequestSchema>

export const UpdateMultiplexRequestSchema = Type.Object(
  {
    MultiplexSettings: Type.Optional(
      Type.Intersect([
        MultiplexSettingsSchema,
        Type.Any({ description: 'The new settings for a multiplex.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the multiplex.' })]),
    ),
  },
  { ref: 'UpdateMultiplexRequest', description: 'A request to update a multiplex.' },
)

export type UpdateMultiplexRequest = Static<typeof UpdateMultiplexRequestSchema>

export const UpdateReservationRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the reservation' })]),
    ),
    RenewalSettings: Type.Optional(
      Type.Intersect([
        RenewalSettingsSchema,
        Type.Any({ description: 'Renewal settings for the reservation' }),
      ]),
    ),
  },
  { ref: 'UpdateReservationRequest', description: 'Request to update a reservation' },
)

export type UpdateReservationRequest = Static<typeof UpdateReservationRequestSchema>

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
